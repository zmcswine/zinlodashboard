# Zinfinite Dispatch Board v6

This version expands the starter app with:
- live GPS tracking page (Google Maps embed starter)
- driver check calls page
- BOL / POD upload page using Firebase Storage
- DAT / Truckstop broker integration center UI
- invoice generator starter
- rate confirmation snapshot page elements
- profit dashboard
- factoring readiness tracking

## Firebase setup
Add the same Firebase variables from `.env.example`.

## Storage
Enable Firebase Storage so document uploads work.

Example Storage rule for authenticated users while testing:

```txt
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /documents/{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Important note on DAT / Truckstop / factoring
This package includes the workflow screens and placeholders for those integrations.
Live broker and factoring connections still require your vendor credentials and the exact API/provider you want to use.


## Responsive update
This version includes a mobile/tablet-friendly sidebar drawer, responsive spacing, touch-friendly tables, and iPhone/Android-safe layout behavior for desktop, tablet, and phone screens.


Includes Vercel SPA rewrites and Firebase-safe demo mode when environment variables are not set.


New in this version: preferred brokers and shippers management, plus improved logo display across the app.


Branding update: full logo integration, branded loading screen, favicon/app icons, web manifest, service worker, business contact strip, and updated color palette.


Fuel estimator update: calculates estimated gallons and fuel cost per load using the nearest weekly EIA on-highway diesel price for the pickup region and pickup week.


Carrier Profiles added: store carrier business info, truck identification fields, and trailer/capacity details with add/remove support in the app.


Header update: added a top fuel price widget showing current EIA diesel price, region, and pickup week.
