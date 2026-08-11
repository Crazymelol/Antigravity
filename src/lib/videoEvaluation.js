// Stage 3: evaluate a whole video file offline.
//
// Live analysis only sees frames as fast as they play. Here the clip is scrubbed
// end to end at a fixed sampling rate, every repetition of the movement is found
// automatically, and each one is scored against the reference model — so a coach
// can hand over a training clip and get a rep-by-rep report back.

import {
    MIN_TAKE_FRAMES,
    TRACKED_ANGLES,
    cleanTake,
    compareToPrototype,
    framesVector,
} from './movementCompare';

/** Frames per second sampled from the clip. Enough for footwork, cheap enough to scrub. */
export const SAMPLE_FPS = 15;

function seekTo(video, time) {
    return new Promise((resolve, reject) => {
        const onSeeked = () => { cleanup(); resolve(); };
        const onError = () => { cleanup(); reject(new Error('Could not seek the video.')); };
        const cleanup = () => {
            video.removeEventListener('seeked', onSeeked);
            video.removeEventListener('error', onError);
        };
        video.addEventListener('seeked', onSeeked);
        video.addEventListener('error', onError);
        video.currentTime = time;
    });
}

/**
 * Scrubs the clip and returns the joint-angle series with wall-clock times.
 * `onProgress` is called with 0..1 so the UI can show a bar.
 */
export async function extractTakeFromVideo(video, landmarker, { onProgress, signal } = {}) {
    const duration = video.duration;
    if (!Number.isFinite(duration) || duration <= 0) {
        throw new Error('That video has no readable duration.');
    }

    const wasPaused = video.paused;
    video.pause();

    const step = 1 / SAMPLE_FPS;
    const frames = [];
    const times = [];
    let timestamp = 0;

    for (let t = 0; t < duration; t += step) {
        if (signal?.aborted) throw new Error('Evaluation cancelled.');
        await seekTo(video, t);
        // detectForVideo demands strictly increasing timestamps, so drive it with
        // a synthetic counter rather than the seek position.
        timestamp += step * 1000;
        const result = landmarker.detectForVideo(video, timestamp);
        const landmarks = result.landmarks?.[0];
        if (landmarks) {
            frames.push(framesVector(landmarks));
            times.push(t);
        }
        onProgress?.(Math.min(1, t / duration));
    }

    onProgress?.(1);
    if (!wasPaused) video.play().catch(() => {});
    return { frames, times, duration };
}

/**
 * Picks the joint that moves most in the reference — the one that carries the
 * movement — and uses it as the signal to cut the clip into repetitions.
 */
export function driverAngle(prototype) {
    let bestIndex = 0;
    let bestRange = -1;
    for (let k = 0; k < TRACKED_ANGLES.length; k += 1) {
        let min = Infinity;
        let max = -Infinity;
        prototype.frames.forEach((f) => {
            if (f[k] < min) min = f[k];
            if (f[k] > max) max = f[k];
        });
        const range = max - min;
        if (range > bestRange) { bestRange = range; bestIndex = k; }
    }
    return { index: bestIndex, id: TRACKED_ANGLES[bestIndex], range: bestRange };
}

/** Window lengths (in sampled frames) tried when hunting for a repetition. */
const WINDOW_SECONDS = [0.6, 0.9, 1.2, 1.6, 2.1, 2.8, 3.6, 4.5];

/** A candidate is only called a repetition above this match score. */
export const REP_MATCH_THRESHOLD = 65;

/**
 * Finds repetitions by sliding the reference over the clip at several durations
 * and keeping the windows that match it well — the same DTW comparison used for
 * scoring, so a rep is by definition "a stretch that looks like the model".
 *
 * This is deliberately not a threshold-crossing heuristic on a single angle:
 * whether the driver angle rises or falls during the action differs per
 * movement, and a rep is a whole-body shape, not one joint's excursion.
 *
 * A static reference (an en garde hold) has nothing to repeat, so it returns
 * no segments and the caller scores the clip as one continuous take.
 */
export function segmentReps(frames, prototype, { minFrames = MIN_TAKE_FRAMES, threshold = REP_MATCH_THRESHOLD } = {}) {
    const { range } = driverAngle(prototype);
    if (range < 20) return [];
    if (frames.length < minFrames) return [];

    const step = Math.max(1, Math.round(SAMPLE_FPS / 5));
    const candidates = [];

    WINDOW_SECONDS.forEach((seconds) => {
        const len = Math.round(seconds * SAMPLE_FPS);
        if (len < minFrames || len > frames.length) return;
        for (let start = 0; start + len <= frames.length; start += step) {
            const slice = frames.slice(start, start + len);
            const result = compareToPrototype(prototype, slice);
            if (result.ok && result.score >= threshold) {
                candidates.push({ start, end: start + len - 1, score: result.score });
            }
        }
    });

    // Keep the best match first, then drop anything substantially overlapping it,
    // so one repetition is not reported at several durations.
    candidates.sort((a, b) => b.score - a.score);
    const kept = [];
    candidates.forEach((c) => {
        const clashes = kept.some((k) => {
            const overlap = Math.min(k.end, c.end) - Math.max(k.start, c.start) + 1;
            return overlap > 0 && overlap > 0.2 * Math.min(k.end - k.start + 1, c.end - c.start + 1);
        });
        if (!clashes) kept.push(c);
    });

    return kept.sort((a, b) => a.start - b.start).map((c) => [c.start, c.end]);
}

/**
 * Full evaluation of a clip: every repetition scored against the prototype,
 * plus a summary across the session.
 */
export function evaluateVideo(prototype, { frames, times }) {
    const usable = cleanTake(frames);
    if (usable.length < MIN_TAKE_FRAMES) {
        return { ok: false, reason: 'No usable pose was found in this video — check the whole body is in shot.' };
    }

    const segments = segmentReps(frames, prototype);
    const ranges = segments.length ? segments : [[0, frames.length - 1]];

    const reps = ranges.map(([a, b], i) => {
        const slice = frames.slice(a, b + 1);
        const result = compareToPrototype(prototype, slice);
        return {
            index: i + 1,
            startTime: times[a] ?? 0,
            endTime: times[b] ?? 0,
            duration: Number(((times[b] ?? 0) - (times[a] ?? 0)).toFixed(2)),
            ...(result.ok
                ? {
                    ok: true,
                    score: result.score,
                    meanError: result.meanError,
                    mirrored: result.mirrored,
                    worstJoint: result.worstJoint,
                    joints: result.joints,
                    timeline: result.timeline,
                }
                : { ok: false, reason: result.reason }),
        };
    }).filter((r) => r.ok);

    if (reps.length === 0) {
        return { ok: false, reason: 'Could not isolate a complete repetition — try a clip showing the full movement.' };
    }

    const scores = reps.map((r) => r.score);
    const mean = scores.reduce((s, v) => s + v, 0) / scores.length;
    const best = reps.reduce((a, b) => (b.score > a.score ? b : a));
    const worst = reps.reduce((a, b) => (b.score < a.score ? b : a));

    // Which joint costs the athlete the most across the whole clip.
    const jointTotals = new Map();
    reps.forEach((r) => r.joints.forEach((j) => {
        jointTotals.set(j.id, (jointTotals.get(j.id) || 0) + j.meanError);
    }));
    const recurring = [...jointTotals.entries()]
        .map(([id, total]) => ({
            id,
            label: reps[0].joints.find((j) => j.id === id)?.label || id,
            meanError: Number((total / reps.length).toFixed(1)),
        }))
        .sort((a, b) => b.meanError - a.meanError);

    // Does form hold up across the clip, or fall away with fatigue?
    const half = Math.floor(reps.length / 2);
    const consistency = reps.length >= 4
        ? Number((
            scores.slice(half).reduce((s, v) => s + v, 0) / (scores.length - half)
            - scores.slice(0, half).reduce((s, v) => s + v, 0) / half
        ).toFixed(1))
        : null;

    return {
        ok: true,
        reps,
        repCount: reps.length,
        meanScore: Math.round(mean),
        bestRep: best,
        worstRep: worst,
        recurring,
        consistency,
        segmented: segments.length > 0,
        chart: reps.map((r) => ({ rep: r.index, score: r.score })),
    };
}

/** Plain-language read on whether form held up across the clip. */
export function consistencyNote(delta) {
    if (delta === null) return 'Too few reps to judge consistency.';
    if (delta <= -8) return `Form dropped off — the second half scored ${Math.abs(delta)} points lower.`;
    if (delta >= 8) return `Form improved — the second half scored ${delta} points higher.`;
    return 'Form held steady across the clip.';
}
