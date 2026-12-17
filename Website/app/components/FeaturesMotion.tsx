"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function FeaturesMotion() {
    useGSAP(() => {
        const mm = gsap.matchMedia();

        mm.add(
            "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
            () => {

                gsap.fromTo(
                    ".features-heading",
                    {
                        y: 40,
                        autoAlpha: 0,
                    },
                    {
                        y: 0,
                        autoAlpha: 1,
                        duration: 1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: ".features-heading",
                            start: "top 85%",
                            once: true,
                        },
                    }
                );

                const rows = gsap.utils.toArray<HTMLElement>(
                    "#features .feature-row"
                );

                rows.forEach((row) => {
                    gsap.fromTo(
                        row.children,
                        {
                            y: 28,
                            autoAlpha: 0,
                        },
                        {
                            y: 0,
                            autoAlpha: 1,
                            duration: 0.75,
                            stagger: 0.09,
                            ease: "power3.out",
                            scrollTrigger: {
                                trigger: row,
                                start: "top 85%",
                                once: true,
                            },
                        }
                    );
                });
            }
        );

        return () => mm.revert();
    }, []);

    return null;
}