# Summary: user accounts

**What you get:** you and your friends each sign in with your own name and password, and each person has their own progress. You are the admin: you add friends from **More > Users** (or `scripts/users.sh`), reset their passwords, and remove them. Only you can sign off docs and use Build.

**What changes for you:** after the deploy, sign in with the name `admin` and the same password as today. Your progress stays. Then add your friends and send each one the URL, their name and their password.

**How it works:** users live in one small file on the Railway volume, next to everyone's progress. Passwords are stored as slow one-way hashes. Each phone stays signed in for a year; changing a password signs that person out everywhere.

**Not included:** self sign-up, email, password-reset emails, sharing progress between people.
