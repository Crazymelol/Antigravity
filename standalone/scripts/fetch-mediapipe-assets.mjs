// Stages the MediaPipe runtime and pose model into public/ so the built app —
// and the Android WebView in particular — never needs a CDN at runtime.
//
// The WASM comes from the installed npm package; only the model is downloaded,
// and it is cached, so repeat builds are offline after the first run.
//
// Run automatically before `npm run build`, or on demand: npm run assets

import { createWriteStream } from 'node:fs';
import { mkdir, copyFile, readdir, stat } from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const WASM_SRC = path.join(ROOT, 'node_modules', '@mediapipe', 'tasks-vision', 'wasm');
const OUT = path.join(ROOT, 'public', 'mediapipe');
const WASM_OUT = path.join(OUT, 'wasm');

// The lite model: about half the size of the full one and materially faster on
// a phone CPU. Swap the filename here to trade size for accuracy.
const MODEL = 'pose_landmarker_lite.task';
const MODEL_URL =
    'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';

// The ES-module variants are unused by the FilesetResolver path we take, and
// each one is ~12MB, so they are deliberately not staged.
const SKIP = /_module_internal\./;

async function exists(p) {
    try {
        const s = await stat(p);
        return s.size > 0;
    } catch {
        return false;
    }
}

async function stageWasm() {
    if (!(await exists(WASM_SRC))) {
        throw new Error('@mediapipe/tasks-vision is not installed — run npm install first.');
    }
    await mkdir(WASM_OUT, { recursive: true });
    const files = (await readdir(WASM_SRC)).filter((f) => !SKIP.test(f));
    let copied = 0;
    for (const file of files) {
        const dest = path.join(WASM_OUT, file);
        if (await exists(dest)) continue;
        await copyFile(path.join(WASM_SRC, file), dest);
        copied += 1;
    }
    console.log(`mediapipe: wasm ready (${files.length} files, ${copied} newly copied)`);
}

async function fetchModel() {
    const dest = path.join(OUT, MODEL);
    if (await exists(dest)) {
        console.log(`mediapipe: ${MODEL} already present`);
        return;
    }
    await mkdir(OUT, { recursive: true });
    console.log(`mediapipe: downloading ${MODEL}…`);
    const res = await fetch(MODEL_URL);
    if (!res.ok) {
        throw new Error(`Could not download the pose model (HTTP ${res.status}).`);
    }
    await pipeline(Readable.fromWeb(res.body), createWriteStream(dest));
    console.log(`mediapipe: ${MODEL} downloaded`);
}

await stageWasm();
await fetchModel();
