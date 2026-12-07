import React, { useEffect, useRef, useState } from "react";
import {
  motion as Motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

/**
 * Computes `top` for `position: sticky` so sections taller than 100vh
 * scroll completely before pinning at their bottom edge, allowing the next
 * section to slide up and overlap them cleanly.
 */
function useStickyStackTop(sectionRef, disabled = false) {
  const [stickyTop, setStickyTop] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || disabled) {
      setStickyTop(0);
      return;
    }

    const updateTop = () => {
      const vh = window.innerHeight;
      const height = el.offsetHeight;
      setStickyTop(Math.min(0, vh - height));
    };

    updateTop();

    const ro = new ResizeObserver(updateTop);
    ro.observe(el);
    window.addEventListener("resize", updateTop, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateTop);
    };
  }, [sectionRef, disabled]);

  return stickyTop;
}

/**
 * Shopify-style stacked section wrapper.
 * - Keeps the section sticky at `top: Math.min(0, 100vh - height)`.
 * - Uses a non-sticky sentinel after the section to drive subtle depth
 *   (scale-down + dim) as the next section slides up over it.
 */
export function StickyStackSection({
  id,
  zIndex,
  className = "",
  children,
  roundedTop = true,
  isLast = false,
}) {
  const sectionRef = useRef(null);
  const sentinelRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const stickyTop = useStickyStackTop(sectionRef, Boolean(prefersReduced));

  const { scrollYProgress } = useScroll({
    target: sentinelRef,
    offset: ["start end", "start start"],
  });

  const depthScale = useTransform(scrollYProgress, [0, 1], [1, 0.955]);
  const depthOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.45]);
  const depthY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const depthStyle =
    prefersReduced || isLast
      ? undefined
      : {
          scale: depthScale,
          opacity: depthOpacity,
          y: depthY,
          transformOrigin: "center bottom",
          willChange: "transform, opacity",
        };

  return (
    <>
      <span
        data-nav-anchor={id}
        aria-hidden="true"
        className="block h-0 w-0 pointer-events-none"
      />
      <section
        id={id}
        ref={sectionRef}
        style={{
          zIndex,
          top: prefersReduced ? undefined : `${stickyTop}px`,
        }}
        className={`${
          prefersReduced ? "relative" : "sticky"
        } ${
          roundedTop
            ? "rounded-t-[28px] md:rounded-t-[40px] border-t border-rose-500/20 shadow-[0_-24px_80px_rgba(0,0,0,0.85)]"
            : ""
        } ${className}`}
      >
        <Motion.div style={depthStyle}>{children}</Motion.div>
      </section>
      {!isLast && (
        <div
          ref={sentinelRef}
          aria-hidden="true"
          className="h-0 w-full pointer-events-none"
        />
      )}
    </>
  );
}
