import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FilesetResolver, PoseLandmarker, DrawingUtils } from '@mediapipe/tasks-vision';
import {
    Activity, Camera, CameraOff, Upload, AlertTriangle, CheckCircle2, Loader2,
    Circle, Square, Star, Trash2, GitCompare, Download, FileUp, Sparkles, FileVideo, Play, SwitchCamera,
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { clsx } from 'clsx';
import {
    compareToPrototype,
    deletePrototype,
    exportPrototype,
    framesVector,
    importPrototype,
    loadPrototypes,
    savePrototype,
    tempoNote,
} from '../lib/movementCompare';
import { builtinPrototypes } from '../lib/referenceModels';
import { consistencyNote, evaluateVideo, extractTakeFromVideo } from '../lib/videoEvaluation';
import {
    MOVEMENTS,
    POSE_CONNECTIONS,
    computeJointAngles,
    evaluateMovement,
    getMovement,
    statusColor,
} from '../lib/poseAnalysis';

// Runtime and model are bundled rather than fetched from a CDN, so the app
// works offline — a hard requirement inside the Android WebView, where a
// training hall often has no usable signal.
const WASM_BASE = `${import.meta.env.BASE_URL}mediapipe/wasm`;
const MODEL_URL = `${import.meta.env.BASE_URL}mediapipe/pose_landmarker_lite.task`;

// The lite model is the mobile-friendly trade-off: roughly half the size and
// noticeably faster on a phone CPU than the full model, at some accuracy cost.

const VERDICT_STYLES = {
    correct: { label: 'Correct', className: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
    close: { label: 'Almost', className: 'bg-amber-100 text-amber-700 border-amber-200' },
    incorrect: { label: 'Needs work', className: 'bg-rose-100 text-rose-700 border-rose-200' },
    unknown: { label: 'No athlete detected', className: 'bg-slate-100 text-slate-500 border-slate-200' },
};

const MovementAnalysis = ({ standalone = false }) => {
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
    const [facingMode, setFacingMode] = useState('environment');
    const wakeLockRef = useRef(null);

    // --- Stage 2: prototype recording + comparison ---
    const recordingRef = useRef(null); // 'prototype' | 'attempt' | null
    const takeRef = useRef([]);
    const [recording, setRecording] = useState(null);
    const [takeLength, setTakeLength] = useState(0);
    const [prototypes, setPrototypes] = useState(() => loadPrototypes());
    const [selectedPrototypeId, setSelectedPrototypeId] = useState(null);
    const [comparison, setComparison] = useState(null);
    const [videoReport, setVideoReport] = useState(null);
    const [evaluating, setEvaluating] = useState(false);
    const [progress, setProgress] = useState(0);

    const BUILTIN = builtinPrototypes();
    const movementPrototypes = [
        ...BUILTIN.filter((p) => p.movementId === movementId),
        ...prototypes.filter((p) => p.movementId === movementId),
    ];
    const selectedPrototype =
        movementPrototypes.find((p) => p.id === selectedPrototypeId) || movementPrototypes[0] || null;

    // Mirrored into a ref so the stop-recording handler stays stable.
    const selectedPrototypeRef = useRef(null);
    useEffect(() => {
        selectedPrototypeRef.current = selectedPrototype;
    }, [selectedPrototype]);

    const startRecording = useCallback((kind) => {
        setError(null);
        setComparison(null);
        takeRef.current = [];
        setTakeLength(0);
        recordingRef.current = kind;
        setRecording(kind);
    }, []);

    const stopRecording = () => {
        const kind = recordingRef.current;
        const frames = takeRef.current;
        recordingRef.current = null;
        setRecording(null);
        if (!kind) return;

        try {
            if (kind === 'prototype') {
                const movement = getMovement(movementRef.current.id);
                const saved = savePrototype({
                    name: `${movement.name} · ${new Date().toLocaleString()}`,
                    movementId: movement.id,
                    frames,
                });
                setPrototypes((prev) => [saved, ...prev]);
                setSelectedPrototypeId(saved.id);
            } else {
                const prototype = selectedPrototypeRef.current;
                if (!prototype) {
                    setError('Record or select a prototype before comparing an attempt.');
                    return;
                }
                const result = compareToPrototype(prototype, frames);
                if (!result.ok) {
                    setError(result.reason);
                    return;
                }
                setComparison({ ...result, prototypeName: prototype.name });
            }
        } catch (e) {
            setError(e?.message || 'Could not finish the recording.');
        }
    };

    // Offline pass over the whole clip: scrub, find every rep, score each one.
    const evaluateWholeVideo = async () => {
        const prototype = selectedPrototypeRef.current;
        const video = videoRef.current;
        if (!prototype || !video) return;
        setError(null);
        setVideoReport(null);
        setComparison(null);
        setEvaluating(true);
        setProgress(0);
        stopLoop();
        try {
            const landmarker = await ensureLandmarker();
            const take = await extractTakeFromVideo(video, landmarker, { onProgress: setProgress });
            const report = evaluateVideo(prototype, take);
            if (!report.ok) setError(report.reason);
            else setVideoReport({ ...report, prototypeName: prototype.name });
        } catch (e) {
            setError(e?.message || 'Could not evaluate that video.');
        } finally {
            setEvaluating(false);
            lastVideoTimeRef.current = -1;
            loop();
        }
    };

    const jumpToRep = (rep) => {
        const video = videoRef.current;
        if (!video) return;
        video.currentTime = rep.startTime;
        video.play().catch(() => {});
    };

    const handleImport = async (event) => {
        const file = event.target.files?.[0];
        event.target.value = '';
        if (!file) return;
        try {
            const imported = importPrototype(await file.text());
            setPrototypes(loadPrototypes());
            setSelectedPrototypeId(imported.id);
            setComparison(null);
            setError(null);
        } catch (e) {
            setError(e?.message || 'Could not import that model.');
        }
    };

    const handleExport = (prototype) => {
        const blob = new Blob([exportPrototype(prototype)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${prototype.movementId}-model.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const removePrototype = useCallback((id) => {
        setPrototypes(deletePrototype(id));
        setComparison(null);
    }, []);

    const selectMovement = useCallback((id) => {
        movementRef.current = getMovement(id);
        bestScoreRef.current = 0;
        setMovementId(id);
        setBestScore(0);
        setAnalysis(null);
        setComparison(null);
        setVideoReport(null);
        setSelectedPrototypeId(null);
        recordingRef.current = null;
        setRecording(null);
    }, []);

    const ensureLandmarker = useCallback(async () => {
        if (landmarkerRef.current) return landmarkerRef.current;
        setStatus('loading');
        const fileset = await FilesetResolver.forVisionTasks(WASM_BASE);
        const options = (delegate) => ({
            baseOptions: { modelAssetPath: MODEL_URL, delegate },
            runningMode: 'VIDEO',
            numPoses: 1,
            minPoseDetectionConfidence: 0.5,
            minPosePresenceConfidence: 0.5,
            minTrackingConfidence: 0.5,
        });
        try {
            landmarkerRef.current = await PoseLandmarker.createFromOptions(fileset, options('GPU'));
        } catch {
            // Plenty of Android WebViews cannot hand WebGL to the task; CPU still works.
            landmarkerRef.current = await PoseLandmarker.createFromOptions(fileset, options('CPU'));
        }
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
            if (recordingRef.current && landmarks) {
                takeRef.current.push(framesVector(landmarks));
                setTakeLength(takeRef.current.length);
            }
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
        wakeLockRef.current?.release?.().catch(() => {});
        wakeLockRef.current = null;
        streamRef.current?.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
        if (videoRef.current) videoRef.current.srcObject = null;
        setSource(null);
        setAnalysis(null);
    }, [stopLoop]);

    const startCamera = useCallback(async (facing = facingMode) => {
        setError(null);
        try {
            await ensureLandmarker();
            streamRef.current?.getTracks().forEach((t) => t.stop());
            const stream = await navigator.mediaDevices.getUserMedia({
                video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: facing },
                audio: false,
            });
            // Athletes drill for minutes at a time without touching the screen.
            try {
                wakeLockRef.current = await navigator.wakeLock?.request('screen');
            } catch {
                // Wake lock is a nicety; carry on without it.
            }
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
    }, [ensureLandmarker, facingMode, loop, stopLoop]);

    const flipCamera = () => {
        const next = facingMode === 'environment' ? 'user' : 'environment';
        setFacingMode(next);
        if (source === 'camera') startCamera(next);
    };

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
            setVideoReport(null);
            setComparison(null);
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
        wakeLockRef.current?.release?.().catch(() => {});
        streamRef.current?.getTracks().forEach((t) => t.stop());
        landmarkerRef.current?.close?.();
        landmarkerRef.current = null;
    }, [stopLoop]);

    const movement = getMovement(movementId);
    const evaluation = analysis?.evaluation;
    const verdict = analysis?.detected ? evaluation?.verdict : 'unknown';
    const verdictStyle = VERDICT_STYLES[verdict] || VERDICT_STYLES.unknown;

    return (
        <div className={clsx('p-6 space-y-6', standalone && 'min-h-screen bg-slate-50 max-w-6xl mx-auto')}>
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
                    {source === 'camera' && (
                        <button
                            onClick={flipCamera}
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                            title="Switch between the front and rear camera"
                        >
                            <SwitchCamera className="w-4 h-4" />
                        </button>
                    )}
                    {source === 'camera' ? (
                        <button
                            onClick={stopCamera}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 text-white hover:bg-slate-900"
                        >
                            <CameraOff className="w-4 h-4" /> Stop camera
                        </button>
                    ) : (
                        <button
                            onClick={() => startCamera()}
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

                    {/* Stage 2 — record a prototype, then compare attempts against it. */}
                    <div className="mt-4 p-5 rounded-2xl border border-slate-200 bg-white">
                        <div className="flex items-center justify-between gap-3 flex-wrap">
                            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
                                <GitCompare className="w-4 h-4 text-indigo-600" />
                                Prototype comparison
                            </h2>
                            {recording ? (
                                <button
                                    onClick={stopRecording}
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-600 text-white hover:bg-rose-700"
                                >
                                    <Square className="w-4 h-4" />
                                    Stop ({takeLength} frames)
                                </button>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => startRecording('prototype')}
                                        disabled={!source}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 disabled:opacity-50"
                                    >
                                        <Star className="w-4 h-4" /> Record prototype
                                    </button>
                                    <button
                                        onClick={evaluateWholeVideo}
                                        disabled={source !== 'file' || !selectedPrototype || evaluating}
                                        title={source === 'file' ? 'Score every repetition in the uploaded clip' : 'Upload a video to evaluate it end to end'}
                                        className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 disabled:opacity-50 text-sm"
                                    >
                                        {evaluating ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileVideo className="w-4 h-4" />}
                                        Evaluate whole video
                                    </button>
                                    <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer text-sm">
                                        <FileUp className="w-4 h-4" /> Import model
                                        <input type="file" accept="application/json,.json" className="hidden" onChange={handleImport} />
                                    </label>
                                    <button
                                        onClick={() => startRecording('attempt')}
                                        disabled={!source || !selectedPrototype}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 text-white hover:bg-slate-900 disabled:opacity-50"
                                    >
                                        <Circle className="w-4 h-4" /> Record attempt
                                    </button>
                                </div>
                            )}
                        </div>

                        {recording && (
                            <p className="mt-3 text-sm text-rose-600 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-rose-600 animate-pulse" />
                                Recording the {recording === 'prototype' ? 'reference execution' : 'attempt'} —
                                perform the movement once, then stop.
                            </p>
                        )}

                        {!recording && movementPrototypes.length === 0 && (
                            <p className="mt-3 text-sm text-slate-500">
                                No reference available for {movement.name}. Record one, or import a model file.
                            </p>
                        )}

                        {movementPrototypes.length > 0 && (
                            <div className="mt-4 space-y-2">
                                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    Reference used
                                </div>
                                {movementPrototypes.map((p) => (
                                    <div
                                        key={p.id}
                                        className={clsx(
                                            'flex items-center justify-between gap-3 px-3 py-2 rounded-lg border cursor-pointer',
                                            p.id === selectedPrototype?.id
                                                ? 'border-indigo-300 bg-indigo-50'
                                                : 'border-slate-200 hover:bg-slate-50',
                                        )}
                                        onClick={() => setSelectedPrototypeId(p.id)}
                                    >
                                        <div className="min-w-0">
                                            <div className="text-sm font-medium text-slate-700 truncate flex items-center gap-2">
                                                {p.source === 'builtin' && <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />}
                                                {p.name}
                                                {p.source === 'builtin' && (
                                                    <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-700">
                                                        MODEL
                                                    </span>
                                                )}
                                                {p.source === 'imported' && (
                                                    <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-sky-100 text-sky-700">
                                                        IMPORTED
                                                    </span>
                                                )}
                                            </div>
                                            <div className="text-xs text-slate-400 truncate">
                                                {p.note || `${p.sourceFrameCount} frames captured`}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 shrink-0">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleExport(p); }}
                                                className="p-1.5 rounded-md text-slate-400 hover:text-indigo-600 hover:bg-indigo-50"
                                                aria-label="Export model"
                                            >
                                                <Download className="w-4 h-4" />
                                            </button>
                                            {p.source !== 'builtin' && (
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); removePrototype(p.id); }}
                                                    className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                                                    aria-label="Delete prototype"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {comparison && (
                            <div className="mt-5 pt-5 border-t border-slate-100 space-y-4">
                                <div className="flex items-end gap-3 flex-wrap">
                                    <div>
                                        <div className="text-sm text-slate-500">Match against prototype</div>
                                        <div className="text-4xl font-bold text-slate-900">{comparison.score}
                                            <span className="text-base font-normal text-slate-400"> / 100</span>
                                        </div>
                                    </div>
                                    <div className="text-sm text-slate-500 pb-1">
                                        mean deviation {comparison.meanError}° · {tempoNote(comparison.tempoRatio)}
                                        {comparison.mirrored && ' · matched as a mirrored (opposite-handed) stance'}
                                    </div>
                                </div>

                                <div className="h-40">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={comparison.timeline} margin={{ top: 5, right: 8, bottom: 5, left: -20 }}>
                                            <XAxis
                                                dataKey="phase"
                                                tick={{ fontSize: 11, fill: '#94a3b8' }}
                                                tickFormatter={(v) => `${v}%`}
                                            />
                                            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} unit="°" />
                                            <Tooltip
                                                formatter={(v) => [`${v}°`, 'deviation']}
                                                labelFormatter={(v) => `${v}% through the movement`}
                                            />
                                            <ReferenceLine y={8} stroke="#22c55e" strokeDasharray="4 4" />
                                            <ReferenceLine y={16} stroke="#f59e0b" strokeDasharray="4 4" />
                                            <Line type="monotone" dataKey="error" stroke="#4f46e5" strokeWidth={2} dot={false} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>

                                <div className="space-y-2">
                                    {comparison.joints.map((j) => (
                                        <div key={j.id} className="flex items-center gap-3">
                                            <div className="w-32 shrink-0 text-sm text-slate-600">{j.label}</div>
                                            <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                                                <div
                                                    className="h-full"
                                                    style={{
                                                        width: `${Math.min(100, (j.meanError / 30) * 100)}%`,
                                                        backgroundColor: statusColor(j.status),
                                                    }}
                                                />
                                            </div>
                                            <div className="w-36 text-right text-xs tabular-nums text-slate-500">
                                                {j.meanError}° off · {j.bias > 0 ? 'more open' : 'more closed'}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {comparison.worstJoint && (
                                    <div className="text-sm text-slate-600 flex gap-2">
                                        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                        <span>
                                            Biggest difference from the prototype: <strong>{comparison.worstJoint.label}</strong>,
                                            averaging {comparison.worstJoint.meanError}° {comparison.worstJoint.bias > 0 ? 'more open' : 'more closed'}
                                            {' '}(peaking at {comparison.worstJoint.worstError}°).
                                        </span>
                                    </div>
                                )}
                            </div>
                        )}

                        {evaluating && (
                            <div className="mt-5 pt-5 border-t border-slate-100">
                                <div className="flex items-center justify-between text-sm text-slate-600">
                                    <span>Scrubbing the clip and scoring every repetition…</span>
                                    <span className="tabular-nums">{Math.round(progress * 100)}%</span>
                                </div>
                                <div className="mt-2 h-2 rounded-full bg-slate-100 overflow-hidden">
                                    <div className="h-full bg-emerald-500 transition-all" style={{ width: `${progress * 100}%` }} />
                                </div>
                            </div>
                        )}

                        {videoReport && !evaluating && (
                            <div className="mt-5 pt-5 border-t border-slate-100 space-y-4">
                                <div className="flex items-end justify-between gap-3 flex-wrap">
                                    <div>
                                        <div className="text-sm text-slate-500">
                                            Whole-clip evaluation vs {videoReport.prototypeName}
                                        </div>
                                        <div className="text-4xl font-bold text-slate-900">
                                            {videoReport.meanScore}
                                            <span className="text-base font-normal text-slate-400"> / 100 average</span>
                                        </div>
                                    </div>
                                    <div className="text-sm text-slate-500 pb-1">
                                        {videoReport.repCount} {videoReport.repCount === 1 ? 'repetition' : 'repetitions'} found
                                        {!videoReport.segmented && ' (scored as one continuous take)'}
                                    </div>
                                </div>

                                <div className="text-sm text-slate-600">
                                    {consistencyNote(videoReport.consistency)}
                                </div>

                                {videoReport.repCount > 1 && (
                                    <div className="h-32">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <LineChart data={videoReport.chart} margin={{ top: 5, right: 8, bottom: 5, left: -20 }}>
                                                <XAxis dataKey="rep" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                                                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                                                <Tooltip
                                                    formatter={(v) => [`${v}/100`, 'match']}
                                                    labelFormatter={(v) => `Rep ${v}`}
                                                />
                                                <ReferenceLine y={videoReport.meanScore} stroke="#94a3b8" strokeDasharray="4 4" />
                                                <Line type="monotone" dataKey="score" stroke="#059669" strokeWidth={2} dot={{ r: 3 }} />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                )}

                                <div className="space-y-2">
                                    {videoReport.reps.map((rep) => (
                                        <button
                                            key={rep.index}
                                            onClick={() => jumpToRep(rep)}
                                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-left"
                                        >
                                            <Play className="w-4 h-4 text-slate-400 shrink-0" />
                                            <div className="w-16 shrink-0 text-sm font-medium text-slate-700">
                                                Rep {rep.index}
                                            </div>
                                            <div className="w-20 shrink-0 text-xs text-slate-400 tabular-nums">
                                                {rep.startTime.toFixed(1)}s
                                            </div>
                                            <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                                                <div
                                                    className="h-full"
                                                    style={{
                                                        width: `${rep.score}%`,
                                                        backgroundColor: statusColor(
                                                            rep.score >= 80 ? 'good' : rep.score >= 60 ? 'warn' : 'bad',
                                                        ),
                                                    }}
                                                />
                                            </div>
                                            <div className="w-12 text-right text-sm font-semibold tabular-nums text-slate-700">
                                                {rep.score}
                                            </div>
                                            <div className="w-28 text-right text-xs text-slate-400 truncate">
                                                {rep.worstJoint?.label}
                                            </div>
                                        </button>
                                    ))}
                                </div>

                                <div className="text-sm text-slate-600 flex gap-2">
                                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                    <span>
                                        Recurring across the clip: <strong>{videoReport.recurring[0]?.label}</strong>
                                        {' '}({videoReport.recurring[0]?.meanError}° average deviation).
                                        {' '}Weakest rep was #{videoReport.worstRep.index} at {videoReport.worstRep.score}/100.
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>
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
