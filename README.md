# CETSC Peer Evaluation System

HTML, CSS, Vanilla JavaScript, Firebase Authentication, and Cloud Firestore.

## Connected Firebase project

This copy is preconfigured for the existing Firebase Web App:

- Project: **CETSC Evaluation**
- Project ID: `cetsc-evaluation`
- Web App ID: `1:33391138922:web:174b23013df73e579dd213`
- Auth domain: `cetsc-evaluation.firebaseapp.com`

The Firebase Web configuration is in `js/core.js`. Do not create a new Firebase project or replace this configuration unless intentionally migrating the app.

## Firebase setup and deployment

1. In Firebase Console, open the existing **CETSC Evaluation** project (`cetsc-evaluation`).
2. Under **Authentication → Sign-in method**, enable **Email/Password**.
3. Create or open **Firestore Database**. In its **Rules** tab, review and publish the rules in `firestore.rules`.
4. Register the designated President account using the app. Then, in Firestore, open `users/{the President account's Firebase Auth UID}` and verify/set these fields: `role` = `president`, `status` = `approved`, and `position` = `President`. The document ID must exactly match the Firebase Authentication UID. Do not use the email address as the document ID.
5. Deploy this folder to the existing GitHub Pages repository/site. For GitHub Pages project URL `https://segwi6.github.io/cetsc/`, keep the site files at the repository root (the contents of this `cetsc` folder, not an extra nested `cetsc` directory).
6. In Firebase Authentication → Settings → Authorized domains, ensure `segwi6.github.io` is listed. Add it if it is missing.
7. If Firestore reports that a query requires a composite index, use the index-creation link in the Firebase error message.

## Important

- Firebase Web config values identify the client app; they are not a Firebase Admin SDK service-account key.
- Never put service-account private keys or user passwords in this repository.
- The app requires Firebase Authentication and Firestore to be configured and enabled in the existing project.

## Data model overview

- `users/{uid}`: officer profile, position, role, and approval status.
- `events/{id}`: event details and evaluation period.
- `evaluations/{eventId_evaluatorUid_targetUid}`: submitted evaluation record.
- `feedback/{randomId}`: target-facing anonymous feedback record.
- `auditLogs/{id}`: administrative activity records.

## Test workflow

Register at least two officer accounts, approve them, create and publish an event, submit evaluations, and verify the resulting officer and President views. Test with non-production accounts before using the system for official evaluations.
