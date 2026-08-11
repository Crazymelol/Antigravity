# Movement Analysis

Camera-based movement analysis that runs entirely on the device. Point a camera
at an athlete — or open a clip you already filmed — and it tracks the body,
measures every major joint angle, and scores the movement against a reference.

No video is uploaded anywhere. There is no account, no server, and after the
first load it works with no internet connection at all.

## What it does

**Live tracking.** Draws the skeleton with the angle at each joint labelled, and
colours each one by whether it is inside the target range for the movement being
performed. A running form score and coaching cues update as the athlete moves.

**Comparison against a reference.** Rather than only checking fixed angle bands,
an attempt is matched against a *prototype* of the action:

- **Built-in models** — textbook executions defined as keyframes (en garde,
  lunge, advance, squat), so an athlete can be scored with nothing recorded first.
- **Your own recording** — record a coach or a strong athlete performing the
  movement correctly and use that as the reference instead. This beats the
  built-in defaults every time.
- **Imported models** — prototypes export to a JSON file, so a reference can be
  shared between clubs or coaches.

Attempts are aligned to the reference with dynamic time warping, so performing
the movement faster or slower than the reference is not counted as a form error —
only the shape of the movement is compared. Tempo is reported separately. An
opposite-handed athlete is matched mirrored, so stance is not penalised.

**Whole-video review.** Hand it a training clip and it scrubs the file end to
end, finds every repetition automatically, and scores each one — with a per-rep
trend, the recurring problem joint across the session, and whether form held up
between the first and second half of the clip.

## Running it

```bash
npm install
npm run dev
```

Then open the printed address. The camera requires a secure context, so it works
on `localhost` and over `https://`, but not over a plain `http://` address on
another device.

## Android

The same code ships as an Android app through Capacitor — see [ANDROID.md](ANDROID.md).
A GitHub Actions workflow builds an installable `.apk` on demand, so no local
Android toolchain is needed: **Actions → Build Android app → Run workflow**, then
download the artifact from the finished run.

## How it works

| File | Responsibility |
|---|---|
| `src/lib/poseAnalysis.js` | Landmarks, joint-angle geometry, per-movement target ranges and coaching cues |
| `src/lib/movementCompare.js` | Prototype storage, mirroring, dynamic time warping, per-joint scoring |
| `src/lib/referenceModels.js` | The built-in textbook models, built from keyframes |
| `src/lib/videoEvaluation.js` | Whole-clip scrubbing, repetition detection, session summary |
| `src/components/MovementAnalysis.jsx` | The screen: camera, canvas overlay, reports |

Pose estimation is [MediaPipe Pose Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker).
Its runtime and model are staged into `public/mediapipe/` by
`scripts/fetch-mediapipe-assets.mjs`, which runs automatically before each
build — they are generated, not committed.

## Known limits

These are real and worth knowing before relying on the numbers.

- **One athlete at a time.** The detector is configured for a single person. In a
  squad session it will lock onto one athlete, not necessarily the intended one.
- **2D angles, so camera angle matters.** Joint angles are measured in the image
  plane. The built-in models assume a side-on view; filming a lunge from the
  front will give misleading knee angles. Recording your own prototype from the
  same camera position you will use for attempts avoids this. Moving to
  MediaPipe's 3D world landmarks would make it view-invariant.
- **The built-in target angles are a starting point**, drawn from general
  coaching guidance rather than measured from athletes. Tune them, or record your
  own reference.
- **Scoring weights are a judgement call.** The headline score blends the overall
  match with the worst joint 60/40, so one badly-wrong joint is not averaged away
  by the others. Worth revisiting against real footage.
- **Not tested against real footage yet.** The analysis logic is unit-tested on
  synthetic movement data, and the app builds and lints clean, but the camera and
  video paths have not been exercised on an actual athlete.

## Licence

`[TO DECIDE]`
