import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Subtle 3D floating geometric elements (obsidian-crimson glass cubes & orbital rings)
 * moving at different scroll speeds across the inner sections for true 3D depth.
 */
export default function Parallax3DField({ containerRef }) {
  const fieldRef = useRef(null);

  useEffect(() => {
    const container = containerRef?.current || fieldRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".p3d-item").forEach((el) => {
        const speedY = Number(el.getAttribute("data-y") || -120);
        const speedX = Number(el.getAttribute("data-x") || 0);
        const rotZ = Number(el.getAttribute("data-rz") || 35);
        const rotY = Number(el.getAttribute("data-ry") || 45);

        gsap.to(el, {
          y: speedY,
          x: speedX,
          rotationZ: rotZ,
          rotationY: rotY,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      });
    }, fieldRef);

    return () => ctx.revert();
  }, [containerRef]);

  return (
    <div
      ref={fieldRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden hidden md:block"
      style={{ perspective: "1200px" }}
    >
      {/* 3D Translucent Glass Cube — Top Right */}
      <div
        data-y="-260"
        data-x="-40"
        data-rz="65"
        data-ry="90"
        className="p3d-item absolute top-[22%] right-[6%] w-14 h-14 rounded-2xl border border-rose-400/25 bg-gradient-to-br from-rose-500/10 to-transparent backdrop-blur-[2px] shadow-[0_0_30px_rgba(244,63,94,0.12)] will-change-transform"
        style={{ transform: "rotateX(28deg) rotateY(-22deg)" }}
      />

      {/* 3D Tilted Orbital Ring — Mid Left */}
      <div
        data-y="-180"
        data-x="55"
        data-rz="-50"
        data-ry="40"
        className="p3d-item absolute top-[54%] left-[4%] w-24 h-24 rounded-full border border-rose-500/20 shadow-[0_0_35px_rgba(244,63,94,0.1)] will-change-transform"
        style={{ transform: "rotateX(62deg) rotateY(18deg)" }}
      />

      {/* 3D Small Glass Prism — Lower Right */}
      <div
        data-y="-340"
        data-x="30"
        data-rz="110"
        data-ry="-75"
        className="p3d-item absolute top-[76%] right-[11%] w-10 h-10 rounded-xl border border-pink-300/20 bg-rose-500/[0.06] will-change-transform"
        style={{ transform: "rotateX(-30deg) rotateY(35deg)" }}
      />
    </div>
  );
}
