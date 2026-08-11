# This folder is a staging copy

It holds the standalone **Movement Analysis** app, ready to become its own
repository. It lives here only so the work survives — it is not part of the
fencing club app and nothing in the club app imports from it.

## To move it into its own repository

1. Create an empty repository on GitHub named `movement-analysis`
   (https://github.com/new — do **not** tick "Add a README").
2. Copy the contents of this folder into a clone of that repository, then
   commit and push.
3. Delete this folder from the club app repository.

Everything needed is here: the app, the Android project, the CI workflow that
builds the APK, the privacy policy and the docs. `npm install && npm run dev`
runs it.
