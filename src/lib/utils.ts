/**
 * Prefix a `/public` asset path with the configured base path.
 * Needed when the site is hosted in a sub-folder (e.g. GitHub Pages project
 * sites at username.github.io/repo). Set NEXT_PUBLIC_BASE_PATH="/repo".
 */
export function asset(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Tiny className joiner. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** True for links that should open in a new tab. */
export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

/**
 * Whether animations should run. Decided once before first paint by the script
 * in layout.tsx, based on `motion.respectReducedMotion` in the portfolio config.
 */
export function motionEnabled(): boolean {
  return typeof document !== "undefined" && document.documentElement.classList.contains("js-motion");
}
