// "Perfect models": canonical prototypes that ship with the app, so a coach can
// score an athlete without first recording a reference by hand.
//
// Each model is a small set of keyframes — the positions a textbook execution
// passes through — expressed as joint angles at a phase of the movement.
// Interpolating between them produces the same 60-frame take shape that a
// recorded prototype has, so both go through the identical comparison path.
//
// Angles assume a right-handed fencer (left leg leading). `mirrorFrames` in
// movementCompare handles the left-handed case at comparison time.

import { TRACKED_ANGLES, resampleTake } from './movementCompare';

/** Fills any angle a keyframe leaves unspecified with the movement's rest pose. */
function frameFrom(map, rest) {
    return TRACKED_ANGLES.map((id) => (map[id] ?? rest[id] ?? 150));
}

/**
 * Builds a full take from keyframes. Each keyframe is { at: 0..1, angles: {} }.
 * Values between keyframes are linearly interpolated.
 */
export function buildFromKeyframes(keyframes, rest, length = 60) {
    const sorted = [...keyframes].sort((a, b) => a.at - b.at);
    const frames = sorted.map((k) => frameFrom(k.angles, rest));
    const out = [];

    for (let i = 0; i < length; i += 1) {
        const t = i / (length - 1);
        let hi = sorted.findIndex((k) => k.at >= t);
        if (hi === -1) hi = sorted.length - 1;
        const lo = Math.max(0, hi - 1);
        const span = sorted[hi].at - sorted[lo].at;
        const frac = span === 0 ? 0 : (t - sorted[lo].at) / span;
        out.push(frames[lo].map((v, k) => v + (frames[hi][k] - v) * frac));
    }
    return resampleTake(out, length);
}

// Rest pose per movement: the guard position everything returns to.
const EN_GARDE_REST = {
    leftKnee: 130, rightKnee: 125, leftHip: 150, rightHip: 155,
    leftElbow: 110, rightElbow: 110, leftShoulder: 30, rightShoulder: 35, trunk: 8,
};

const STANDING_REST = {
    leftKnee: 172, rightKnee: 172, leftHip: 172, rightHip: 172,
    leftElbow: 160, rightElbow: 160, leftShoulder: 20, rightShoulder: 20, trunk: 4,
};

/**
 * The shipped models. `source: 'builtin'` marks them as non-deletable and
 * distinguishes them from prototypes a coach recorded.
 */
export const REFERENCE_MODELS = [
    {
        id: 'model-en-garde',
        movementId: 'en-garde',
        name: 'Textbook En Garde',
        note: 'Static guard held for the full take — knees loaded, torso stacked, weapon arm relaxed.',
        keyframes: [
            { at: 0, angles: EN_GARDE_REST },
            { at: 1, angles: EN_GARDE_REST },
        ],
        rest: EN_GARDE_REST,
    },
    {
        id: 'model-lunge',
        movementId: 'lunge',
        name: 'Textbook Lunge',
        note: 'Arm extends before the legs drive; front shin vertical at landing; rear leg fully straight.',
        keyframes: [
            // Guard.
            { at: 0, angles: EN_GARDE_REST },
            // Arm extends first — legs have not moved yet.
            { at: 0.2, angles: { ...EN_GARDE_REST, rightElbow: 168, rightShoulder: 75 } },
            // Rear leg drives, front foot travels.
            { at: 0.45, angles: { leftKnee: 110, rightKnee: 150, leftHip: 130, rightHip: 168, rightElbow: 175, rightShoulder: 85, leftElbow: 120, trunk: 14 } },
            // Landing: front knee 90, rear leg straight, arm extended.
            { at: 0.62, angles: { leftKnee: 90, rightKnee: 175, leftHip: 105, rightHip: 178, rightElbow: 176, rightShoulder: 88, leftElbow: 150, trunk: 18 } },
            // Hold the hit.
            { at: 0.75, angles: { leftKnee: 90, rightKnee: 176, leftHip: 104, rightHip: 178, rightElbow: 176, rightShoulder: 88, leftElbow: 155, trunk: 18 } },
            // Recover backwards to guard.
            { at: 1, angles: EN_GARDE_REST },
        ],
        rest: EN_GARDE_REST,
    },
    {
        id: 'model-advance',
        movementId: 'advance',
        name: 'Textbook Advance',
        note: 'Guard height held throughout — front foot leads, rear follows, no rise between steps.',
        keyframes: [
            { at: 0, angles: EN_GARDE_REST },
            // Front foot travels; rear knee stays loaded.
            { at: 0.3, angles: { ...EN_GARDE_REST, leftKnee: 140, leftHip: 158, rightKnee: 122 } },
            // Weight transfers, both knees back to guard depth.
            { at: 0.6, angles: { ...EN_GARDE_REST, leftKnee: 128, rightKnee: 132 } },
            { at: 1, angles: EN_GARDE_REST },
        ],
        rest: EN_GARDE_REST,
    },
    {
        id: 'model-squat',
        movementId: 'squat',
        name: 'Textbook Squat',
        note: 'Hips travel back as the knees bend, chest stays up, depth reaches parallel.',
        keyframes: [
            { at: 0, angles: STANDING_REST },
            { at: 0.3, angles: { ...STANDING_REST, leftKnee: 130, rightKnee: 130, leftHip: 120, rightHip: 120, trunk: 20 } },
            // Bottom position — parallel.
            { at: 0.5, angles: { ...STANDING_REST, leftKnee: 82, rightKnee: 82, leftHip: 75, rightHip: 75, trunk: 30 } },
            { at: 0.75, angles: { ...STANDING_REST, leftKnee: 130, rightKnee: 130, leftHip: 120, rightHip: 120, trunk: 20 } },
            { at: 1, angles: STANDING_REST },
        ],
        rest: STANDING_REST,
    },
];

/** Materialises the shipped models into the same shape as saved prototypes. */
export function builtinPrototypes() {
    return REFERENCE_MODELS.map((m) => ({
        id: m.id,
        name: m.name,
        note: m.note,
        movementId: m.movementId,
        source: 'builtin',
        sourceFrameCount: 60,
        frames: buildFromKeyframes(m.keyframes, m.rest).map((f) => f.map((v) => Number(v.toFixed(1)))),
    }));
}
