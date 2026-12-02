"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio } from "@/config/portfolio";
import type { Project } from "@/config/types";
import { asset, motionEnabled } from "@/lib/utils";
import { useReveal } from "@/hooks/useReveal";
import ProjectVisual from "./ProjectVisual";

gsap.registerPlugin(ScrollTrigger);

const { projects } = portfolio;
const pad = (n: number) => String(n).padStart(2, "0");

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.8-.26.8-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.6-2.66-.31-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.7.8.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

function ProjectLinks({ project }: { project: Project }) {
  const { live, source } = project.links ?? {};
  if (!live && !source) return null;
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {live && (
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className="group/btn inline-flex items-center gap-2 bg-accent px-5 py-3 font-mono text-xs font-semibold tracking-[0.15em] text-black uppercase transition-[background-color,transform] duration-300 hover:bg-accent-2 active:scale-[0.97]"
        >
          Live site
          <span className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">↗</span>
        </a>
      )}
      {source && (
        <a
          href={source}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-white/15 px-5 py-3 font-mono text-xs tracking-[0.15em] text-white uppercase transition-[border-color,color,transform] duration-300 hover:border-accent hover:text-accent active:scale-[0.97]"
        >
          <GitHubIcon />
          Source
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const href = project.links?.live || project.links?.source || null;
  const visual = (
    <div data-visual className="group relative aspect-[16/10] w-full overflow-hidden border border-white/[0.06] transition-colors duration-500 hover:border-accent/40">
      {project.image ? (
        <Image
          src={asset(project.image)}
          alt={`${project.title} screenshot`}
          fill
          sizes="(max-width: 768px) 100vw, 55vw"
          className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-105"
        />
      ) : (
        <ProjectVisual type={project.visual} />
      )}
      <span className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.3em] text-white/60 uppercase">
        {project.category}
      </span>
    </div>
  );

  return (
    <article data-reveal className="relative flex w-full flex-col justify-center md:h-full md:w-[min(72vw,1100px)] md:shrink-0 md:px-[4vw]">
      <span aria-hidden className="pointer-events-none absolute -top-6 right-0 font-black text-[clamp(4rem,10vw,9rem)] leading-none tracking-tighter text-white/[0.04] select-none md:top-[12%] md:right-[4vw]">
        {pad(index + 1)}
      </span>

      <div className="relative z-10 grid gap-6 md:gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-center">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" data-cursor="View" aria-label={`Open ${project.title}`}>
            {visual}
          </a>
        ) : (
          visual
        )}

        <div>
          <p className="mb-3 font-mono text-xs tracking-[0.3em] text-accent-2 uppercase">
            {project.category} — {project.year}
          </p>
          <h3 className="mb-4 text-[clamp(2rem,4.5vw,4rem)] leading-[0.95] font-black tracking-tighter uppercase">
            {project.title}
          </h3>
          <p className="max-w-md text-base leading-relaxed font-light text-zinc-400 md:text-lg">{project.description}</p>

          {project.tags && project.tags.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-zinc-400">
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  useReveal(sectionRef);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    // Desktop: pin the section and scroll the track horizontally.
    mm.add("(min-width: 768px)", () => {
      // Everything derives from the real track width, so the pin length
      // scales with the number of projects (1 or 100).
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const cards = gsap.utils.toArray<HTMLElement>("article", track);
      let current = 0;

      // Counter shows the card nearest the centre of the screen.
      const updateCounter = () => {
        if (!counterRef.current || cards.length === 0) return;
        const mid = window.innerWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        cards.forEach((card, i) => {
          const r = card.getBoundingClientRect();
          const dist = Math.abs(r.left + r.width / 2 - mid);
          if (dist < bestDist) {
            bestDist = dist;
            best = i;
          }
        });
        if (best !== current) {
          current = best;
          counterRef.current.textContent = pad(best + 1);
        }
      };

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
        onUpdate: updateCounter,
      });

      // Subtle parallax on each visual as it travels across the screen.
      if (motionEnabled()) {
        gsap.utils.toArray<HTMLElement>("[data-visual]", track).forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: 8, scale: 0.94 },
            {
              xPercent: -4,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                containerAnimation: tween,
                start: "left right",
                end: "center center",
                scrub: true,
              },
            },
          );
        });
      }
    });

    return () => mm.revert();
  }, []);

  if (projects.items.length === 0) return null;

  return (
    <section id="work" ref={sectionRef} className="relative overflow-hidden bg-bg py-24 md:h-[100svh] md:py-0">
      <div
        ref={trackRef}
        className="flex flex-col gap-24 px-6 md:h-full md:w-max md:flex-row md:items-center md:gap-0 md:px-0"
      >
        {/* Intro panel */}
        <div className="flex flex-col justify-center md:h-full md:w-[38vw] md:shrink-0 md:pl-12 lg:pl-[6vw]">
          <p data-reveal className="mb-3 font-mono text-xs tracking-[0.4em] text-accent uppercase">
            {projects.eyebrow}
          </p>
          <h2 data-reveal className="text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.9] font-black tracking-tighter uppercase">
            {projects.heading}
          </h2>
          <p data-reveal className="mt-6 hidden items-center gap-3 font-mono text-xs tracking-[0.3em] text-zinc-500 uppercase md:flex">
            Scroll to explore <span className="inline-block h-px w-10 bg-zinc-600" />
          </p>
        </div>

        {projects.items.map((project, i) => (
          <ProjectCard key={`${project.title}-${i}`} project={project} index={i} />
        ))}

        {/* End spacer */}
        <div aria-hidden className="hidden h-full w-[20vw] shrink-0 items-center justify-center md:flex">
          <span className="-rotate-90 text-3xl font-light whitespace-nowrap text-white/15">Next → Experience</span>
        </div>
      </div>

      {/* Desktop counter */}
      <div aria-hidden className="pointer-events-none absolute bottom-10 left-12 hidden font-mono text-xs tracking-[0.3em] text-zinc-500 md:block lg:left-[6vw]">
        <span ref={counterRef} className="text-white">01</span> / {pad(projects.items.length)}
      </div>
    </section>
  );
}
