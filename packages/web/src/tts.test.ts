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

  test("no provider is built in yet", () => {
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
