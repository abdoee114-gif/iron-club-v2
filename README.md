# IRON CLUB V2

Arabic/English workout companion built with Vite, Firebase, Capacitor and Android.

## Included in this source package
- Firebase email/password authentication, email verification, password reset and guest mode.
- Firestore workout history at `users/{uid}/workouts` and guest storage key `ic_guest_workouts_v1`.
- Workout logging, history, exercise library, rest timer and approximate activity-energy estimate.
- Arabic/English interface and light/dark theme.
- User reports and admin visibility based on the Firebase custom `admin` claim.
- IRON ARENA: a bilingual fitness knowledge quiz, local virtual club-upgrade game and activity indicator.
- IRON Coach: bilingual, rule-based general safety guidance (not an AI service or medical advice).
- IRON Academy: short bilingual lessons on warm-up, technique and recovery.
- IRON Teams: an on-device weekly mission tracker; it is not multiplayer and does not sync between users.
- Native AdMob banner and occasional interstitial placement. Google test ad units are active by default.
- GitHub Actions workflow for debug APK and, when all signing secrets are available, signed release APK.

## Build locally

```bash
npm install
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
```

On Windows, use `gradlew.bat assembleDebug` from the `android` folder.

## GitHub Actions signing secrets

Create these repository Actions secrets:
- `KEYSTORE_BASE64`
- `KEYSTORE_PASSWORD`
- `KEY_ALIAS`
- `KEY_PASSWORD`

The Windows `certutil -encode` method wraps the Base64 data in BEGIN/END CERTIFICATE lines; the workflow strips those lines before decoding. The alias must exactly match the alias inside the `.jks` file. Check it locally with `keytool -list -v -keystore iron-club-v2-release.jks`; never share the keystore or its passwords.

The workflow builds an installable debug APK on pushes to `main`. It builds and uploads a signed release APK only when all four secrets are present. The first successful GitHub Actions run is still required to verify the actual build and signature.

## AdMob status

The Android manifest contains the IRON CLUB AdMob App ID. Both production ad unit IDs are configured in `app.js`, but `ADMOB_TEST_MODE` intentionally remains `true`, so only Google's test banner and test interstitial are requested. The interstitial is only considered after every fifth successfully saved workout and is skipped if it is not ready.

Do not change `ADMOB_TEST_MODE` to `false` until the store listing is linked in AdMob, app review is complete, the appropriate UMP privacy messages are published, the privacy policy is live and accurate, and consent behavior has been tested. Never click your own live ads.

## Store preparation

See:
- `docs/PRIVACY-POLICY-DRAFT.md` — draft only; it contains placeholders and must be completed and hosted at a public HTTPS URL.
- `docs/ADMOB-RELEASE-CHECKLIST.md` — production ad activation requirements.
- `docs/store/OPPO-STORE-RELEASE-CHECKLIST.md` — store assets, account, privacy and testing checklist plus suggested listing copy.

This repository does not submit the app to OPPO or create/verify a developer account. Store acceptance, publisher identity verification, final privacy details, screenshots and public policy URL require the publisher's action.

## Security and release cautions
- Do not commit the keystore, passwords, service-account credentials, or Base64 key file.
- Firebase client config is embedded in the client app; it is not a service-account credential. Firestore Security Rules remain the actual data access boundary.
- Keep the existing Firebase Security Rules unchanged unless they are separately reviewed and deliberately updated. Never grant admin access from client-side code.
- Test authentication, data access and report permissions against the deployed Firebase rules before release.
- The app's energy estimate is approximate and must not be used to restrict food or judge a person's body.
