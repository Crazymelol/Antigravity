import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FilesetResolver, PoseLandmarker, DrawingUtils } from '@mediapipe/tasks-vision';
import { Activity, Camera, CameraOff, Upload, AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react';
import { clsx } from 'clsx';
import {
    MOVEMENTS,
    POSE_CONNECTIONS,
    computeJointAngles,
    evaluateMovement,
    getMovement,
    statusColor,
} from '../lib/poseAnalysis';

const WASM_BASE = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.0.1/wasm';
const MODEL_URL =
    'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_full/float16/1/pose_landmarker_full.task';

const VERDICT_STYLES = {
    correct: { label: 'Correct', className: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
    close: { label: 'Almost', className: 'bg-amber-100 text-amber-700 border-amber-200' },
    incorrect: { label: 'Needs work', className: 'bg-rose-100 text-rose-700 border-rose-200' },
    unknown: { label: 'No athlete detected', className: 'bg-slate-100 text-slate-500 border-slate-200' },
};

const MovementAnalysis = () => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const landmarkerRef = useRef(null);
    const rafRef = useRef(null);
    const streamRef = useRef(null);
    const lastVideoTimeRef = useRef(-1);
    const movementRef = useRef(MOVEMENTS[0]);
    const bestScoreRef = useRef(0);

    const [movementId, setMovementId] = useState(MOVEMENTS[0].id);
    const [status, setStatus] = useState('idle'); // idle | loading | ready | error
    const [error, setError] = useState(null);
    const [source, setSource] = useState(null); // 'camera' | 'file'
    const [analysis, setAnalysis] = useState(null);
    const [bestScore, setBestScore] = useState(0);

    const selectMovement = useCallback((id) => {
        movementRef.current = getMovement(id);
        bestScoreRef.current = 0;
        setMovementId(id);
        setBestScore(0);
        setAnalysis(null);
    }, []);

    const ensureLandmarker = useCallback(async () => {
        if (landmarkerRef.current) return landmarkerRef.current;
        setStatus('loading');
        const fileset = await FilesetResolver.forVisionTasks(WASM_BASE);
        landmarkerRef.current = await PoseLandmarker.createFromOptions(fileset, {
            baseOptions: { modelAssetPath: MODEL_URL, delegate: 'GPU' },
            runningMode: 'VIDEO',
            numPoses: 1,
            minPoseDetectionConfidence: 0.5,
            minPosePresenceConfidence: 0.5,
            minTrackingConfidence: 0.5,
        });
        setStatus('ready');
        return landmarkerRef.current;
    }, []);

    const drawFrame = useCallback((landmarks, evaluation, angles) => {
        const canvas = canvasRef.current;
        const video = videoRef.current;
        if (!canvas || !video) return;
        const ctx = canvas.getContext('2d');

        if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (!landmarks) return;

        // Worst status per joint id, so a bone/label turns red when it breaks a rule.
        const statusByAngle = new Map();
        evaluation.results.forEach((r) => {
            const prev = statusByAngle.get(r.angle);
            const rank = { good: 0, warn: 1, bad: 2, missing: -1 };
            if (!prev || rank[r.status] > rank[prev]) statusByAngle.set(r.angle, r.status);
        });

        const drawing = new DrawingUtils(ctx);
        drawing.drawConnectors(
            landmarks,
            POSE_CONNECTIONS.map(([start, end]) => ({ start, end })),
            { color: '#e2e8f0', lineWidth: 4 },
        );
        drawing.drawLandmarks(landmarks, { color: '#ffffff', fillColor: '#6366f1', radius: 4, lineWidth: 1 });

        // Angle chips, matching the reference overlay: value pinned to its joint.
        ctx.font = '600 20px system-ui, sans-serif';
        ctx.textBaseline = 'middle';
        angles.forEach((a) => {
            const p = landmarks[a.anchor];
            if (!p) return;
            const st = statusByAngle.get(a.id);
            const text = `${Math.round(a.value)}°`;
            const w = ctx.measureText(text).width + 16;
            const x = p.x * canvas.width + 12;
            const y = p.y * canvas.height - 12;
            ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
            ctx.beginPath();
            ctx.roundRect(x, y - 15, w, 30, 8);
            ctx.fill();
            if (st) {
                ctx.strokeStyle = statusColor(st);
                ctx.lineWidth = 2;
                ctx.stroke();
            }
            ctx.fillStyle = st ? statusColor(st) : '#e2e8f0';
            ctx.fillText(text, x + 8, y);
        });
    }, []);

    const loopRef = useRef(null);
    const loop = useCallback(() => {
        const video = videoRef.current;
        const landmarker = landmarkerRef.current;
        if (!video || !landmarker || video.readyState < 2) {
            rafRef.current = requestAnimationFrame(() => loopRef.current?.());
            return;
        }

        if (video.currentTime !== lastVideoTimeRef.current) {
            lastVideoTimeRef.current = video.currentTime;
            const result = landmarker.detectForVideo(video, performance.now());
            const landmarks = result.landmarks?.[0] || null;
            const angles = landmarks ? computeJointAngles(landmarks) : [];
            const evaluation = evaluateMovement(movementRef.current, angles);
            drawFrame(landmarks, evaluation, angles);
            setAnalysis({ evaluation, angles, detected: Boolean(landmarks) });
            if (landmarks && evaluation.score > bestScoreRef.current) {
                bestScoreRef.current = evaluation.score;
                setBestScore(evaluation.score);
            }
        }
        rafRef.current = requestAnimationFrame(() => loopRef.current?.());
    }, [drawFrame]);

    useEffect(() => {
        loopRef.current = loop;
    }, [loop]);

    const stopLoop = useCallback(() => {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
        lastVideoTimeRef.current = -1;
    }, []);

    const stopCamera = useCallback(() => {
        stopLoop();
        streamRef.current?.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
        if (videoRef.current) videoRef.current.srcObject = null;
        setSource(null);
        setAnalysis(null);
    }, [stopLoop]);

    const startCamera = useCallback(async () => {
        setError(null);
        try {
            await ensureLandmarker();
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { width: 1280, height: 720, facingMode: 'environment' },
                audio: false,
            });
            streamRef.current = stream;
            const video = videoRef.current;
            video.srcObject = stream;
            video.muted = true;
            await video.play();
            setSource('camera');
            stopLoop();
            loop();
        } catch (e) {
            setStatus('error');
            setError(e?.message || 'Could not start the camera.');
        }
    }, [ensureLandmarker, loop, stopLoop]);

    const handleFile = useCallback(async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;
        setError(null);
        try {
            await ensureLandmarker();
            streamRef.current?.getTracks().forEach((t) => t.stop());
            streamRef.current = null;
            const video = videoRef.current;
            video.srcObject = null;
            video.src = URL.createObjectURL(file);
            video.muted = true;
            video.loop = true;
            await video.play();
            setSource('file');
            stopLoop();
            loop();
        } catch (e) {
            setStatus('error');
            setError(e?.message || 'Could not read that video.');
        }
    }, [ensureLandmarker, loop, stopLoop]);

    useEffect(() => () => {
        stopLoop();
        streamRef.current?.getTracks().forEach((t) => t.stop());
        landmarkerRef.current?.close?.();
        landmarkerRef.current = null;
    }, [stopLoop]);

    const movement = getMovement(movementId);
    const evaluation = analysis?.evaluation;
    const verdict = analysis?.detected ? evaluation?.verdict : 'unknown';
    const verdictStyle = VERDICT_STYLES[verdict] || VERDICT_STYLES.unknown;

    return (
        <div className="p-6 space-y-6">
            <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <Activity className="w-6 h-6 text-indigo-600" />
                        Movement Analysis
                    </h1>
                    <p className="text-slate-500 mt-1">
                        Live joint-angle tracking with correctness feedback. Everything runs in the browser —
                        no video leaves the device.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    {source === 'camera' ? (
                        <button
                            onClick={stopCamera}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 text-white hover:bg-slate-900"
                        >
                            <CameraOff className="w-4 h-4" /> Stop camera
                        </button>
                    ) : (
                        <button
                            onClick={startCamera}
                            disabled={status === 'loading'}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60"
                        >
                            {status === 'loading'
                                ? <Loader2 className="w-4 h-4 animate-spin" />
                                : <Camera className="w-4 h-4" />}
                            Start camera
                        </button>
                    )}
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer">
                        <Upload className="w-4 h-4" /> Upload video
                        <input type="file" accept="video/*" className="hidden" onChange={handleFile} />
                    </label>
                </div>
            </div>

            {error && (
                <div className="flex items-start gap-2 p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-700">
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>{error}</div>
                </div>
            )}

            <div className="flex flex-wrap gap-2">
                {MOVEMENTS.map((m) => (
                    <button
                        key={m.id}
                        onClick={() => selectMovement(m.id)}
                        className={clsx(
                            'px-4 py-2 rounded-full text-sm font-medium border transition-colors',
                            m.id === movementId
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50',
                        )}
                    >
                        {m.name}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-video">
                        <video
                            ref={videoRef}
                            playsInline
                            className="absolute inset-0 w-full h-full object-contain"
                        />
                        <canvas
                            ref={canvasRef}
                            className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                        />
                        {!source && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 gap-2">
                                <Camera className="w-10 h-10" />
                                <p>Start the camera or upload a clip to begin.</p>
                            </div>
                        )}
                    </div>
                    <p className="text-sm text-slate-500 mt-3">{movement.description}</p>
                </div>

                <div className="space-y-4">
                    <div className="p-5 rounded-2xl border border-slate-200 bg-white">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-500">Form score</span>
                            <span className={clsx('px-3 py-1 rounded-full text-xs font-semibold border', verdictStyle.className)}>
                                {verdictStyle.label}
                            </span>
                        </div>
                        <div className="mt-2 flex items-end gap-2">
                            <span className="text-4xl font-bold text-slate-900">
                                {analysis?.detected ? evaluation.score : '--'}
                            </span>
                            <span className="text-slate-400 mb-1">/ 100</span>
                        </div>
                        <div className="mt-3 h-2 rounded-full bg-slate-100 overflow-hidden">
                            <div
                                className={clsx(
                                    'h-full transition-all duration-150',
                                    verdict === 'correct' ? 'bg-emerald-500' : verdict === 'close' ? 'bg-amber-500' : 'bg-rose-500',
                                )}
                                style={{ width: `${analysis?.detected ? evaluation.score : 0}%` }}
                            />
                        </div>
                        <div className="mt-3 text-xs text-slate-500">Best this session: {bestScore}/100</div>
                    </div>

                    <div className="p-5 rounded-2xl border border-slate-200 bg-white">
                        <h2 className="font-semibold text-slate-800 mb-3">Joint checks</h2>
                        <div className="space-y-3">
                            {(evaluation?.results || movement.rules.map((r) => ({ ...r, value: null, status: 'missing' }))).map((r) => (
                                <div key={r.angle} className="flex items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <div className="text-sm font-medium text-slate-700 truncate">{r.label}</div>
                                        <div className="text-xs text-slate-400">target {r.min}–{r.max}°</div>
                                    </div>
                                    <div
                                        className="text-sm font-semibold tabular-nums"
                                        style={{ color: statusColor(r.status) }}
                                    >
                                        {r.value == null ? '--' : `${Math.round(r.value)}°`}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="p-5 rounded-2xl border border-slate-200 bg-white">
                        <h2 className="font-semibold text-slate-800 mb-3">Coaching cues</h2>
                        {evaluation?.faults?.length ? (
                            <ul className="space-y-2">
                                {evaluation.faults.map((f) => (
                                    <li key={f.angle} className="flex gap-2 text-sm text-slate-600">
                                        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                        <span>{f.cue}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="flex gap-2 text-sm text-slate-600">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                <span>
                                    {analysis?.detected
                                        ? 'All tracked joints are inside their target range.'
                                        : 'Waiting for a full-body view of the athlete.'}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovementAnalysis;
