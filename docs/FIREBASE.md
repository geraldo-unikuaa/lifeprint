# Firebase private test workspace v0.2

Project: `lifeprint-unikuaa`. Hosting serves `web/`; Cloud Firestore is Standard edition in `us-east1`. Use the Firebase Spark plan; no paid billing is attached by this setup. Quotas apply. Authentication uses Firebase email-link sign-in. Google OAuth setup is not enabled. The public app shell contains no private product records.

Only the verified email account `geraldo@unikuaa.com` can read or write its own `workspaces/{uid}/products/{id}` records. The frontend email check is convenience; Firestore rules enforce authorization independently. No public sign-up collection or anonymous access is enabled. Email sign-in itself can create an Authentication identity; other accounts still cannot access data.

## Try it
1. Open the deployed app and request a sign-in link for the authorized email, open it, then confirm your email.
2. Add a product with a brand, model, category and acquisition date. Choose real self-report or synthetic test.
3. Add repair, continued-use, transfer or disposal events. Reload to confirm persistence.
4. Search/filter products, export your records, or archive and restore a test item.

No points or company rankings are assigned to these unreviewed records. Synthetic data is opt-in. Transfer ends this ownership history, not physical device life. Archiving is reversible and **does not delete data**. Permanent erasure currently requires the project owner to remove records in the Firebase console; public collection remains blocked until a reviewed deletion/consent workflow exists. Do not submit receipts, serial numbers, addresses or other personal details. Product histories themselves can be sensitive; keep exports private.

## Storage and limits
One document per product, with an append-only event array capped at 100 events. Transactions reread the product and validate chronology before appending; concurrent updates retry against current history. Identity, acquisition date and entry type are immutable. Archive a mistaken record and add a corrected one. Rules deny direct deletion and mutation of earlier events. Notes are bounded to 500 characters. No photo uploads or persistent offline cache is configured; authentication uses session persistence. An interrupted save must not be treated as confirmed until Firebase acknowledges it.

Canonical event export is v0.2.0, adding appliance, computer, clothing, furniture and other test categories. The research pilot remains smartphone/packaging; broader categories are for environment testing. The old v0.1 canonical schema is retained. No server analytics, scientific lifespan estimates or validated survival curves are implemented.

## Develop and verify
`npm ci` then `npm test`. Run `npm run test:rules` with Java installed; this uses project `demo-lifeprint`, not live data. `python3 scripts/validate.py` checks bundled fixtures. The app imports the pinned Firebase web SDK from Google's CDN. The npm SDK is used by tests. `web/firebase-config.mjs` is public client configuration, never an admin credential.

Deploy explicitly with `firebase deploy --project lifeprint-unikuaa --only firestore:rules,hosting`. Verify the project before deployment. Only these two resources are deployed; do not replace existing projects' rules. For rollback, select the previous Firebase Hosting release; security rules must be reviewed and redeployed separately. Firebase console: https://console.firebase.google.com/project/lifeprint-unikuaa/overview
