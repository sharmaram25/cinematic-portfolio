"use client";

import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionEnabled } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/** Keeps ScrollTrigger in sync with every Lenis scroll frame. */
function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update);
  return null;
}

/**
 * Momentum scrolling via Lenis, driven by GSAP's ticker so ScrollTrigger and
 * Lenis update in the same frame (no jitter on pinned sections).
 * Touch devices keep native scrolling; reduced motion (if respected in config) gets no smoothing.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);
  const [enabled, setEnabled] = useState(true);

  // Parent effects run after all child sections have created their triggers:
  // sort them by page position and recalculate once layout (and fonts) settle.
  useEffect(() => {
    const refresh = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    const id = requestAnimationFrame(refresh);
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    // Re-measure whenever the page height changes (images, fonts, content),
    // so no trigger is ever left with stale positions.
    let timer: ReturnType<typeof setTimeout>;
    let lastHeight = document.body.scrollHeight;
    const ro = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - lastHeight) < 2) return;
      lastHeight = h;
      clearTimeout(timer);
      timer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    ro.observe(document.body);

    return () => {
      cancelAnimationFrame(id);
      clearTimeout(timer);
      ro.disconnect();
      window.removeEventListener("load", refresh);
    };
  }, []);

  useEffect(() => {
    if (!motionEnabled()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client-only check
      setEnabled(false);
      return;
    }

    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, []);

  if (!enabled) return <>{children}</>;

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ autoRaf: false, lerp: 0.1, smoothWheel: true, anchors: true }}
    >
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
