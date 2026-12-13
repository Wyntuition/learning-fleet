# Testing: add Google sign-in

## Manual walk (after deploy, on a phone)

1. As admin, More > Users: add "Sam" with your second Google email and no password.
2. Sign out. The sign-in page shows **Continue with Google**.
3. Tap it, pick the Google account, allow. You are back in the app as Sam (More shows "Signed in as Sam").
4. Repeat from the home-screen app (iPhone: added from Safari). It returns to the app signed in.
5. Sign out, Continue with Google with an account that is not invited: the page says there is no invite for that email.
6. As Sam, More > Account: set a password. Sign out and sign in with name and password.

## Acceptance cases (automated where marked)

| # | Case | Expect |
|---|---|---|
| G1 (test) | No Google settings | No button; `/auth/google` is 404 |
| G2 (test) | Callback with wrong or missing state cookie | Refused, nobody signed in |
| G3 (test) | ID token with wrong `aud`, `iss`, `nonce`, or expired | Refused |
| G4 (test) | `email_verified` false | Refused |
| G5 (test) | Verified email matches a user, any case | Signed in as that user; `googleSub` saved |
| G6 (test) | Email not invited | Sign-in page with "No invite for …" |
| G7 (test) | Password sign-in for a password-less user | "Wrong name or password" |
| G8 (test) | Add a user with an email another user has | Refused: email taken |
| G9 (manual) | Real Google account on phone, browser and home-screen app | Signed in |
