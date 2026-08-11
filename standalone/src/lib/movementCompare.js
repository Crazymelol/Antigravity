// Stage 2: compare a recorded attempt against a stored "prototype" of the
// action — the reference execution a coach records once and reuses.
//
// A take is a time series of joint-angle frames. Two takes rarely have the same
// length or tempo, so they are matched with dynamic time warping (DTW) before
// the per-joint error is read off the aligned pairs.

import { computeJointAngles } from './poseAnalysis';

const STORAGE_KEY = 'antigravity.movementPrototypes.v1';

/** Angles that carry the shape of a movement, in a fixed order for the vector. */
export const TRACKED_ANGLES = [
    'leftKnee', 'rightKnee', 'leftHip', 'rightHip',
    'leftElbow', 'rightElbow', 'leftShoulder', 'rightShoulder', 'trunk',
];

export const ANGLE_LABELS = {
    leftKnee: 'Left knee', rightKnee: 'Right knee',
    leftHip: 'Left hip', rightHip: 'Right hip',
    leftElbow: 'Left elbow', rightElbow: 'Right elbow',
    leftShoulder: 'Left shoulder', rightShoulder: 'Right shoulder',
    trunk: 'Trunk lean',
};

/** Turns one frame of landmarks into the fixed-order angle vector. */
export function framesVector(landmarks) {
    const angles = computeJointAngles(landmarks);
    const byId = new Map(angles.map((a) => [a.id, a.value]));
    return TRACKED_ANGLES.map((id) => (byId.has(id) ? byId.get(id) : null));
}

/** Minimum usable frames in a take before a comparison is meaningful. */
export const MIN_TAKE_FRAMES = 5;

/** Drops frames where the pose was not fully seen, so gaps do not skew DTW. */
export function cleanTake(frames) {
    if (!Array.isArray(frames)) return [];
    return frames.filter((f) =>
        Array.isArray(f)
        && f.length === TRACKED_ANGLES.length
        && f.every((v) => v != null && Number.isFinite(v)));
}

/**
 * Resamples a take to a fixed number of frames by linear interpolation, so
 * takes of different durations are directly comparable and cheap to store.
 */
export function resampleTake(frames, length = 60) {
    const clean = cleanTake(frames);
    if (clean.length === 0) return [];
    if (clean.length === 1) return Array.from({ length }, () => clean[0].slice());

    const out = [];
    for (let i = 0; i < length; i += 1) {
        const t = (i * (clean.length - 1)) / (length - 1);
        const lo = Math.floor(t);
        const hi = Math.min(clean.length - 1, lo + 1);
        const frac = t - lo;
        out.push(clean[lo].map((v, j) => v + (clean[hi][j] - v) * frac));
    }
    return out;
}

// Index pairs to swap when mirroring a take left-to-right.
const MIRROR_PAIRS = [
    ['leftKnee', 'rightKnee'],
    ['leftHip', 'rightHip'],
    ['leftElbow', 'rightElbow'],
    ['leftShoulder', 'rightShoulder'],
].map(([a, b]) => [TRACKED_ANGLES.indexOf(a), TRACKED_ANGLES.indexOf(b)]);

/**
 * Mirrors a take, swapping left and right joints. Lets a left-handed athlete be
 * scored against a right-handed reference model without a separate recording.
 */
export function mirrorFrames(frames) {
    return frames.map((f) => {
        const out = f.slice();
        MIRROR_PAIRS.forEach(([a, b]) => {
            out[a] = f[b];
            out[b] = f[a];
        });
        return out;
    });
}

/** Mean absolute angle difference between two frames, in degrees. */
function frameDistance(a, b) {
    let sum = 0;
    for (let i = 0; i < a.length; i += 1) sum += Math.abs(a[i] - b[i]);
    return sum / a.length;
}

/**
 * Dynamic time warping between two takes.
 * Returns the normalised cost and the alignment path as [refIndex, attemptIndex].
 */
export function dtw(reference, attempt) {
    const n = reference.length;
    const m = attempt.length;
    if (!n || !m) return { cost: Infinity, path: [] };

    const INF = Infinity;
    const cost = Array.from({ length: n + 1 }, () => new Float64Array(m + 1).fill(INF));
    cost[0][0] = 0;

    for (let i = 1; i <= n; i += 1) {
        for (let j = 1; j <= m; j += 1) {
            const d = frameDistance(reference[i - 1], attempt[j - 1]);
            cost[i][j] = d + Math.min(cost[i - 1][j], cost[i][j - 1], cost[i - 1][j - 1]);
        }
    }

    // Walk the matrix back to recover which frames were matched to which.
    const path = [];
    let i = n;
    let j = m;
    while (i > 0 && j > 0) {
        path.push([i - 1, j - 1]);
        const diag = cost[i - 1][j - 1];
        const up = cost[i - 1][j];
        const left = cost[i][j - 1];
        if (diag <= up && diag <= left) { i -= 1; j -= 1; }
        else if (up <= left) { i -= 1; }
        else { j -= 1; }
    }
    path.reverse();

    return { cost: cost[n][m] / path.length, path };
}

/** Maps a mean angle error in degrees onto a 0-100 similarity score. */
export function errorToScore(meanErrorDeg, scale = 25) {
    if (!Number.isFinite(meanErrorDeg)) return 0;
    return Math.round(Math.max(0, 1 - meanErrorDeg / scale) * 100);
}

function jointStatus(errorDeg) {
    if (errorDeg <= 8) return 'good';
    if (errorDeg <= 16) return 'warn';
    return 'bad';
}

/**
 * Compares an attempt against a prototype.
 *
 * Returns the overall similarity, a per-joint breakdown (mean and worst error,
 * plus the direction of the error), a per-phase timeline for the chart, and
 * the tempo ratio between the two takes.
 */
export function compareToPrototype(prototype, attemptFrames) {
    const reference = prototype.frames;
    const usable = cleanTake(attemptFrames);
    if (!reference?.length || usable.length < MIN_TAKE_FRAMES) {
        return { ok: false, reason: 'Not enough clean frames — keep the whole body in shot for the full movement.' };
    }
    const direct = resampleTake(usable, 60);

    // A left-handed athlete mirrors a right-handed model. Score both ways and
    // keep the better match rather than penalising the stance.
    const mirrored = mirrorFrames(direct);
    const runDirect = dtw(reference, direct);
    const runMirrored = dtw(reference, mirrored);
    const useMirror = runMirrored.cost < runDirect.cost;
    const attempt = useMirror ? mirrored : direct;
    const { cost, path } = useMirror ? runMirrored : runDirect;

    // Per-joint error accumulated over the aligned frame pairs.
    const sums = new Array(TRACKED_ANGLES.length).fill(0);
    const worst = new Array(TRACKED_ANGLES.length).fill(0);
    const signed = new Array(TRACKED_ANGLES.length).fill(0);
    const timeline = [];

    path.forEach(([ri, ai], step) => {
        let frameSum = 0;
        for (let k = 0; k < TRACKED_ANGLES.length; k += 1) {
            const diff = attempt[ai][k] - reference[ri][k];
            const abs = Math.abs(diff);
            sums[k] += abs;
            signed[k] += diff;
            if (abs > worst[k]) worst[k] = abs;
            frameSum += abs;
        }
        // One point per aligned step, thinned so the chart stays readable.
        if (step % Math.max(1, Math.round(path.length / 60)) === 0) {
            timeline.push({
                phase: Math.round((step / Math.max(1, path.length - 1)) * 100),
                error: Number((frameSum / TRACKED_ANGLES.length).toFixed(1)),
            });
        }
    });

    const joints = TRACKED_ANGLES.map((id, k) => {
        const mean = sums[k] / path.length;
        return {
            id,
            label: ANGLE_LABELS[id],
            meanError: Number(mean.toFixed(1)),
            worstError: Number(worst[k].toFixed(1)),
            // Positive = the athlete held the joint more open than the prototype.
            bias: Number((signed[k] / path.length).toFixed(1)),
            status: jointStatus(mean),
            score: errorToScore(mean),
        };
    }).sort((a, b) => b.meanError - a.meanError);

    const tempoRatio = Number((usable.length / (prototype.sourceFrameCount || usable.length)).toFixed(2));

    // A single badly-wrong joint should not be averaged away by eight correct
    // ones, so the headline score blends the overall match with the worst joint.
    const overallScore = errorToScore(cost);
    const worstJointScore = joints.length ? joints[0].score : 0;

    return {
        ok: true,
        score: Math.round(overallScore * 0.6 + worstJointScore * 0.4),
        overallScore,
        meanError: Number(cost.toFixed(1)),
        joints,
        timeline,
        tempoRatio,
        mirrored: useMirror,
        worstJoint: joints[0],
        frameCount: usable.length,
    };
}

/** Human-readable note about how the attempt's tempo compared. */
export function tempoNote(ratio) {
    if (!Number.isFinite(ratio) || ratio <= 0) return null;
    if (ratio > 1.25) return `Slower than the prototype (${ratio.toFixed(2)}× the duration).`;
    if (ratio < 0.8) return `Faster than the prototype (${ratio.toFixed(2)}× the duration).`;
    return 'Tempo matches the prototype.';
}

// --- Prototype storage -----------------------------------------------------
// Prototypes live in localStorage so a coach can record once and reuse them
// across sessions without any backend round-trip.

export function loadPrototypes() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function persist(list) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
        // Storage full or blocked — the in-memory list still works this session.
    }
}

export function savePrototype({ name, movementId, frames }) {
    const clean = cleanTake(frames);
    if (clean.length < MIN_TAKE_FRAMES) {
        throw new Error('Too few clean frames to save — record a longer take with the full body in shot.');
    }
    const prototype = {
        id: `${movementId}-${Date.now()}`,
        name: name?.trim() || 'Untitled prototype',
        movementId,
        createdAt: new Date().toISOString(),
        sourceFrameCount: clean.length,
        frames: resampleTake(clean, 60).map((f) => f.map((v) => Number(v.toFixed(1)))),
    };
    const list = [prototype, ...loadPrototypes()];
    persist(list);
    return prototype;
}

/** Serialises a prototype so a "perfect model" can be shared between clubs. */
export function exportPrototype(prototype) {
    return JSON.stringify({
        format: 'antigravity.movementPrototype',
        version: 1,
        prototype: {
            name: prototype.name,
            movementId: prototype.movementId,
            note: prototype.note || null,
            sourceFrameCount: prototype.sourceFrameCount,
            angles: TRACKED_ANGLES,
            frames: prototype.frames,
        },
    }, null, 2);
}

/** Reads a prototype exported by `exportPrototype` and stores it locally. */
export function importPrototype(json) {
    let parsed;
    try {
        parsed = JSON.parse(json);
    } catch {
        throw new Error('That file is not valid JSON.');
    }
    if (parsed?.format !== 'antigravity.movementPrototype') {
        throw new Error('That file is not a movement prototype export.');
    }
    const p = parsed.prototype || {};
    // Reject exports whose angle vector does not line up with this build's.
    if (Array.isArray(p.angles) && p.angles.join(',') !== TRACKED_ANGLES.join(',')) {
        throw new Error('This export tracks a different set of joints and cannot be compared.');
    }
    const frames = cleanTake(p.frames);
    if (frames.length < MIN_TAKE_FRAMES) {
        throw new Error('This export has too few usable frames.');
    }
    const prototype = {
        id: `${p.movementId || 'imported'}-${Date.now()}`,
        name: p.name || 'Imported model',
        note: p.note || null,
        movementId: p.movementId,
        source: 'imported',
        createdAt: new Date().toISOString(),
        sourceFrameCount: p.sourceFrameCount || frames.length,
        frames: resampleTake(frames, 60),
    };
    persist([prototype, ...loadPrototypes()]);
    return prototype;
}

export function deletePrototype(id) {
    const list = loadPrototypes().filter((p) => p.id !== id);
    persist(list);
    return list;
}
