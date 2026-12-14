/**
 * Google Cloud Text-to-Speech, Chirp 3 HD voices.
 * Turn it on with GOOGLE_TTS_API_KEY (a Google Cloud API key with the Text-to-Speech API enabled).
 * Price (2026): first 1M characters a month free, then US$30 per 1M characters.
 */
import type { TtsAudio, TtsProvider } from "./tts";

/** A short, tried list (Google has ~30 Chirp 3 HD speakers per language). Speed is set by the player, not here. */
export const GOOGLE_VOICES: { id: string; name: string; lang: string }[] = [
  { id: "en-US-Chirp3-HD-Charon", name: "Charon (US, male)", lang: "en-US" },
  { id: "en-US-Chirp3-HD-Kore", name: "Kore (US, female)", lang: "en-US" },
  { id: "en-US-Chirp3-HD-Puck", name: "Puck (US, male)", lang: "en-US" },
  { id: "en-US-Chirp3-HD-Aoede", name: "Aoede (US, female)", lang: "en-US" },
  { id: "en-US-Chirp3-HD-Orus", name: "Orus (US, male)", lang: "en-US" },
  { id: "en-US-Chirp3-HD-Leda", name: "Leda (US, female)", lang: "en-US" },
  { id: "en-GB-Chirp3-HD-Algenib", name: "Algenib (UK, male)", lang: "en-GB" },
  { id: "en-GB-Chirp3-HD-Despina", name: "Despina (UK, female)", lang: "en-GB" },
];

const ENDPOINT = "https://texttospeech.googleapis.com/v1/text:synthesize";

export function googleTts(apiKey: string, fetchFn: typeof fetch = fetch): TtsProvider {
  return {
    id: "google",
    label: "Google",
    voices: async () => GOOGLE_VOICES,
    async synthesize(text: string, voice: string): Promise<TtsAudio> {
      const v = GOOGLE_VOICES.find((x) => x.id === voice);
      if (!v) throw new Error(`Unknown Google voice ${voice}`);
      const res = await fetchFn(ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({ input: { text }, voice: { languageCode: v.lang, name: v.id }, audioConfig: { audioEncoding: "MP3" } }),
      });
      if (!res.ok) {
        const msg = ((await res.json().catch(() => ({}))) as { error?: { message?: string } }).error?.message;
        throw new Error(`Google TTS ${res.status}${msg ? `: ${msg}` : ""}`);
      }
      const { audioContent } = (await res.json()) as { audioContent?: string };
      if (!audioContent) throw new Error("Google TTS returned no audio");
      return { audio: new Uint8Array(Buffer.from(audioContent, "base64")), mime: "audio/mpeg" };
    },
  };
}
