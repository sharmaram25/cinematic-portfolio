"use client";

import { useRef } from "react";
import { portfolio } from "@/config/portfolio";
import { useReveal } from "@/hooks/useReveal";

const { skills } = portfolio;
const allSkills = skills.categories.flatMap((c) => c.items);

export default function TechArsenal() {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/5 bg-bg py-24 md:py-36"
    >
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <header className="mb-14 md:mb-20">
          <p data-reveal className="mb-3 font-mono text-xs tracking-[0.4em] text-accent uppercase">
            {skills.eyebrow}
          </p>
          <h2 data-reveal className="text-[clamp(2.5rem,7vw,5.5rem)] leading-none font-black tracking-tighter uppercase">
            {skills.heading}
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {skills.categories.map((cat, i) => (
            <div
              key={cat.title}
              data-reveal
              className="group/card relative border border-white/[0.06] bg-white/[0.02] p-6 transition-colors duration-500 hover:border-accent/30"
            >
              {/* Corner accents */}
              <span className="absolute top-0 left-0 h-3 w-3 border-t border-l border-accent/0 transition-colors duration-500 group-hover/card:border-accent" />
              <span className="absolute right-0 bottom-0 h-3 w-3 border-r border-b border-accent/0 transition-colors duration-500 group-hover/card:border-accent" />

              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-medium text-zinc-200">{cat.title}</h3>
                <span className="font-mono text-[10px] tracking-widest text-zinc-600">0{i + 1}</span>
              </div>

              <ul className="space-y-1">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="group flex items-center gap-3 border-b border-white/[0.04] py-2.5 font-mono text-sm text-zinc-400 transition-colors duration-300 last:border-0 hover:text-white"
                  >
                    <span className="h-1 w-1 rotate-45 bg-zinc-700 transition-[background-color,transform] duration-300 group-hover:scale-150 group-hover:bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee: CSS-only, pauses on hover */}
      <div
        aria-hidden
        className="group relative mt-20 flex overflow-hidden border-y border-white/5 py-6 md:mt-28 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]"
      >
        <div className="flex shrink-0 animate-[marquee_40s_linear_infinite] items-center gap-10 pr-10 group-hover:[animation-play-state:paused]">
          {[...allSkills, ...allSkills].map((s, i) => (
            <span key={i} className="flex items-center gap-10 text-2xl font-black tracking-tighter whitespace-nowrap text-zinc-800 uppercase md:text-4xl">
              {s}
              <span className="h-2 w-2 rotate-45 bg-accent/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
