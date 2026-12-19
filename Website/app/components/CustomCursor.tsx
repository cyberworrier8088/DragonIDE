"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const finePointer = window.matchMedia("(pointer: fine)").matches;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!finePointer || reducedMotion) return;

        const dot = dotRef.current;
        const ring = ringRef.current;
        if (!dot || !ring) return;

        document.documentElement.classList.add("dragon-cursor-active");

        gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

        const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
        const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });

        let visible = false;
        let lockedTarget: HTMLElement | null = null;
        let scanTimeline: gsap.core.Timeline | null = null;
        let commandDelay: gsap.core.Tween | null = null;

        const onMove = (enabled: PointerEvent) => {
            if (!visible) {
                visible = true;
                gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: "auto" });
            }

            dotX(enabled.clientX);
            dotY(enabled.clientY);

            if (!lockedTarget) {
                gsap.to(ring, {
                    x: enabled.clientX,
                    y: enabled.clientY,
                    duration: 0.36,
                    ease: "power3.out",
                    overwrite: "auto",
                });
            }
        };

        const onOver = (e: Event) => {
            const target = e.target as HTMLElement | null;
            const interactive = target?.closest<HTMLElement>('a, button, [role="button"], [data-cursor="interactive"]') ?? null;

            const previousTarget = lockedTarget;

            if (previousTarget === interactive) return;

            lockedTarget = interactive;

            const command = ring.querySelector<HTMLElement>("[data-cursor-command]");

            commandDelay?.kill();
            commandDelay = null;

            if (command) {
                gsap.killTweensOf(command);
                gsap.set(command, { opacity: 0 });

                const href = interactive?.getAttribute("href") ?? "";

                const label = interactive?.id === "demo" ? "Editor preview" : href === "#downloads" ? "Get DragonIDE" : href === "#demo" ? "Watch demo" : interactive?.hasAttribute("download") ? "Download" : href.includes("/releases/") ? "Download" : href.includes("github.com") ? "View source" : "";

                if (interactive && label) {
                    command.textContent = label;

                    commandDelay = gsap.delayedCall(0.5, () => {
                        if (lockedTarget !== interactive) return;

                        gsap.to(command, {
                            opacity: 1,
                            duration: 0.18,
                            overwrite: "auto",
                        });
                    });
                }
            }

            const scan = ring.querySelector<HTMLElement>("[data-cursor-scan]");

            if (scan && previousTarget !== interactive) {
                scanTimeline?.kill();
                scanTimeline = null;
                gsap.set(scan, { opacity: 0, y: 0 });

                if (interactive?.id === "demo") {
                    scanTimeline = gsap.timeline({ delay: 0.45 }).to(scan, {
                        opacity: 0.9,
                        duration: 0.12,
                    }).to(scan, {
                        y: () => Math.max(0, ring.offsetHeight - 16),
                        duration: 0.8,
                        ease: "power1.inOut",
                    }).to(scan, {
                        opacity: 0,
                        duration: 0.18,
                    });
                }
            }

            if (interactive) {
                const rect = interactive.getBoundingClientRect();

                gsap.to(ring, {
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2,
                    width: rect.width + 16,
                    height: rect.height + 16,
                    scale: 1,
                    duration: 0.45,
                    ease: "elastic.out(0.5, 0.15)",
                    overwrite: "auto",
                });
            } else {
                gsap.to(ring, {
                    width: 32,
                    height: 32,
                    scale: 1,
                    duration: 0.35,
                    ease: "power3.out",
                    overwrite: "auto",
                });
            }

            gsap.to(dot, {
                scale: interactive ? 0.5 : 1,
                duration: 0.2,
                overwrite: "auto",
            });
        };

        const onDown = () => {
            gsap.to(ring, { scale: 0.8, duration: 0.12, overwrite: "auto" });
        };

        const onUp = () => {
            gsap.to(ring, { scale: 1, duration: 0.18, ease: "power2.out", overwrite: "auto" });
        };

        const onLeave = () => {
            visible = false;
            lockedTarget = null;

            scanTimeline?.kill();
            scanTimeline = null;

            commandDelay?.kill();
            commandDelay = null;

            const command = ring.querySelector<HTMLElement>("[data-cursor-command]");

            if (command) {
                gsap.killTweensOf(command);
                gsap.set(command, { opacity: 0 });
            }

            const scan = ring.querySelector<HTMLElement>("[data-cursor-scan]");
            if (scan) {
                gsap.set(scan, { opacity: 0, y: 0 });
            }

            gsap.to([dot, ring], {
                opacity: 0,
                duration: 0.2,
                overwrite: "auto",
            });
        };

        const updateLockedPosition = () => {
            if (!lockedTarget) return;

            const rect = lockedTarget.getBoundingClientRect();

            gsap.to(ring, {
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
                duration: 0.15,
                ease: "power2.out",
                overwrite: "auto",
            });
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerover", onOver, { passive: true });
        window.addEventListener("pointerdown", onDown, { passive: true });
        window.addEventListener("pointerup", onUp, { passive: true });
        window.addEventListener("pointerleave", onLeave);
        window.addEventListener("scroll", updateLockedPosition, { passive: true });
        window.addEventListener("resize", updateLockedPosition);

        return () => {
            window.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerover", onOver);
            window.removeEventListener("pointerdown", onDown);
            window.removeEventListener("pointerup", onUp);
            document.removeEventListener("pointerleave", onLeave);
            window.removeEventListener("scroll", updateLockedPosition);
            window.removeEventListener("resize", updateLockedPosition);

            scanTimeline?.kill();
            commandDelay?.kill();

            const command = ring.querySelector<HTMLElement>("[data-cursor-command]");
            if (command) {
                gsap.killTweensOf(command);
            }

            gsap.killTweensOf([dot, ring]);

            document.documentElement.classList.remove("dragon-cursor-active");
        };
    }, []);
    return (
        <>

            <div
                ref={ringRef}
                aria-hidden="true"
                className="pointer-events-none opacity-0 fixed top-0 left-0 z-[9998] h-8 w-8 will-change-transform"
            >
                <span className="absolute left-0 top-0 h-2 w-2 border-l border-t border-[#a78bfa]" />
                <span className="absolute right-0 top-0 h-2 w-2 border-r border-t border-[#a78bfa]" />
                <span className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-[#a78bfa]" />
                <span className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-[#a78bfa]" />
                <span data-cursor-scan className="pointer-events-none absolute inset-x-2 top-2 h-px bg-gradient-to-r from-transparent via-[#c4b5fd] to-transparent opacity-0"></span>
                <span data-cursor-command className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#18181b] px-2 py-1 font-mono text-[10px] tracking-wide text-[#c4b5fd] opacity-0"></span>
            </div>


            <div ref={dotRef} aria-hidden="true" className="pointer-events-none opacity-0 fixed top-0 left-0 z-[9999] h-2 w-2 rounded-full bg-[#a78bfa] will-change-transform" />
        </>
    )
}