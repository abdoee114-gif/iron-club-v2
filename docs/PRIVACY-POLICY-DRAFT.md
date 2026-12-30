# IRON CLUB Privacy Policy — publication draft

**Status: DRAFT — do not publish until the contact details, live services and data practices have been checked.**

Effective date: [INSERT DATE]
Developer / publisher: [INSERT LEGAL PUBLISHER NAME]
Privacy contact: [INSERT WORKING EMAIL]

## Information the app handles

IRON CLUB uses Firebase Authentication for email/password accounts. If a user creates an account, the app processes the email address and authentication identifiers needed to provide sign-in, verification and password reset. Workout entries are stored in the user's Firestore account path. Guest workout entries are stored locally on the device. User-submitted support reports may be stored in the app's Firestore reports collection.

The app includes Google AdMob SDK integration. This source package keeps Google test ad units enabled by default. Before production ads are enabled, the publisher must verify the AdMob account's app settings, the Google User Messaging Platform messages, consent behavior, applicable regional disclosures, and the current Google Play / store privacy requirements. The final policy must accurately describe the actual SDK behavior and any identifiers or diagnostics collected by the ad SDK.

## How information is used

Information is used to provide authentication, save and display workout history, respond to reports, maintain app security, and (only after production ad setup is approved) display advertisements.

## Storage and retention

Account and workout data may be stored by Firebase services according to the configured Firebase project and its retention settings. Guest workout data remains in local app storage until the app data is cleared or the user removes it. The publisher must define and publish a contact-based deletion request process before release.

## Sharing

Firebase and Google AdMob process information as service providers under their own terms and privacy documentation. The publisher must review the current provider terms and disclose any additional integrations before release.

## Children and age-appropriate use

The publisher must determine the intended audience and complete the relevant store and advertising audience declarations. Do not claim the app is directed to children unless its content, consent flow and advertising configuration have been reviewed for that audience.

## Security

The app uses Firebase client SDKs. Security depends on correctly configured Firebase Authentication and Firestore Security Rules. Never publish service-account credentials, signing keys or passwords. The publisher must test the live Firestore rules before release.

## User choices and contact

Users can use guest mode without creating an account. Account holders can contact [INSERT PRIVACY EMAIL] to ask about access or deletion. Add a clear in-app account deletion flow if required by the selected stores and the final account model.

## Changes

This policy may be updated when the app's data practices change. The effective date above must be updated with each material revision.
