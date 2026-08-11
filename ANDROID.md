# En Garde on Android

The Android app is the same React app running inside a Capacitor WebView. There
is no second codebase: the pose engine, the comparison maths, the reference
models and the UI are shared with the web build, so a change to Movement
Analysis ships to both.

## Why Capacitor rather than native Kotlin

MediaPipe Tasks has both a Web and an Android build, so a native rewrite is
possible — it would give better camera control and faster inference. It would
also mean reimplementing the whole analysis stack and maintaining it twice.
Capacitor keeps one codebase; if pose inference turns out to be too slow inside
the WebView on target hardware, the escape hatch is to replace only the
landmarker with a native plugin, keeping every other module untouched.

## Prerequisites

- Node 20+
- JDK 21
- Android Studio (or the command-line SDK tools) with an Android SDK installed

## Build

```bash
npm install
npm run android:sync     # builds the web app and copies it into android/
npm run android:open     # opens the project in Android Studio
```

From Android Studio, Run or Build > Build APK. On a connected device with USB
debugging on, `npm run android:run` does the whole loop in one step.

After changing any web code, re-run `npm run android:sync` — the WebView serves
the built `dist/`, not the dev server.

## Offline assets

The MediaPipe WASM runtime (~23MB) and the pose model (~5.6MB) are staged into
`public/mediapipe/` by `scripts/fetch-mediapipe-assets.mjs`, which runs
automatically before every build. They are **not** committed: the WASM is copied
out of `node_modules`, and the model is downloaded once and cached.

This matters on Android — a training hall usually has poor signal, and an app
that fetched its model from a CDN on launch would be unusable there. Everything
runs on-device with no network at all.

The bundled model is `pose_landmarker_lite`, chosen for phone CPUs. To trade
size and speed for accuracy, change `MODEL` and `MODEL_URL` in the script and
`MODEL_URL` in `src/components/MovementAnalysis.jsx` to the `full` variant.

Expect an APK of roughly 35MB, dominated by those assets. If that is too large
for distribution, the model can be moved to a download-on-first-run instead.

## Permissions

Declared in `android/app/src/main/AndroidManifest.xml`:

- `CAMERA` — live analysis captures through the WebView's `getUserMedia`.
  Capacitor's bridge turns the WebView permission request into the Android
  runtime prompt, so no extra plugin is needed.
- `READ_MEDIA_VIDEO` (and `READ_EXTERNAL_STORAGE` for API ≤ 32) — picking a
  training clip already filmed on the device.

The camera is declared `required="false"` so the app still installs on a device
without one, for reviewing clips.

## Device behaviour

- **Screen wake lock** is taken while the camera is running, so the screen does
  not sleep mid-drill. It is released when the camera stops.
- **GPU inference falls back to CPU** automatically: a good number of Android
  WebViews cannot hand WebGL to MediaPipe, and a hard failure there would leave
  the feature dead on those devices.
- **Camera flip** switches between the front and rear camera, since a phone on a
  tripod films rear-facing while a coach checking their own position uses the
  front.
- **Orientation** is unlocked (`fullSensor`); landscape suits a tripod, portrait
  suits a handheld coach.
- **Recorded prototypes** live in WebView `localStorage`, which persists across
  launches but is cleared if the user clears app data. Export any prototype
  worth keeping to a JSON file — that is what the export button is for.

## Not yet verified

The Android project is scaffolded, configured, and syncs cleanly, but **no APK
has been compiled or run on a device** — the environment it was set up in has no
Android SDK. Before trusting it in a session, check on real hardware:

1. The camera permission prompt appears and live analysis draws a skeleton.
2. Frame rate is usable — if it is not, drop `numPoses`, lower the capture
   resolution, or move to a native landmarker plugin.
3. Whole-video evaluation on a long clip completes without the WebView being
   killed; seeking frame by frame is the slowest path in the app.
