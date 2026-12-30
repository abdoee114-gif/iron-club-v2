# AdMob — production activation checklist

Current source defaults to Google's test banner and test interstitial IDs. The known production IDs are configured in `app.js` but are not active while `ADMOB_TEST_MODE` is `true`.

Before switching `ADMOB_TEST_MODE` to `false`:
1. Publish or submit the app listing and link the exact store listing to the AdMob app.
2. Complete AdMob app review and any verification requested in the account.
3. Create and publish the required UMP privacy/consent messages for applicable regions.
4. Review the app's audience declaration and make sure the ad configuration matches it.
5. Publish a privacy policy that accurately describes Firebase and AdMob processing.
6. Test consent-required, consent-not-required, offline and ad-load-failure paths on a real device.
7. Never click your own live ads or ask others to click them.

Ad placements in this source:
- Banner: persistent bottom banner while the signed-in/guest app view is open.
- Interstitial: only considered after every fifth successfully saved workout; it is skipped if no ad is ready.

Production unit IDs are held in the source constants. Do not enable production IDs until the checks above are complete.
