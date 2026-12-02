"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLenis } from "lenis/react";
import { portfolio } from "@/config/portfolio";
import RichText from "@/components/ui/RichText";
import { useReveal } from "@/hooks/useReveal";
import { motionEnabled } from "@/lib/utils";

const { contact, footer, site } = portfolio;

/** Element gently follows the cursor while hovered (mouse only). */
function useMagnetic<T extends HTMLElement>(strength = 0.3) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !motionEnabled() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * strength);
      y((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const reset = () => {
      x(0);
      y(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
    };
  }, [strength]);
  return ref;
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const magnetRef = useMagnetic<HTMLAnchorElement>(0.25);
  const lenis = useLenis();
  const [copied, setCopied] = useState(false);
  useReveal(sectionRef);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const toTop = () => (lenis ? lenis.scrollTo(0, { duration: 2 }) : window.scrollTo({ top: 0, behavior: "smooth" }));

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-bg pt-28 md:pt-40"
    >
      <div aria-hidden className="glow absolute -bottom-[30%] left-1/2 h-[90vmax] w-[90vmax] -translate-x-1/2 opacity-60" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6">
        <p data-reveal className="mb-6 font-mono text-xs tracking-[0.4em] text-accent uppercase">
          {contact.eyebrow}
        </p>

        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-10">
          <div>
            <h2 data-reveal className="text-[clamp(3rem,10vw,8rem)] leading-[0.9] font-black tracking-tighter text-white uppercase">
              <RichText text={contact.heading} />
            </h2>
            <p data-reveal className="mt-8 max-w-md text-lg font-light text-zinc-400 md:text-xl">
              {contact.blurb}
            </p>

            <div data-reveal className="mt-10 flex flex-wrap items-center gap-4">
              <a
                ref={magnetRef}
                href={`mailto:${contact.email}`}
                className="group inline-flex items-center gap-3 rounded-full bg-accent py-4 pr-5 pl-7 text-base font-semibold text-black transition-colors duration-300 hover:bg-accent-2 md:text-lg"
              >
                {contact.email}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/10 transition-transform duration-500 ease-out-expo group-hover:rotate-45">
                  ↗
                </span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="rounded-full border border-white/15 px-5 py-4 font-mono text-xs tracking-[0.15em] text-zinc-300 uppercase transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                <span aria-live="polite">{copied ? "Copied ✓" : "Copy email"}</span>
              </button>
            </div>
          </div>

          <ul className="flex flex-col md:items-end">
            {contact.socials.map((s) => (
              <li key={s.label} data-reveal className="w-full border-b border-white/[0.06] first:border-t md:max-w-sm">
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-6 py-5 transition-colors duration-300"
                >
                  <span className="font-mono text-xs tracking-[0.25em] text-zinc-500 uppercase transition-colors duration-300 group-hover:text-accent">
                    {s.label}
                  </span>
                  <span className="flex items-center gap-3 text-lg text-zinc-300 transition-colors duration-300 group-hover:text-white">
                    {s.handle}
                    <span className="inline-block transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="relative z-10 mx-auto mt-24 flex w-full max-w-6xl flex-col items-start justify-between gap-4 border-t border-white/5 px-6 py-8 font-mono text-[11px] tracking-[0.2em] text-zinc-600 uppercase md:flex-row md:items-center">
        <span>
          © {new Date().getFullYear()} {site.name} · {footer.note}
        </span>
        <button type="button" onClick={toTop} className="group flex items-center gap-2 transition-colors duration-300 hover:text-white">
          Back to top
          <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5">↑</span>
        </button>
      </footer>
    </section>
  );
}
