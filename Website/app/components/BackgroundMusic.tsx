"use client";

import { useRef, useState } from "react";

export default function BackgroundMusic() {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [playing, setPlaying] = useState(false);

    async function toggle() {
        const audio = audioRef.current;
        if (!audio) return;

        if (playing) {
            audio.pause();
            setPlaying(false);
            return;
        }

        try {
            audio.volume = 0.50;
            await audio.play();
            setPlaying(true);
        } catch {
            setPlaying(false);
        }
    }

    return (
        <div className="fixed bottom-5 right-5 z-40">
            <audio ref={audioRef} src="/dragonide-ambient-original.mp3" loop preload="none" onEnded={() => setPlaying(false)}></audio>

            <button type="button" onClick={toggle} aria-label={
                playing ? "Pause background music" : "Play backgorund music"
            } aria-pressed={playing} className="flex items-center gap-2 rounded-full border border-zinc-700 bg-[#18181b] px-4 py-3 text-xs font-medium text-zinc-100 shadow-xl transition-colors hover:border-[#a78bfa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a78bfa]">
                <span aria-hidden="true">
                    {playing ? "♫" : "♪"}
                </span>
                {playing ? "Music on" : "Music off"}
            </button>
        </div>
    );
}