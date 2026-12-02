"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio } from "@/config/portfolio";
import { tokenize, tokenClass } from "@/components/ui/RichText";
import { useReveal } from "@/hooks/useReveal";

gsap.registerPlugin(ScrollTrigger);

const { about } = portfolio;

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  useReveal(sectionRef);

  // Words light up one by one as the paragraph scrolls through the viewport.
  useEffect(() => {
    const text = textRef.current;
    if (!text || !document.documentElement.classList.contains("js-motion")) return;

    const ctx = gsap.context(() => {
      gsap.to("[data-word]", {
        opacity: 1,
        ease: "none",
        stagger: 0.1,
        scrollTrigger: { trigger: text, start: "top 80%", end: "bottom 45%", scrub: 0.5 },
      });
    }, text);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-bg px-6 py-28 md:py-40"
    >
      <div aria-hidden className="glow absolute top-1/4 -left-[20%] h-[70vmax] w-[70vmax] opacity-50" />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <p data-reveal className="mb-10 border-l border-accent/40 pl-3 font-mono text-xs tracking-[0.4em] text-accent uppercase md:mb-16 md:text-sm">
          {about.eyebrow}
        </p>

        <div
          ref={textRef}
          className="space-y-5 text-[clamp(1.75rem,5.5vw,4.25rem)] leading-[1.15] font-light tracking-tight text-white md:space-y-8"
        >
          {about.lines.map((line, i) => (
            <p key={i}>
              {tokenize(line).map((t, j) =>
                t.text.split(/(\s+)/).map((word, k) =>
                  word.trim() === "" ? (
                    word
                  ) : (
                    <span key={`${j}-${k}`} data-word className={`inline-block ${tokenClass[t.style]}`}>
                      {word}
                    </span>
                  ),
                ),
              )}
            </p>
          ))}
        </div>

        {about.signature && (
          <p data-reveal className="mt-14 font-mono text-sm tracking-[0.3em] text-zinc-500 uppercase md:mt-20 md:text-base">
            {about.signature}
          </p>
        )}
      </div>
    </section>
  );
}
