"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio } from "@/config/portfolio";
import { motionEnabled } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const { experience } = portfolio;

/**
 * Builds the curve from the original path ("M 720 0 C 720 300, 200 600, 720 1000
 * S 720 1700, 720 2000"): leave the centre vertically, sweep out, return.
 *
 * Each sweep keeps the original proportions (1000 tall : 520 sideways) and the
 * original size (~1000px), and sweeps are repeated to fill the section. So a few
 * entries give the original S-curve; more entries simply continue the pattern.
 */
function buildCurve(width: number, height: number) {
  const segments = Math.max(2, Math.round(height / 1000));
  const h = height / segments;
  const cx = width / 2;
  const amp = Math.min(h * 0.44, width * 0.36);
  let d = `M ${cx} 0`;
  for (let k = 0; k < segments; k++) {
    const y0 = k * h;
    const y1 = y0 + h;
    d +=
      k % 2 === 0
        ? ` C ${cx} ${y0 + h * 0.3}, ${cx - amp} ${y0 + h * 0.6}, ${cx} ${y1}` // sweep left
        : ` C ${cx + amp} ${y0 + h * 0.4}, ${cx} ${y0 + h * 0.7}, ${cx} ${y1}`; // mirrored sweep right
  }
  return d;
}

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const curveBoxRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const linePathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const line = linePathRef.current;
    const svg = svgRef.current;
    const box = curveBoxRef.current;
    if (!line || !svg || !box) return;

    const motion = motionEnabled();
    const items = gsap.utils.toArray<HTMLElement>(".experience-item", containerRef.current);
    const draw = { p: motion ? 0 : 1 };
    let length = 0;

    const render = () => {
      line.style.strokeDashoffset = `${length * (1 - draw.p)}`;
    };

    // Put each dot exactly on the curve, level with its beam.
    const placeDots = () => {
      const ctm = line.getScreenCTM();
      if (!ctm || length === 0) return;
      const samples: { x: number; y: number }[] = [];
      const steps = Math.max(200, items.length * 80);
      for (let s = 0; s <= steps; s++) {
        const p = line.getPointAtLength((length * s) / steps);
        const sp = new DOMPoint(p.x, p.y).matrixTransform(ctm);
        samples.push({ x: sp.x, y: sp.y });
      }
      items.forEach((el) => {
        const dot = el.querySelector<HTMLElement>(".dot");
        if (!dot) return;
        const r = el.getBoundingClientRect();
        const targetY = r.top + 32; // level with the beam (top-8)
        const best = samples.reduce((a, b) => (Math.abs(b.y - targetY) < Math.abs(a.y - targetY) ? b : a));
        dot.style.left = `${best.x - r.left}px`;
      });
    };

    // (Re)build the curve for the current size and number of entries.
    const build = () => {
      if (box.offsetWidth === 0) return; // hidden on mobile (straight line there)
      const w = box.offsetWidth;
      const h = box.offsetHeight;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      line.setAttribute("d", buildCurve(w, h));
      length = line.getTotalLength();
      line.style.strokeDasharray = `${length}`;
      render();
      placeDots();
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(box);
    ScrollTrigger.addEventListener("refresh", placeDots);

    const ctx = gsap.context(() => {
      // 1. The God Thread: the curve draws itself as you scroll.
      if (motion) {
        gsap.to(draw, {
          p: 1,
          ease: "none",
          onUpdate: render,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: 1,
          },
        });
      }

      // 2. Dot → beam → text, per experience, as it scrolls into view.
      items.forEach((el, i) => {
        const content = el.querySelector(".content");
        const beam = el.querySelector(".beam");
        const dot = el.querySelector(".dot");

        // Centre the dot through GSAP so its scale tween doesn't overwrite it.
        if (dot) gsap.set(dot, { xPercent: -50, yPercent: -50 });
        if (!motion) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 70%",
            toggleActions: "play reverse play reverse",
          },
        });

        tl.fromTo(dot, { scale: 0 }, { scale: 1, duration: 0.3, ease: "back.out(1.7)" })
          .fromTo(beam, { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power2.out" }, "-=0.2")
          .fromTo(content, { opacity: 0, x: i % 2 === 0 ? -20 : 20 }, { opacity: 1, x: 0, duration: 0.5 }, "-=0.3");
      });
    }, containerRef);

    return () => {
      ro.disconnect();
      ScrollTrigger.removeEventListener("refresh", placeDots);
      ctx.revert();
    };
  }, []);

  if (experience.items.length === 0) return null;

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-zinc-950 py-32 text-white"
    >
      <div className="absolute top-10 left-6 z-20 md:left-20">
        <h2 className="text-sm font-bold tracking-[0.5em] text-accent uppercase">{experience.eyebrow}</h2>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-0">
        {/* Curve: full width for dramatic sweeps (desktop) */}
        <div
          ref={curveBoxRef}
          className="pointer-events-none absolute top-0 left-0 z-0 hidden h-full w-full overflow-visible md:block"
        >
          <svg ref={svgRef} className="h-full w-full overflow-visible" preserveAspectRatio="none">
            <defs>
              <linearGradient id="line-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: "var(--color-accent)", stopOpacity: 0 }} />
                <stop offset="15%" style={{ stopColor: "var(--color-accent)", stopOpacity: 1 }} />
                <stop offset="85%" style={{ stopColor: "var(--color-accent)", stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: "var(--color-accent)", stopOpacity: 0 }} />
              </linearGradient>
            </defs>

            {/* Generated in JS from the original motif: one sweep per entry. */}
            <path
              ref={linePathRef}
              fill="none"
              stroke="url(#line-gradient)"
              strokeWidth="4"
              className="drop-shadow-[0_0_20px_color-mix(in_oklab,var(--color-accent)_60%,transparent)]"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>

        {/* Straight line for mobile */}
        <div className="absolute top-0 bottom-0 left-6 w-[2px] bg-white/10 md:hidden" />

        <div className="relative z-10 space-y-32 pt-20">
          {experience.items.map((exp, i) => (
            <div
              key={`${exp.role}-${i}`}
              className={`experience-item relative flex flex-col items-center md:flex-row ${
                i % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* The dot on the line (desktop). Its x is set from the curve in JS. */}
              <div className="dot absolute top-8 left-1/2 z-10 hidden h-4 w-4 rounded-full border-2 border-accent bg-black md:block" />

              {/* Anchor half (desktop) keeps the alternating layout */}
              <div className="hidden w-1/2 md:block" />

              {/* Content side */}
              <div
                className={`relative w-full md:w-1/2 ${
                  i % 2 === 0 ? "pl-12 md:pr-24 md:pl-0 md:text-right" : "pl-12 text-left md:pl-24 md:text-left"
                }`}
              >
                {/* Connection beam (desktop) */}
                <div
                  className={`beam absolute top-8 hidden h-[1px] w-20 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50 md:block ${
                    i % 2 === 0 ? "right-0 origin-right" : "left-0 origin-left"
                  }`}
                />

                <div className="content">
                  <span className="mb-3 block font-mono text-xs tracking-widest text-accent-2 uppercase">
                    {exp.period}
                  </span>

                  <h3 className="mb-2 text-5xl leading-tight font-black text-white uppercase transition-colors duration-300 hover:text-accent md:text-6xl">
                    {exp.role}
                  </h3>

                  <h4 className="mb-6 text-lg font-light tracking-wide text-zinc-400 md:text-xl">{exp.company}</h4>

                  <p className="mr-auto ml-auto max-w-md leading-relaxed text-zinc-300 opacity-80 md:mr-0 md:ml-0">
                    {exp.description}
                  </p>

                  {exp.skills && exp.skills.length > 0 && (
                    <div
                      className={`mt-6 flex flex-wrap gap-x-6 gap-y-2 ${
                        i % 2 === 0 ? "md:justify-end" : "md:justify-start"
                      }`}
                    >
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="cursor-default text-xs font-bold tracking-wider text-zinc-500 uppercase transition-colors hover:text-white"
                        >
                          / {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
