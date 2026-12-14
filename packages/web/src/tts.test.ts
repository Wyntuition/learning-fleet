import { describe, expect, test } from "bun:test";
import { MAX_TTS_CHARS, TtsError, TtsRegistry, ttsProvidersFromEnv, type TtsProvider } from "./tts";

function fake(id = "fake", calls: string[] = []): TtsProvider {
  return {
    id,
    label: "Fake",
    voices: async () => [{ id: "ava", name: "Ava", lang: "en-US" }],
    synthesize: async (text, voice) => {
      calls.push(`${voice}:${text}`);
      return { audio: new TextEncoder().encode(text), mime: "audio/mpeg" };
    },
  };
}

describe("TtsRegistry", () => {
  test("with no provider it is off and says so", async () => {
    const r = new TtsRegistry();
    expect(r.enabled).toBe(false);
    expect(await r.voices()).toEqual([]);
    await expect(r.synthesize("Hi", "fake:ava")).rejects.toMatchObject({ status: 404 });
  });

  test("no provider without an API key", () => {
    expect(ttsProvidersFromEnv({})).toEqual([]);
  });

  test("lists voices with provider-prefixed ids", async () => {
    const r = new TtsRegistry([fake()]);
    expect(await r.voices()).toEqual([{ id: "fake:ava", name: "Ava", lang: "en-US", provider: "Fake" }]);
  });

  test("a provider that fails to list voices does not hide the others", async () => {
    const bad: TtsProvider = { ...fake("bad"), voices: async () => { throw new Error("down"); } };
    const r = new TtsRegistry([bad, fake()]);
    expect((await r.voices()).map((v) => v.id)).toEqual(["fake:ava"]);
  });

  test("sends the provider's own voice id and caches the audio", async () => {
    const calls: string[] = [];
    const r = new TtsRegistry([fake("fake", calls)]);
    const a = await r.synthesize("  Hello there. ", "fake:ava");
    expect(a.mime).toBe("audio/mpeg");
    await r.synthesize("Hello there.", "fake:ava");
    expect(calls).toEqual(["ava:Hello there."]);
  });

  test("drops the oldest audio when the cache is full", async () => {
    const calls: string[] = [];
    const r = new TtsRegistry([fake("fake", calls)], 1);
    await r.synthesize("one", "fake:ava");
    await r.synthesize("two", "fake:ava");
    await r.synthesize("one", "fake:ava");
    expect(calls).toEqual(["ava:one", "ava:two", "ava:one"]);
  });

  test("rejects empty, too long and unknown", async () => {
    const r = new TtsRegistry([fake()]);
    await expect(r.synthesize(" ", "fake:ava")).rejects.toBeInstanceOf(TtsError);
    await expect(r.synthesize("x".repeat(MAX_TTS_CHARS + 1), "fake:ava")).rejects.toMatchObject({ status: 400 });
    await expect(r.synthesize("Hi", "other:ava")).rejects.toMatchObject({ status: 400, message: "Unknown voice." });
  });

  test("rejects bad or duplicate provider ids", () => {
    expect(() => new TtsRegistry([fake("Bad Id")])).toThrow();
    expect(() => new TtsRegistry([fake(), fake()])).toThrow();
  });
});

import { mkdtempSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { googleTts } from "./tts-google";

describe("disk cache", () => {
  test("keeps audio across restarts", async () => {
    const dir = mkdtempSync(join(tmpdir(), "tts-"));
    const calls: string[] = [];
    await new TtsRegistry([fake("fake", calls)], 10, dir).synthesize("Hello", "fake:ava");
    expect(readdirSync(dir).length).toBe(1);
    const again = await new TtsRegistry([fake("fake", calls)], 10, dir).synthesize("Hello", "fake:ava");
    expect(calls).toEqual(["ava:Hello"]);
    expect(again.mime).toBe("audio/mpeg");
    expect(new TextDecoder().decode(again.audio)).toBe("Hello");
  });
});

describe("googleTts", () => {
  test("is on only with GOOGLE_TTS_API_KEY", () => {
    expect(ttsProvidersFromEnv({ GOOGLE_TTS_API_KEY: "k" }).map((p) => p.id)).toEqual(["google"]);
  });

  test("sends the key, voice and MP3, and decodes the audio", async () => {
    let seen: { url: string; init: RequestInit } | null = null;
    const f = (async (url: string, init: RequestInit) => {
      seen = { url, init };
      return Response.json({ audioContent: Buffer.from("mp3!").toString("base64") });
    }) as unknown as typeof fetch;
    const out = await googleTts("KEY", f).synthesize("Hi there", "en-US-Chirp3-HD-Charon");
    expect(new TextDecoder().decode(out.audio)).toBe("mp3!");
    expect(seen!.url).toBe("https://texttospeech.googleapis.com/v1/text:synthesize");
    expect((seen!.init.headers as Record<string, string>)["x-goog-api-key"]).toBe("KEY");
    expect(JSON.parse(String(seen!.init.body))).toEqual({
      input: { text: "Hi there" },
      voice: { languageCode: "en-US", name: "en-US-Chirp3-HD-Charon" },
      audioConfig: { audioEncoding: "MP3" },
    });
  });

  test("reports Google's error message", async () => {
    const f = (async () => Response.json({ error: { message: "API key not valid" } }, { status: 400 })) as unknown as typeof fetch;
    await expect(googleTts("bad", f).synthesize("Hi", "en-US-Chirp3-HD-Kore")).rejects.toThrow("Google TTS 400: API key not valid");
  });
});
