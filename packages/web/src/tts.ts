/**
 * Listen voices: the plug-in point for server-made ("cloud") voices.
 *
 * The app reads bites aloud with one of two kinds of voice engine:
 * - "device": the phone's or browser's own voices (Web Speech API, in app.html). Free, works offline.
 * - "cloud": a paid text-to-speech service called by this server. The app shows these voices only
 *   when a provider is configured, so with no provider nothing changes for the learner.
 *
 * To add a cloud voice service, write a TtsProvider and return it from `ttsProvidersFromEnv`
 * when its API key is set. No provider is built in yet.
 */

export type TtsVoice = {
  /** Unique across providers: "<provider id>:<voice id>". */
  id: string;
  name: string;
  /** BCP 47 tag, such as "en-US". */
  lang: string;
  provider: string;
};

export type TtsAudio = { audio: Uint8Array<ArrayBuffer>; mime: string };

export interface TtsProvider {
  /** Short id, such as "openai". Part of each voice id. */
  id: string;
  /** Shown to the learner, such as "OpenAI". */
  label: string;
  /** The provider's voices, with ids that are not yet prefixed. */
  voices(): Promise<Omit<TtsVoice, "provider">[]>;
  /** Make audio for one paragraph. `voice` is the provider's own voice id (no prefix). */
  synthesize(text: string, voice: string): Promise<TtsAudio>;
}

export class TtsError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

/** The longest text one request may send (one paragraph of a bite is far shorter). */
export const MAX_TTS_CHARS = 3000;

/**
 * The providers to use, from environment variables. None yet.
 * Example for later: `if (env.OPENAI_API_KEY) out.push(openAiTts(env.OPENAI_API_KEY));`
 */
export function ttsProvidersFromEnv(_env: Record<string, string | undefined>): TtsProvider[] {
  const out: TtsProvider[] = [];
  return out;
}

export class TtsRegistry {
  private readonly byId = new Map<string, TtsProvider>();
  private readonly cache = new Map<string, TtsAudio>();

  constructor(
    providers: TtsProvider[] = [],
    /** How many paragraphs of audio to keep in memory, so a replay or a second learner costs nothing. */
    private readonly cacheSize = 200,
  ) {
    for (const p of providers) this.add(p);
  }

  add(p: TtsProvider): void {
    if (!/^[a-z0-9-]+$/.test(p.id)) throw new Error(`Bad TTS provider id: ${p.id}`);
    if (this.byId.has(p.id)) throw new Error(`Two TTS providers have the id ${p.id}`);
    this.byId.set(p.id, p);
  }

  get enabled(): boolean {
    return this.byId.size > 0;
  }

  /** All voices from all providers. A provider that fails is left out, so one outage does not hide the others. */
  async voices(): Promise<TtsVoice[]> {
    const lists = await Promise.all(
      [...this.byId.values()].map(async (p) => {
        try {
          return (await p.voices()).map((v) => ({ ...v, id: `${p.id}:${v.id}`, provider: p.label }));
        } catch {
          return [];
        }
      }),
    );
    return lists.flat();
  }

  async synthesize(text: string, voiceId: string): Promise<TtsAudio> {
    const clean = text.trim();
    if (!clean) throw new TtsError(400, "Nothing to read.");
    if (clean.length > MAX_TTS_CHARS) throw new TtsError(400, `Text is too long (over ${MAX_TTS_CHARS} characters).`);
    const cut = voiceId.indexOf(":");
    const provider = cut > 0 ? this.byId.get(voiceId.slice(0, cut)) : undefined;
    if (!provider) throw new TtsError(this.enabled ? 400 : 404, this.enabled ? "Unknown voice." : "No online voices are set up.");
    const key = `${voiceId}\n${clean}`;
    const hit = this.cache.get(key);
    if (hit) {
      this.cache.delete(key); // move to the newest end
      this.cache.set(key, hit);
      return hit;
    }
    const out = await provider.synthesize(clean, voiceId.slice(cut + 1));
    this.cache.set(key, out);
    while (this.cache.size > this.cacheSize) this.cache.delete(this.cache.keys().next().value!);
    return out;
  }
}
