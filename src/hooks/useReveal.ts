import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Fades + slides up every `[data-reveal]` element inside `scope` the first
 * time it scrolls into view. Elements entering together are staggered.
 *
 * Reveals play once (they never hide again), and elements that are already
 * above the viewport on load are shown immediately, so content can't get
 * stuck invisible. With reduced motion, nothing is hidden in the first place.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = scope.current;
    if (!root || !document.documentElement.classList.contains("js-motion")) return;

    const ctx = gsap.context(() => {
      const els = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
      gsap.set(els, { y: 40 });

      ScrollTrigger.batch(els, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.08,
            ease: "expo.out",
            overwrite: true,
          }),
      });
    }, root);

    return () => ctx.revert();
  }, [scope]);
}
