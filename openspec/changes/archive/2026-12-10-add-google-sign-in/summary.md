# Summary: Google sign-in

**What you get:** a **Continue with Google** button on the sign-in page. You invite a friend by adding their Google email on the Users screen (a password is optional). They tap the button on their phone and are in. People you did not invite cannot get in, even with Google.

**What you set up once:** an OAuth client in Google Cloud (about 10 minutes, steps in `docs/deploy-railway.md`), then two variables in Railway. Until then the app works as before.

**Reuse:** `docs/reference/google-sign-in.md` is a reference architecture for adding Google sign-in to other apps, with a checklist. It also lists three security gaps in the stocks repo's Google sign-in (state, PKCE, nonce) to fix there.
