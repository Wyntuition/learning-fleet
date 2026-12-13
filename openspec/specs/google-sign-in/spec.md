# google-sign-in Specification

## Purpose

Google sign-in lets invited users sign in to the app with their Google account instead of a password, while keeping sign-up invite-only and password sign-in available as a fallback.

## Requirements

### Requirement: Continue with Google
When Google sign-in is configured, the sign-in page SHALL show a "Continue with Google" button. When it is not configured, the page SHALL NOT show the button and the Google sign-in addresses SHALL answer 404.

#### Scenario: Configured
- **GIVEN** Google sign-in is configured
- **WHEN** a person opens the sign-in page
- **THEN** they see "Continue with Google" and the name and password form

#### Scenario: Not configured
- **GIVEN** Google sign-in is not configured
- **WHEN** a person opens the sign-in page
- **THEN** they see only the name and password form

### Requirement: Only invited emails sign in
Google sign-in SHALL sign in the user whose email matches the Google account's verified email, without regard to letter case. It SHALL NOT create users. An unverified Google email SHALL NOT sign anyone in.

#### Scenario: Invited email
- **GIVEN** a user with the email sam@example.com
- **WHEN** a person signs in with the Google account sam@example.com
- **THEN** they are signed in as that user

#### Scenario: Not invited
- **WHEN** a person signs in with a Google account whose email no user has
- **THEN** the app does not sign them in and says that there is no invite for that email

#### Scenario: Unverified email
- **WHEN** Google reports the email as not verified
- **THEN** the app does not sign anyone in

### Requirement: Protected sign-in flow
The app SHALL accept a Google sign-in only when it completes the flow that the same browser started within the last 10 minutes, and only when the identity Google returns is for this app.

#### Scenario: Forged callback
- **WHEN** a request reaches the Google callback without the matching state from this browser
- **THEN** the app refuses it and nobody is signed in

#### Scenario: Token for another app
- **WHEN** Google's response names a different client, a different issuer, a wrong nonce, or has expired
- **THEN** the app refuses it

### Requirement: Email on users
An admin SHALL be able to give a user an email when adding them and to change it later. Emails SHALL be unique without regard to case.

#### Scenario: Add with email
- **WHEN** an admin adds "Sam" with the email sam@example.com
- **THEN** Sam can sign in with that Google account

#### Scenario: Email taken
- **WHEN** an admin gives a user an email that another user has
- **THEN** the app refuses and says the email is taken

### Requirement: Users without a password
An admin SHALL be able to add a user with an email and no password. Password sign-in SHALL fail for such a user with the usual wrong-name-or-password message. Such a user SHALL be able to set a password from their Account screen without a current password.

#### Scenario: Google-only user tries a password
- **GIVEN** a user with no password
- **WHEN** someone tries to sign in as them with any password
- **THEN** the app says "Wrong name or password"

#### Scenario: Google-only user adds a password
- **GIVEN** a signed-in user with no password
- **WHEN** they set a password of 12 or more characters on the Account screen
- **THEN** they can also sign in with their name and that password
