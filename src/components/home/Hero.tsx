"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import ScrambleText from "@/components/ui/ScrambleText";
import { portfolio } from "@/config/portfolio";
import { asset, motionEnabled } from "@/lib/utils";

const { hero } = portfolio;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  // The name scales to its longest line so any name fits the composition
  // (capped at the original design sizes).
  const chars = Math.max(hero.firstName.length, hero.lastName.length, 3);
  const nameStyle = { "--chars": chars } as CSSProperties;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (!motionEnabled()) return;
    const mm = gsap.matchMedia();

    mm.add("all", () => {
      // Portrait eases in while the name decrypts.
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1.8, ease: "expo.out", delay: 0.1 },
        );
      }
      gsap.fromTo(
        "[data-hero-fade]",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 1.4, ease: "expo.out", stagger: 0.1, delay: 0.6 },
      );
    }, section);

    // Mouse parallax: background glows drift, portrait tilts subtly.
    // quickTo reuses one tween per property instead of creating a new tween
    // on every mousemove event.
    mm.add("(hover: hover) and (pointer: fine)", () => {
      const glows = gsap.utils.toArray<HTMLElement>("[data-parallax]", section).map((el) => ({
        x: gsap.quickTo(el, "x", { duration: 1.5, ease: "power2.out" }),
        y: gsap.quickTo(el, "y", { duration: 1.5, ease: "power2.out" }),
      }));
      const tilt = imageRef.current?.firstElementChild as HTMLElement | null;
      const tiltR = tilt ? gsap.quickTo(tilt, "rotationY", { duration: 2, ease: "power3.out" }) : null;
      const tiltX = tilt ? gsap.quickTo(tilt, "x", { duration: 2, ease: "power3.out" }) : null;

      const onMove = (e: PointerEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        glows.forEach((g) => {
          g.x(x * 40);
          g.y(y * 40);
        });
        tiltR?.(x * 3);
        tiltX?.(-x * 15);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      return () => window.removeEventListener("pointermove", onMove);
    }, section);

    return () => mm.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-zinc-950"
    >
      {/* Background ambience */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div data-parallax className="glow absolute -top-[30%] left-[15%] h-[900px] w-[900px] opacity-70" />
        <div
          data-parallax
          className="glow absolute top-[35%] -right-[15%] h-[800px] w-[800px] opacity-40"
          style={{ "--glow-color": "#3b82f6" } as CSSProperties}
        />
      </div>

      {/* Grid floor */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 h-[50vh] w-full opacity-20"
        style={{
          background:
            "linear-gradient(to bottom, transparent, black), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 40px 100%",
          transform: "perspective(500px) rotateX(60deg) translateY(100px)",
        }}
      />

      {/* Two zones: typography (7 cols) and portrait (5 cols) */}
      <div className="relative z-10 mx-auto grid h-[100svh] w-full max-w-[1600px] grid-cols-1 gap-0 px-6 pt-20 md:grid-cols-12 md:gap-8 md:px-12 md:pt-0">
        {/* Typography */}
        <div className="relative order-2 flex h-full flex-col items-start justify-center md:order-1 md:col-span-7">
          <h1
            aria-label={`${hero.firstName} ${hero.lastName}`}
            style={nameStyle}
            className="relative z-20 flex flex-col leading-[0.85] font-black tracking-tighter whitespace-nowrap [font-size:min(15vw,calc(88vw/(var(--chars)*0.85)))] md:[font-size:min(9rem,calc(min(100vw,1600px)*0.64/(var(--chars)*0.85)))] lg:[font-size:min(11rem,calc(min(100vw,1600px)*0.64/(var(--chars)*0.85)))] xl:[font-size:min(13rem,calc(min(100vw,1600px)*0.64/(var(--chars)*0.85)))]"
          >
            {/* First name: accent gradient. w-fit + right padding matter here:
                background-clip:text only paints inside the box, so the box must
                cover the full word (incl. the last glyph's overhang). */}
            <ScrambleText
              text={hero.firstName.toUpperCase()}
              delay={150}
              className="w-fit bg-gradient-to-b from-accent via-accent-2/90 to-accent-2/40 bg-clip-text pr-[0.08em] pb-[0.04em] text-transparent"
            />
            {/* Last name: muted */}
            <ScrambleText
              text={hero.lastName.toUpperCase()}
              delay={150 + hero.firstName.length * 90}
              className="w-fit pr-[0.06em] pb-4 text-zinc-700/80 md:pb-10 md:text-zinc-700"
            />
          </h1>

          <div data-hero-fade className="mt-8 border-l-2 border-accent/30 pl-2 md:mt-12 md:pl-4">
            {hero.roles.map((role, i) => (
              <p
                key={role}
                className={
                  i === 0
                    ? "mb-2 font-mono text-sm tracking-[0.3em] text-zinc-300 uppercase md:text-xl"
                    : "font-mono text-xs tracking-[0.3em] text-zinc-500 uppercase md:text-lg"
                }
              >
                {role}
              </p>
            ))}
          </div>
        </div>

        {/* Portrait */}
        {hero.image && (
          <div className="pointer-events-none relative order-1 flex h-[50svh] items-end justify-center md:order-2 md:col-span-5 md:h-full md:justify-end">
            <div
              ref={imageRef}
              data-hero-image
              className="relative flex h-full w-full items-end justify-center [perspective:1000px] md:h-[90%] md:justify-end"
            >
              {/* Mask fade (not an overlay), so the photo melts into any background without a seam */}
              <div className="relative aspect-[3/4] h-full w-full max-w-[600px] [mask-image:linear-gradient(to_top,transparent_0%,black_35%)] [-webkit-mask-image:linear-gradient(to_top,transparent_0%,black_35%)]">
                <Image
                  src={asset(hero.image)}
                  alt={hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-contain object-bottom"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Decorative status */}
      {hero.tag && (
        <div data-hero-fade className="absolute bottom-10 left-10 z-20 hidden md:left-20 md:block">
          <div className="flex items-center gap-2 opacity-50">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            <span className="font-mono text-[10px] text-zinc-600">{hero.tag}</span>
          </div>
        </div>
      )}
    </section>
  );
}
