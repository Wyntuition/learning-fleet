# Summary: a more natural Listen voice

**What you get:** More > **Listen voice** (also the **Voice** button while listening). It lists the English voices on your phone, natural ones first. Tap **Try** to hear one, tap the row to choose it. The choice is kept on that phone.

**On Android:** Chrome shows one voice per language. The real voice comes from Android's preferred text-to-speech engine: Settings > Text-to-speech output. Choose Speech Services by Google (Install voice data > English), or install another engine app with better voices and make it the preferred engine. Listen then uses it with no app change. The screen shows these steps.

**Later:** the app can also use a paid online voice service. The plug-in point is ready (`packages/web/src/tts.ts`). Nothing is turned on, so it costs nothing until you choose a service and add its key.
