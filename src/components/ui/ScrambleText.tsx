"use client";

import { useEffect, useRef } from "react";
import { motionEnabled } from "@/lib/utils";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+=<>/\\[]{}0123456789";

interface Props {
  text: string;
  className?: string;
  /** ms before the first letter starts landing. */
  delay?: number;
  /** ms between each letter landing. */
  stagger?: number;
  /** ms every letter spends cycling before it can land. */
  cycle?: number;
}

/**
 * Letters cycle through random glyphs, then land on the real character one
 * after another.
 *
 * - Each glyph sits in a cell sized to its final letter (invisible "ghost"
 *   underneath), so the word never jitters horizontally while scrambling.
 * - Updates write straight to the DOM in a rAF loop: zero React re-renders.
 * - Glyphs show from the first painted frame (no flash of the real text).
 */
export default function ScrambleText({ text, className, delay = 0, stagger = 90, cycle = 500 }: Props) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const cellsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const chars = Array.from(text);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const cells = cellsRef.current;
    const rand = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

    if (!motionEnabled()) {
      root.style.visibility = "visible";
      return;
    }

    // Per-letter rhythm: each letter swaps glyphs at its own slightly different
    // interval, which reads as organic rather than mechanical.
    const swapEvery = chars.map(() => 45 + Math.random() * 35);
    const lastSwap = chars.map(() => 0);
    const landAt = chars.map((_, i) => delay + cycle + i * stagger);
    const landed = chars.map(() => false);

    cells.forEach((c, i) => c && chars[i] !== " " && (c.textContent = rand()));
    root.style.visibility = "visible";

    let raf = 0;
    let start = 0;
    const frame = (now: number) => {
      if (!start) start = now;
      const t = now - start;
      let done = true;

      for (let i = 0; i < chars.length; i++) {
        const cell = cells[i];
        if (!cell || landed[i] || chars[i] === " ") continue;
        if (t >= landAt[i]) {
          cell.textContent = chars[i];
          landed[i] = true;
          continue;
        }
        done = false;
        if (now - lastSwap[i] > swapEvery[i]) {
          lastSwap[i] = now;
          cell.textContent = rand();
        }
      }

      if (!done) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      cells.forEach((c, i) => c && (c.textContent = chars[i]));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- chars derives from text
  }, [text, delay, stagger, cycle]);

  return (
    <span ref={rootRef} data-scramble aria-hidden className={className}>
      {chars.map((ch, i) => (
        <span key={i} className="inline-grid">
          <span className="invisible col-start-1 row-start-1">{ch === " " ? " " : ch}</span>
          <span
            ref={(el) => {
              cellsRef.current[i] = el;
            }}
            className="col-start-1 row-start-1 text-center"
          >
            {ch === " " ? " " : ch}
          </span>
        </span>
      ))}
    </span>
  );
}
