"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motionEnabled } from "@/lib/utils";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, label, [data-cursor]";

/**
 * Precision cursor: an instant diamond + a trailing ring that stretches with
 * velocity and expands over interactive elements. Add `data-cursor="View"` to
 * any element to show a label inside the ring.
 *
 * Only mounts on devices with a fine pointer (mouse/trackpad) and when the user
 * hasn't asked for reduced motion; everyone else keeps the native cursor.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const ringInnerRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const apply = () => setEnabled(mq.matches && motionEnabled());
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const ringInner = ringInnerRef.current;
    const label = labelRef.current;
    if (!enabled || !dot || !ring || !ringInner || !label) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { ...mouse };
    let visible = false;
    let hovering: Element | null = null;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, x: mouse.x, y: mouse.y, opacity: 0 });

    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out" });
    const setRingX = gsap.quickSetter(ring, "x", "px");
    const setRingY = gsap.quickSetter(ring, "y", "px");
    const setRot = gsap.quickSetter(ring, "rotation", "deg");
    const setSX = gsap.quickSetter(ring, "scaleX");
    const setSY = gsap.quickSetter(ring, "scaleY");

    const show = (v: boolean) => {
      if (v === visible) return;
      visible = v;
      gsap.to([dot, ring], { opacity: v ? 1 : 0, duration: 0.3, overwrite: "auto" });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      dotX(mouse.x);
      dotY(mouse.y);
      show(true);
    };

    // Frame-rate independent follow with velocity stretch.
    const tick = (_t: number, deltaMs: number) => {
      const k = 1 - Math.pow(1 - 0.2, deltaMs / (1000 / 60));
      const dx = mouse.x - pos.x;
      const dy = mouse.y - pos.y;
      pos.x += dx * k;
      pos.y += dy * k;
      setRingX(pos.x);
      setRingY(pos.y);

      const v = Math.min(Math.hypot(dx, dy) * 0.004, 0.35);
      if (hovering || v < 0.01) {
        setRot(0);
        setSX(1);
        setSY(1);
      } else {
        setRot((Math.atan2(dy, dx) * 180) / Math.PI);
        setSX(1 + v);
        setSY(1 - v * 0.5);
      }
    };
    gsap.ticker.add(tick);

    const ringScale = () => (hovering ? (label.textContent ? 2.2 : 1.6) : 1);

    const setHover = (el: Element | null) => {
      if (el === hovering) return;
      hovering = el;
      const text = el?.getAttribute("data-cursor") || "";
      label.textContent = text;
      ringInner.dataset.hover = el ? "true" : "false";
      gsap.to(ringInner, { scale: ringScale(), duration: 0.35, ease: "power3.out", overwrite: "auto" });
      gsap.to(label, { opacity: text ? 1 : 0, duration: 0.2, overwrite: "auto" });
      gsap.to(dot, { scale: el ? 0 : 1, duration: 0.25, overwrite: "auto" });
    };

    const onOver = (e: PointerEvent) => setHover((e.target as Element).closest?.(INTERACTIVE) ?? null);
    const onDown = () => gsap.to(ringInner, { scale: ringScale() * 0.8, duration: 0.12, overwrite: "auto" });
    const onUp = () =>
      gsap.to(ringInner, { scale: ringScale(), duration: 0.3, ease: "back.out(2)", overwrite: "auto" });
    const onLeave = () => show(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      root.classList.remove("has-custom-cursor");
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Diamond */}
      <div ref={dotRef} className="fixed top-0 left-0 will-change-transform">
        <div className="h-2.5 w-2.5 rotate-45 bg-accent" />
      </div>

      {/* Ring */}
      <div ref={ringRef} className="fixed top-0 left-0 will-change-transform">
        <div
          ref={ringInnerRef}
          data-hover="false"
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition-colors duration-300 data-[hover=true]:border-accent data-[hover=true]:bg-accent/10"
        >
          <span className="absolute top-0 left-1/2 h-1 w-px -translate-x-1/2 -translate-y-1/2 bg-accent" />
          <span className="absolute bottom-0 left-1/2 h-1 w-px -translate-x-1/2 translate-y-1/2 bg-accent" />
          <span className="absolute top-1/2 left-0 h-px w-1 -translate-x-1/2 -translate-y-1/2 bg-accent" />
          <span className="absolute top-1/2 right-0 h-px w-1 translate-x-1/2 -translate-y-1/2 bg-accent" />
          <span
            ref={labelRef}
            className="text-[5px] font-mono font-semibold tracking-widest text-accent uppercase opacity-0"
          />
        </div>
      </div>
    </div>
  );
}
