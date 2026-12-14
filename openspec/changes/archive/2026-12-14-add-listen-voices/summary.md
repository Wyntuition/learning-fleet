# Summary: a more natural Listen voice

**What you get:** More > **Listen voice** (also the **Voice** button while listening). It lists the English voices on your phone, natural ones first. Tap **Try** to hear one, tap the row to choose it. The choice is kept on that phone.

**On Android:** Chrome shows one voice per language. The real voice comes from Android's preferred text-to-speech engine: Settings > Text-to-speech output. Choose Speech Services by Google (Install voice data > English), or install another engine app with better voices and make it the preferred engine. Listen then uses it with no app change. The screen shows these steps.

**Later:** the app can also use a paid online voice service. The plug-in point is ready (`packages/web/src/tts.ts`). Nothing is turned on, so it costs nothing until you choose a service and add its key.

**Keeps your place:** Stop, leave or close the app, and Listen remembers the bite and paragraph. The topic opens there and **▶ Resume** reads on. While it plays, the bar has ↺ (start the bite again), ⏮ ⏭ (paragraph back or ahead), pause, a counter, **Voice** and speed. Tap a paragraph to read from there.
