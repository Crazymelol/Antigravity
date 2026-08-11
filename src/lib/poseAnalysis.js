// Pose geometry + movement scoring used by the Movement Analysis screen.
// Landmark indices follow the MediaPipe Pose model (33 landmarks).

export const LM = {
    nose: 0,
    leftShoulder: 11,
    rightShoulder: 12,
    leftElbow: 13,
    rightElbow: 14,
    leftWrist: 15,
    rightWrist: 16,
    leftHip: 23,
    rightHip: 24,
    leftKnee: 25,
    rightKnee: 26,
    leftAnkle: 27,
    rightAnkle: 28,
    leftHeel: 29,
    rightHeel: 30,
    leftFootIndex: 31,
    rightFootIndex: 32,
};

// Bones drawn for the skeleton overlay.
export const POSE_CONNECTIONS = [
    [LM.leftShoulder, LM.rightShoulder],
    [LM.leftShoulder, LM.leftElbow],
    [LM.leftElbow, LM.leftWrist],
    [LM.rightShoulder, LM.rightElbow],
    [LM.rightElbow, LM.rightWrist],
    [LM.leftShoulder, LM.leftHip],
    [LM.rightShoulder, LM.rightHip],
    [LM.leftHip, LM.rightHip],
    [LM.leftHip, LM.leftKnee],
    [LM.leftKnee, LM.leftAnkle],
    [LM.rightHip, LM.rightKnee],
    [LM.rightKnee, LM.rightAnkle],
    [LM.leftAnkle, LM.leftFootIndex],
    [LM.rightAnkle, LM.rightFootIndex],
];

/** Interior angle at point b, in degrees (0-180). */
export function angleAt(a, b, c) {
    if (!a || !b || !c) return null;
    const abx = a.x - b.x, aby = a.y - b.y;
    const cbx = c.x - b.x, cby = c.y - b.y;
    const dot = abx * cbx + aby * cby;
    const mag = Math.hypot(abx, aby) * Math.hypot(cbx, cby);
    if (mag === 0) return null;
    const cos = Math.min(1, Math.max(-1, dot / mag));
    return (Math.acos(cos) * 180) / Math.PI;
}

/** Angle of segment a->b measured from vertical, in degrees (0 = upright). */
export function tiltFromVertical(a, b) {
    if (!a || !b) return null;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    if (dx === 0 && dy === 0) return null;
    return Math.abs((Math.atan2(dx, dy) * 180) / Math.PI) % 180;
}

function mid(a, b) {
    if (!a || !b) return null;
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

/**
 * Every joint angle we track, keyed by id. Each entry carries the landmark it
 * should be drawn next to so the overlay can place the label.
 */
export function computeJointAngles(lm) {
    if (!lm || lm.length < 33) return [];
    const p = (i) => lm[i];
    const shoulderMid = mid(p(LM.leftShoulder), p(LM.rightShoulder));
    const hipMid = mid(p(LM.leftHip), p(LM.rightHip));

    const entries = [
        {
            id: 'leftElbow', label: 'L elbow', anchor: LM.leftElbow,
            value: angleAt(p(LM.leftShoulder), p(LM.leftElbow), p(LM.leftWrist)),
        },
        {
            id: 'rightElbow', label: 'R elbow', anchor: LM.rightElbow,
            value: angleAt(p(LM.rightShoulder), p(LM.rightElbow), p(LM.rightWrist)),
        },
        {
            id: 'leftShoulder', label: 'L shoulder', anchor: LM.leftShoulder,
            value: angleAt(p(LM.leftElbow), p(LM.leftShoulder), p(LM.leftHip)),
        },
        {
            id: 'rightShoulder', label: 'R shoulder', anchor: LM.rightShoulder,
            value: angleAt(p(LM.rightElbow), p(LM.rightShoulder), p(LM.rightHip)),
        },
        {
            id: 'leftHip', label: 'L hip', anchor: LM.leftHip,
            value: angleAt(p(LM.leftShoulder), p(LM.leftHip), p(LM.leftKnee)),
        },
        {
            id: 'rightHip', label: 'R hip', anchor: LM.rightHip,
            value: angleAt(p(LM.rightShoulder), p(LM.rightHip), p(LM.rightKnee)),
        },
        {
            id: 'leftKnee', label: 'L knee', anchor: LM.leftKnee,
            value: angleAt(p(LM.leftHip), p(LM.leftKnee), p(LM.leftAnkle)),
        },
        {
            id: 'rightKnee', label: 'R knee', anchor: LM.rightKnee,
            value: angleAt(p(LM.rightHip), p(LM.rightKnee), p(LM.rightAnkle)),
        },
        {
            id: 'trunk', label: 'Trunk lean', anchor: LM.nose,
            value: shoulderMid && hipMid ? tiltFromVertical(hipMid, shoulderMid) : null,
        },
    ];

    return entries.filter((e) => e.value !== null);
}

/**
 * Movement definitions. Each rule reads a joint angle id and states the range
 * that counts as correct, with a wider "warn" band before it is called a fault.
 */
export const MOVEMENTS = [
    {
        id: 'en-garde',
        name: 'En Garde',
        description: 'Static guard position — balanced, knees loaded, weapon arm relaxed.',
        rules: [
            { angle: 'leftKnee', label: 'Lead knee bend', min: 110, max: 145, tolerance: 12, cue: 'Sink into the knee — aim for ~130°.' },
            { angle: 'rightKnee', label: 'Rear knee bend', min: 105, max: 145, tolerance: 12, cue: 'Keep the rear knee bent and pushed outward.' },
            { angle: 'trunk', label: 'Trunk upright', min: 0, max: 15, tolerance: 8, cue: 'Stack the torso over the hips, no forward lean.' },
            { angle: 'rightElbow', label: 'Weapon arm', min: 90, max: 130, tolerance: 15, cue: 'Elbow stays roughly a hand-width from the body.' },
        ],
    },
    {
        id: 'lunge',
        name: 'Lunge',
        description: 'Full extension — front leg at 90°, rear leg straight, arm extended first.',
        rules: [
            { angle: 'leftKnee', label: 'Front knee', min: 80, max: 100, tolerance: 12, cue: 'Shin vertical — knee over the ankle, not past the toe.' },
            { angle: 'rightKnee', label: 'Rear leg drive', min: 160, max: 180, tolerance: 12, cue: 'Straighten the rear leg to finish the push.' },
            { angle: 'rightElbow', label: 'Arm extension', min: 155, max: 180, tolerance: 15, cue: 'Extend the arm before the legs move.' },
            { angle: 'trunk', label: 'Trunk lean', min: 0, max: 25, tolerance: 10, cue: 'Avoid collapsing the chest over the front knee.' },
        ],
    },
    {
        id: 'advance',
        name: 'Advance / Retreat',
        description: 'Footwork in motion — guard height held throughout the step.',
        rules: [
            { angle: 'leftKnee', label: 'Lead knee held', min: 110, max: 150, tolerance: 15, cue: 'Do not stand up between steps.' },
            { angle: 'rightKnee', label: 'Rear knee held', min: 105, max: 150, tolerance: 15, cue: 'Keep the rear knee loaded.' },
            { angle: 'trunk', label: 'Trunk upright', min: 0, max: 18, tolerance: 8, cue: 'Head stays level as you travel.' },
        ],
    },
    {
        id: 'squat',
        name: 'Squat (conditioning)',
        description: 'General strength check — depth and symmetry.',
        rules: [
            { angle: 'leftKnee', label: 'Left knee depth', min: 60, max: 100, tolerance: 15, cue: 'Reach parallel before driving up.' },
            { angle: 'rightKnee', label: 'Right knee depth', min: 60, max: 100, tolerance: 15, cue: 'Reach parallel before driving up.' },
            { angle: 'leftHip', label: 'Hip hinge', min: 55, max: 100, tolerance: 15, cue: 'Push the hips back as the knees bend.' },
            { angle: 'trunk', label: 'Trunk angle', min: 0, max: 35, tolerance: 12, cue: 'Chest up — limit the forward lean.' },
        ],
    },
];

export function getMovement(id) {
    return MOVEMENTS.find((m) => m.id === id) || MOVEMENTS[0];
}

/** How far a value sits outside [min, max]. 0 when inside. */
function deviation(value, min, max) {
    if (value < min) return min - value;
    if (value > max) return value - max;
    return 0;
}

/**
 * Scores one frame against a movement definition.
 * Returns per-rule status plus an overall 0-100 score and verdict.
 */
export function evaluateMovement(movement, angles) {
    const byId = new Map(angles.map((a) => [a.id, a.value]));
    const results = movement.rules.map((rule) => {
        const value = byId.get(rule.angle);
        if (value == null) {
            return { ...rule, value: null, status: 'missing', score: 0 };
        }
        const off = deviation(value, rule.min, rule.max);
        let status = 'good';
        if (off > rule.tolerance) status = 'bad';
        else if (off > 0) status = 'warn';
        // Full marks inside the band, decaying to 0 at three tolerances outside.
        const score = Math.max(0, 1 - off / (rule.tolerance * 3));
        return { ...rule, value, status, score };
    });

    const measured = results.filter((r) => r.status !== 'missing');
    const score = measured.length
        ? Math.round((measured.reduce((s, r) => s + r.score, 0) / measured.length) * 100)
        : 0;

    let verdict = 'incorrect';
    if (measured.length === 0) verdict = 'unknown';
    else if (results.some((r) => r.status === 'bad')) verdict = 'incorrect';
    else if (results.some((r) => r.status === 'warn')) verdict = 'close';
    else verdict = 'correct';

    return { results, score, verdict, faults: results.filter((r) => r.status === 'bad') };
}

/** Colour used for a joint label / bone given the worst rule touching it. */
export function statusColor(status) {
    switch (status) {
        case 'good': return '#22c55e';
        case 'warn': return '#f59e0b';
        case 'bad': return '#ef4444';
        default: return '#94a3b8';
    }
}
