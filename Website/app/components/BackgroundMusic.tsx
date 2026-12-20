"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";

type Position = { x: number; y: number };
const TRACK = "/dragonide-ambient-original.mp3";
const MARGIN = 12;

export default function BackgroundMusic() {
    const audioRef = useRef<HTMLAudioElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const dragRef = useRef<{
        pointerId: number;
        startX: number;
        startY: number;
        originX: number;
        originY: number;
    } | null>(null);
    const positionRef = useRef<Position>({ x: MARGIN, y: MARGIN });

    const [position, setPosition] = useState<Position | null>(null);
    const [expanded, setExpanded] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [volume, setVolume] = useState(18);
    const [blocked, setBlocked] = useState(false);
    const [ready, setReady] = useState(false);

    const clamp = useCallback((next: Position): Position => {
        const box = panelRef.current;
        const width = box?.offsetWidth ?? 220;
        const height = box?.offsetHeight ?? 60;
        return {
            x: Math.min(Math.max(MARGIN, next.x), Math.max(MARGIN, window.innerWidth - width - MARGIN)),
            y: Math.min(Math.max(MARGIN, next.y), Math.max(MARGIN, window.innerHeight - height - MARGIN)),
        };
    }, []);

    const move = useCallback((next: Position) => {
        const safe = clamp(next);
        positionRef.current = safe;
        setPosition(safe);
    }, [clamp]);

    useEffect(() => {
        const storedVolume = window.localStorage.getItem("dragonide-music-volume");
        const savedVolume = storedVolume === null ? NaN : Number(storedVolume);
        const initialVolume = Number.isFinite(savedVolume) && savedVolume >= 0 && savedVolume <= 100
            ? savedVolume : 18;

        window.requestAnimationFrame(() => {
            setVolume(initialVolume);
        });
        if (audioRef.current) audioRef.current.volume = initialVolume / 100;

        const saved = window.localStorage.getItem("dragonide-music-position");
        let initial: Position | null = null;
        if (saved) {
            try {
                const value: unknown = JSON.parse(saved);
                if (value && typeof value === "object" && "x" in value && "y" in value &&
                    typeof value.x === "number" && typeof value.y === "number" &&
                    Number.isFinite(value.x) && Number.isFinite(value.y)) {
                    initial = { x: value.x, y: value.y };
                }
            } catch { /* Ignore invalid saved position. */ }
        }

        window.requestAnimationFrame(() => {
            move(initial ?? {
                x: window.innerWidth - (panelRef.current?.offsetWidth ?? 220) - 20,
                y: window.innerHeight - (panelRef.current?.offsetHeight ?? 60) - 20,
            });
            setReady(true);
        });

        // Try to restore the preference. Browsers may reject unprompted playback.
        if (window.localStorage.getItem("dragonide-music-enabled") !== "false") {
            void audioRef.current?.play().then(() => {
                setPlaying(true);
                setBlocked(false);
            }).catch(() => {
                setPlaying(false);
                setBlocked(true);
            });
        }
    }, [move]);

    useEffect(() => {
        if (!ready) return;
        const onResize = () => move(positionRef.current);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, [move, ready]);

    useEffect(() => {
        if (!ready) return;
        // Expanding the player changes its dimensions; keep it within the viewport.
        const id = window.requestAnimationFrame(() => move(positionRef.current));
        return () => window.cancelAnimationFrame(id);
    }, [expanded, move, ready]);

    async function toggle() {
        const audio = audioRef.current;
        if (!audio) return;
        if (!audio.paused) {
            audio.pause();
            setPlaying(false);
            setBlocked(false);
            window.localStorage.setItem("dragonide-music-enabled", "false");
            return;
        }
        window.localStorage.setItem("dragonide-music-enabled", "true");
        try {
            await audio.play();
            setPlaying(true);
            setBlocked(false);
        } catch {
            setPlaying(false);
            setBlocked(true);
        }
    }

    function beginDrag(event: PointerEvent<HTMLButtonElement>) {
        if (event.button !== 0 && event.pointerType === "mouse") return;
        dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            originX: positionRef.current.x,
            originY: positionRef.current.y,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
    }

    function updateDrag(event: PointerEvent<HTMLButtonElement>) {
        const drag = dragRef.current;
        if (!drag || drag.pointerId !== event.pointerId) return;
        move({
            x: drag.originX + event.clientX - drag.startX,
            y: drag.originY + event.clientY - drag.startY,
        });
    }

    function endDrag(event: PointerEvent<HTMLButtonElement>) {
        if (dragRef.current?.pointerId !== event.pointerId) return;
        dragRef.current = null;
        window.localStorage.setItem("dragonide-music-position", JSON.stringify(positionRef.current));
    }

    function changeVolume(next: number) {
        setVolume(next);
        if (audioRef.current) audioRef.current.volume = next / 100;
        window.localStorage.setItem("dragonide-music-volume", String(next));
    }

    return (
        <>
            <audio
                ref={audioRef}
                src={TRACK}
                loop
                preload="none"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onError={() => { setPlaying(false); setBlocked(true); }}
            />
            <div
                ref={panelRef}
                className="fixed z-40 w-[min(280px,calc(100vw-24px))] rounded-2xl border border-white/10 bg-[#18171c]/95 p-2 text-zinc-100 shadow-[0_16px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl"
                style={position ? { left: position.x, top: position.y } : { right: 20, bottom: 20, visibility: "hidden" }}
                role="group"
                aria-label="DragonIDE background music controls"
            >
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={toggle}
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#a78bfa] text-lg font-bold text-[#141119] transition-colors hover:bg-[#c4b5fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c4b5fd]"
                        aria-label={playing ? "Pause background music" : "Play background music"}
                        aria-pressed={playing}
                    >
                        {playing ? "Ⅱ" : "▶"}
                    </button>
                    <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-semibold">DragonIDE Radio</div>
                        <div className="truncate text-[11px] text-zinc-400">
                            {playing ? "Playing · Ambient" : blocked ? "Tap play to enable sound" : "Paused · Ambient"}
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={() => setExpanded((value) => !value)}
                        aria-label={expanded ? "Hide volume controls" : "Show volume controls"}
                        aria-expanded={expanded}
                        className="rounded-lg px-2 py-2 text-xs text-zinc-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#c4b5fd]"
                    >
                        {expanded ? "−" : "+"}
                    </button>
                    <button
                        type="button"
                        aria-label="Drag music player"
                        title="Drag to move"
                        onPointerDown={beginDrag}
                        onPointerMove={updateDrag}
                        onPointerUp={endDrag}
                        onPointerCancel={endDrag}
                        className="cursor-grab touch-none select-none rounded-lg px-2 py-2 text-lg leading-none text-zinc-400 hover:bg-white/10 active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-[#c4b5fd]"
                    >
                        ⠿
                    </button>
                </div>
                {expanded && (
                    <div className="flex items-center gap-3 px-2 pb-1 pt-3">
                        <label htmlFor="dragonide-music-volume" className="text-xs text-zinc-300">Volume</label>
                        <input
                            id="dragonide-music-volume"
                            type="range"
                            min="0"
                            max="100"
                            value={volume}
                            onChange={(event) => changeVolume(Number(event.target.value))}
                            className="min-w-0 flex-1 accent-[#a78bfa]"
                        />
                        <span className="w-8 text-right font-mono text-xs text-zinc-400">{volume}%</span>
                    </div>
                )}
            </div>
        </>
    );
}
