"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        const finePointer = window.matchMedia("(pointer: fine)").matches;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!finePointer || reducedMotion) return;

        if (!enabled) {
            setEnabled(true);
            return;
        }

        const dot = dotRef.current;
        const ring = ringRef.current;
        if (!dot || !ring) return;

        gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

        const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
        const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
        const ringX = gsap.quickTo(ring, "x", { duration: 0.36, ease: "power3.out" });
        const ringY = gsap.quickTo(ring, "y", { duration: 0.36, ease: "power3.out" });

        let visible = false;

        const onMove = (enabled: PointerEvent) => {
            if (!visible) {
                visible = true;
                gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: "auto" });
            }

            dotX(enabled.clientX);
            dotY(enabled.clientY);
            ringX(enabled.clientX);
            ringY(enabled.clientY);
        };

        const onOver = (e: Event) => {
            const target = e.target as HTMLElement | null;
            const interactive  = target?.closest('a, button, [role="button"], [data-cursor="interactive"]');
            gsap.to(ring, {
                scale: interactive ? 1.75 : 1,
                borderColor: interactive ? "rgba(167, 139, 250, 0.95)" : "rgba(167, 139, 250, 0.45)",
                backgroundColor: interactive ? "rgba(167, 139, 250, 0.12)" : "transparent",
                duration: 0.22,
                ease: "power2.out",
                overwrite: "auto",
            });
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

        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerover", onOver, { passive: true });
        window.addEventListener("pointerdown", onDown, { passive: true });
        window.addEventListener("pointerup", onUp, { passive: true });
        window.addEventListener("pointerleave", onLeave);

        return () => {
            window.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerover", onOver);
            window.removeEventListener("pointerdown", onDown);
            window.removeEventListener("pointerup", onUp);
            document.removeEventListener("pointerleave", onLeave);
        };
    }, [enabled]);

    if (!enabled) return null;

    return (
        <>
        <div ref={ringRef} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-[9998] h-8 w-8 rounded-full border border-[#a78bfa]/45 will-change-transform"/>

        <div ref={dotRef} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 rounded-full bg-[#a78bfa] will-change-transform" />
        </>
    )
}