# user-accounts Specification

## Purpose

User accounts let the owner invite friends to the deployed app, so that each person signs in with their own name and password and keeps their own learning progress, while only admins change the shared library or manage users.

## Requirements

### Requirement: Sign in with name and password
When accounts are on, the app SHALL require a user name and password before it shows any page or API data, except the health check, the sign-in page and the PWA files (manifest, service worker, icons). User names SHALL match without regard to letter case.

#### Scenario: Correct name and password
- **WHEN** a user submits their name and correct password
- **THEN** the app signs them in and opens the page they asked for

#### Scenario: Wrong password
- **WHEN** a user submits a wrong password or an unknown name
- **THEN** the app shows "Wrong name or password", does not say which one was wrong, and answers after a delay of at least 500 ms

#### Scenario: Not signed in
- **WHEN** a person who is not signed in opens a page
- **THEN** the app sends them to the sign-in page, and an API call answers 401

#### Scenario: Public files without sign-in
- **WHEN** a person who is not signed in requests `/healthz`, `/manifest.webmanifest`, `/sw.js` or an icon
- **THEN** the app serves it

### Requirement: Long-lived sessions
A successful sign-in SHALL keep the user signed in on that device for one year, across server restarts and deploys, until they sign out or their session is ended.

#### Scenario: Deploy does not sign users out
- **GIVEN** a signed-in user
- **WHEN** the app is redeployed
- **THEN** the user is still signed in

#### Scenario: Sign out
- **WHEN** a user chooses Sign out
- **THEN** that device is signed out and shows the sign-in page

### Requirement: Separate progress for each user
Each user SHALL have their own goals, progress, quiz results, reviews and notes. A user SHALL NOT see or change another user's progress.

#### Scenario: Two users
- **GIVEN** users A and B
- **WHEN** A marks a topic read
- **THEN** A's progress shows it and B's progress does not change

### Requirement: Roles
Every user SHALL have the role `admin` or `learner`. Only an admin SHALL sign off docs, author or run maintenance on the library, run online library checks, and manage users. The app SHALL hide these actions from learners and SHALL refuse them on the server with 403.

#### Scenario: Learner calls an admin action
- **WHEN** a learner sends a sign-off, author, maintenance or user-management request
- **THEN** the server answers 403 and changes nothing

#### Scenario: Learner menu
- **WHEN** a learner opens the app
- **THEN** the menu does not show Sign off, Build or Users

### Requirement: Admins manage users
An admin SHALL be able to list users, add a user with a name, role and password, reset a user's password, and remove a user. There SHALL be no self sign-up. Removing a user SHALL keep their progress files. An admin SHALL NOT remove themself or the last admin.

#### Scenario: Add a user
- **WHEN** an admin adds the user "Sam" with a password of 12 or more characters
- **THEN** Sam can sign in and starts with empty progress

#### Scenario: Name already used
- **WHEN** an admin adds a user whose name matches an existing user without regard to case
- **THEN** the app refuses and says the name is taken

#### Scenario: Remove the last admin
- **WHEN** an admin tries to remove the only admin
- **THEN** the app refuses

#### Scenario: Remove a user
- **GIVEN** a signed-in user
- **WHEN** an admin removes that user
- **THEN** the user's next request is treated as not signed in

### Requirement: Password rules and changes
Passwords SHALL be at least 12 characters and SHALL be stored only as a slow one-way hash. A user SHALL be able to change their own password by giving the current one. Changing or resetting a password SHALL end that user's sessions on all other devices.

#### Scenario: Short password
- **WHEN** someone sets a password shorter than 12 characters
- **THEN** the app refuses and says the minimum length

#### Scenario: Change own password
- **WHEN** a user gives their current password and a new valid one
- **THEN** the password changes, this device stays signed in, and other devices are signed out

#### Scenario: Admin resets a password
- **WHEN** an admin resets a user's password
- **THEN** that user's existing sessions stop working

### Requirement: Manage users from the command line
The project SHALL provide a script to list, add, reset and remove users on the machine that runs the app, for use when no admin can sign in.

#### Scenario: Recover admin access
- **GIVEN** a shell on the server
- **WHEN** the owner runs the reset command for the admin with a new password
- **THEN** the admin can sign in with the new password

### Requirement: First admin and existing progress
When the server starts with no users and a bootstrap password is configured, it SHALL create one admin with that password, and that admin SHALL own the progress that existed before accounts.

#### Scenario: First deploy with accounts
- **GIVEN** progress saved before accounts, and a bootstrap password set
- **WHEN** the server starts for the first time with accounts
- **THEN** an admin exists, can sign in with the bootstrap password, and sees the earlier progress

### Requirement: Safe start on a public address
The server SHALL refuse to start on a non-loopback address when it has no users and no bootstrap password.

#### Scenario: Public address with no way to sign in
- **WHEN** the server starts on a public address with no users and no bootstrap password
- **THEN** it exits with a message that says what to set

### Requirement: Local use without accounts
On a loopback address with no users, the app SHALL work without sign-in, using the configured learner, as it did before accounts.

#### Scenario: Local developer
- **WHEN** the owner runs the app locally with no users
- **THEN** it opens without a sign-in page
