"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";


gsap.registerPlugin(useGSAP);

export default function Preloader() {

    const container = useRef<HTMLDivElement>(null);
    const [finished, setFinished] = useState(false);

    useGSAP(
        () => {
            const el = container.current;
            if (!el) return;

            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                setFinished(true);
                return;
            }

            const finishPreloader = () => {
                setFinished(true);
            };

            const timeline = gsap.timeline({
                onComplete: finishPreloader,
            });

            timeline.fromTo(
                ".preloader-logo",
                { opacity: 0, y: 24, scale: 0.92 },
                { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power1.out"}
            ).fromTo(
                ".preloader-label",
                { opacity: 0, y: 8},
                { opacity: 1, y: 0, duration: 0.4, ease: "power1.out"},
                "-=0.3"
            ).fromTo(
                ".preloader-progress",
                { scaleX: 0 },
                { scaleX: 1, duration: 1.5, ease: "power1.inOut" },
                "-=0.2"
            ).to(
                ".preloader-content",
                { opacity: 0, y: -20, duration: 0.3, ease: "power1.in"}
            ).to(
                el, {
                    yPercent: -100,
                    duration: 0.75,
                    ease: "power4.inOut",
                }
            );

            const safetyTimer = window.setTimeout(finishPreloader, 4000);

            return () => {
                window.clearTimeout(safetyTimer);
                timeline.kill();
            };
        },

        { scope: container }
    );

    if (finished) return null;

    return (
        <div ref={container} className="preloader" role="status" aria-label="Loading DragonIDE">

            <div className="preloader-content">
                <h1 className="preloader-logo">Dragon<span>IDE</span></h1>

                <p className="preloader-label">Preparing Something :)</p>

                <div className="preloader-track">
                    <div className="preloader-progress"/>
                </div>
            </div>
        </div>
    );
}