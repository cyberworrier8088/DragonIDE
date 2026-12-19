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
        const ringX = gsap.quickTo(ring, "x", { duration: 0.36, ease: "power3.out" });
        const ringY = gsap.quickTo(ring, "y", { duration: 0.36, ease: "power3.out" });

        let visible = false;
        let lockedTarget: HTMLElement | null = null;

        const onMove = (enabled: PointerEvent) => {
            if (!visible) {
                visible = true;
                gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: "auto" });
            }

            dotX(enabled.clientX);
            dotY(enabled.clientY);

            if (!lockedTarget) {
                ringX(enabled.clientX);
                ringY(enabled.clientY);
            }
        };

        const onOver = (e: Event) => {
            const target = e.target as HTMLElement | null;
            const interactive = target?.closest<HTMLElement>('a, button, [role="button"], [data-cursor="interactive"]') ?? null;
            lockedTarget = interactive;

            if (interactive) {
                const rect = interactive.getBoundingClientRect();

                gsap.to(ring, {
                    x: rect.left + rect.width / 2,
                    y: rect.top + rect.height / 2,
                    width: rect.width + 16,
                    height: rect.height + 16,
                    scale: 1,
                    duration: 0.45,
                    ease: "back.out(1.25)",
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
            gsap.to([dot, ring], { opacity: 0, duration: 0.2, overwrite: "auto" });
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
            </div>


            <div ref={dotRef} aria-hidden="true" className="pointer-events-none opacity-0 fixed top-0 left-0 z-[9999] h-2 w-2 rounded-full bg-[#a78bfa] will-change-transform" />
        </>
    )
}