"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { portfolio } from "@/config/portfolio";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const { nav, hero, contact } = portfolio;
const initials = `${hero.firstName[0] ?? ""}${hero.lastName[0] ?? ""}`.toUpperCase();

export default function Navbar() {
  const lenis = useLenis();
  const barRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  // Hide on scroll down / reveal on scroll up, and track the active section.
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    // Show/hide is driven by scroll direction alone (no measured ranges), so it
    // keeps working on every section, including after the pinned projects.
    const slide = gsap.quickTo(bar, "yPercent", { duration: 0.45, ease: "power3.out" });
    let lastY = window.scrollY;
    let hidden = false;
    let nearTop = false;
    let raf = 0;

    const setHidden = (h: boolean) => {
      if (h === hidden) return;
      hidden = h;
      slide(h ? -100 : 0);
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const delta = y - lastY;
        lastY = y;
        setScrolled(y > 40);
        if (y < 300) setHidden(false);
        else if (delta > 4 && !nearTop) setHidden(true);
        else if (delta < -4) setHidden(false);
      });
    };

    // Moving the mouse to the top edge also reveals the bar.
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      nearTop = e.clientY < 80;
      if (nearTop) setHidden(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });

    const ctx = gsap.context(() => {
      nav.forEach(({ href }, i) => {
        const el = href.startsWith("#") ? document.querySelector(href) : null;
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => self.isActive && setActive(href),
          // Scrolling back up into the hero clears the highlight.
          onLeaveBack: () => i === 0 && setActive(""),
        });
      });
    });

    return () => {
      ctx.revert();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  // Mobile menu open/close animation + scroll lock + Escape key.
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const links = menu.querySelectorAll("[data-menu-item]");
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      gsap.set(menu, { visibility: "visible" });
      gsap.to(menu, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.6, ease: "expo.out" });
      gsap.fromTo(
        links,
        { yPercent: 110 },
        { yPercent: 0, duration: 0.7, stagger: 0.05, ease: "expo.out", delay: 0.1 },
      );
    } else {
      lenis?.start();
      document.body.style.overflow = "";
      gsap.to(menu, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.45,
        ease: "expo.inOut",
        onComplete: () => {
          gsap.set(menu, { visibility: "hidden" });
        },
      });
    }

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setOpen(false);
    // Wait a tick so Lenis is restarted before scrolling.
    requestAnimationFrame(() => {
      if (lenis) lenis.scrollTo(href === "#top" ? 0 : href, { duration: 1.4 });
      else if (href === "#top") window.scrollTo({ top: 0 });
      else document.querySelector(href)?.scrollIntoView();
    });
  };

  return (
    <>
      <header
        ref={barRef}
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-[background-color,border-color] duration-500",
          scrolled && !open ? "border-b border-white/5 bg-bg/70 backdrop-blur-md" : "border-b border-transparent",
        )}
      >
        <nav className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-6 md:px-12" aria-label="Main">
          <a
            href="#top"
            onClick={(e) => go(e, "#top")}
            className="group relative z-[2] flex items-center gap-3 font-mono text-sm tracking-widest"
            aria-label="Back to top"
          >
            <span className="flex h-9 w-9 items-center justify-center border border-white/15 text-xs font-bold text-white transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
              {initials}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  aria-current={active === item.href ? "true" : undefined}
                  className={cn(
                    "relative px-4 py-2 font-mono text-xs tracking-[0.2em] uppercase transition-colors duration-300",
                    active === item.href ? "text-white" : "text-zinc-500 hover:text-white",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-4 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-500 ease-out-expo",
                      active === item.href ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              </li>
            ))}
          </ul>

          <a
            href={`mailto:${contact.email}`}
            className="hidden border border-white/15 px-5 py-2 font-mono text-xs tracking-[0.2em] text-white uppercase transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-black md:inline-block"
          >
            Say hello
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-[2] -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
          >
            <span className="relative block h-3 w-6">
              <span
                className={cn(
                  "absolute left-0 h-px w-full bg-white transition-transform duration-500 ease-out-expo",
                  open ? "top-1/2 rotate-45" : "top-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-px w-full bg-white transition-transform duration-500 ease-out-expo",
                  open ? "top-1/2 -rotate-45" : "top-full",
                )}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        className="invisible fixed inset-0 z-[99] flex flex-col justify-between bg-bg px-6 pt-28 pb-10 md:hidden"
        style={{ clipPath: "inset(0% 0% 100% 0%)" }}
        aria-hidden={!open}
      >
        <ul className="space-y-2">
          {nav.map((item, i) => (
            <li key={item.href} className="overflow-hidden">
              <a
                data-menu-item
                href={item.href}
                onClick={(e) => go(e, item.href)}
                tabIndex={open ? 0 : -1}
                className="flex items-baseline gap-4 py-1 text-5xl font-black tracking-tighter text-white uppercase active:text-accent"
              >
                <span className="font-mono text-xs font-normal tracking-widest text-accent">0{i + 1}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="overflow-hidden">
          <a
            data-menu-item
            href={`mailto:${contact.email}`}
            tabIndex={open ? 0 : -1}
            className="block font-mono text-sm tracking-wider text-zinc-400"
          >
            {contact.email}
          </a>
        </div>
      </div>
    </>
  );
}
