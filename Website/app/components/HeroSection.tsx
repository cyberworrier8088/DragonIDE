"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HeroSection() {
    const root = useRef<HTMLElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();

            mm.add(
                "(prefers-reduced-motion: no-preference)",
                () => {
                    const tl = gsap.timeline({
                        defaults: { ease: "power3.out" },
                    });

                    tl.from(".hero-eyebrow", {
                        y: 16,
                        autoAlpha: 0,
                        duration: 0.65,
                    }).from(
                        ".hero-line",
                        {
                            y: 70,
                            autoAlpha: 0,
                            duration: 1,
                            stagger: 0.14,
                        },
                        "-=0.2"
                    ).from(
                        ".hero-intro",
                        {
                            y: 24,
                            autoAlpha: 0,
                            duration: 0.75,
                        },
                        "-=0.55"
                    ).from(
                        ".hero-actions",
                        {
                            y: 20,
                            autoAlpha: 0,
                            duration: 0.7,
                        },
                        "-=0.5"
                    ).from(
                        ".hero-stage",
                        {
                            y: 65,
                            autoAlpha: 0,
                            duration: 1.1,
                        },
                        "-=0.4"
                    );

                    gsap.to(".hero-stage-inner", {
                        y: -36,
                        scale: 0.985,
                        ease: "none",
                        scrollTrigger: {
                            trigger: root.current,
                            start: "top top",
                            end: "bottom top",
                            scrub: 1,
                        },
                    });
                }
            );

            return () => mm.revert();
        },
        { scope: root }
    );

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const motion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const syncPlayback = () => {
            if (motion.matches) {
                video.pause();
                video.currentTime = 0;
            } else {
                void video.play().catch(() => { });
            }
        };

        syncPlayback();
        motion.addEventListener("change", syncPlayback);

        return () => {
            motion.removeEventListener("change", syncPlayback);
        };
    }, []);

    return (
        <section ref={root} aria-labelledby="hero-title" className="relative overflow-hidden px-6 pb-16 pt-16 sm:pt-24">

            <div className="mx-auto max-w-6xl">
                <div className="hero-eyebrow flex flex-wrap justify-between gap-3 border-t border-zinc-800 pt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-500">

                    <span>DragonIDE / Desktop editor</span>
                    <span>Rust + Tauri 2</span>
                </div>

                <h1 id="hero-title" className="mt-12 max-w-5xl text-[clamp(3rem,9vw,8rem)] font-semibold leading-[0.95] tracking-[-0.065em]"><span className="hero-line block text-white">Code without</span><span className="hero-line block text-zinc-500">the weight</span></h1>

                <div className="mt-9 flex flex-col justify-between gap-8 md:flex-row md:items-end">
                    <p className="hero-intro max-w-lg text-base leading-7 text-zinc-400 sm:text-lg">
                        A lightweight desktop editor with Git, terminal, search, and code execution. Built with Rust and Tauri.
                    </p>

                    <div className="hero-actions flex flex-wrap gap-3">
                        <a href="#downloads" className="inline-flex items-center gap-5 rounded-md bg-[#a78bfa] px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-[#c4b5fd]">
                            Download DragonIDE
                            <span aria-hidden="true">↗</span>
                        </a>

                        <a href="#demo" className="inline-flex items-center rounded-md border border-zinc-700 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-zinc-400">Watch demo</a>
                    </div>
                </div>

                <div id="demo" data-cursor="interactive" className="hero-stage mt-16 sm:mt-24">
                    <div className="hero-stage-inner overflow-hidden rounded-xl border border-zinc-800 bg-[#111114] shadow-[0_30px_80px_rgba(0,0,0,0.35)]">

                        <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">

                            <div aria-hidden="true" className="flex gap-1.5">

                                <span className="h-2 w-2 rounded-full bg-zinc-600" />
                                <span className="h-2 w-2 rounded-full bg-zinc-600" />
                                <span className="h-2 w-2 rounded-full bg-zinc-600" />

                            </div>

                            <span className="text-xs text-zinc-400">
                                DragonIDE - Demo
                            </span>

                            <span className="text-[10px] uppercase tracking-wider text-zinc-500">MP4</span>
                        </div>

                        <video ref={videoRef} src="/demo.mp4" muted loop playsInline controls preload="metadata" aria-label="DragonIDE editor demonstration" className="block aspect-video w-full bg-[#09090b] object-contain" />

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 px-4 py-3 text-xs text-zinc-500">
                            <span>Actual DragonIDE interface</span>
                            <span>Recorded product demo</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}