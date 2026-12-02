import type { ProjectVisual as VisualType } from "@/config/types";

/**
 * Built-in abstract illustrations used when a project has no screenshot.
 * Colours follow the theme accent automatically.
 */
export default function ProjectVisual({ type = "code" }: { type?: VisualType }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-zinc-950">
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black" />
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      />
      <div className="glow absolute top-1/2 left-1/2 h-[140%] w-[80%] -translate-x-1/2 -translate-y-1/2 opacity-70" />

      <div className="absolute inset-0 flex items-center justify-center transition-transform duration-1000 ease-out-expo group-hover:scale-110">
        <svg viewBox="0 0 100 100" className="h-28 w-28 fill-none stroke-[0.6] text-accent md:h-36 md:w-36" stroke="currentColor">
          {type === "ai" && (
            <>
              <circle cx="50" cy="50" r="30" />
              <circle cx="50" cy="50" r="38" strokeDasharray="2 4" opacity="0.5" />
              <path d="M50 20v60M20 50h60" opacity="0.6" />
              <rect x="35" y="35" width="30" height="30" transform="rotate(45 50 50)" />
              <circle cx="50" cy="50" r="8" fill="currentColor" opacity="0.5" />
            </>
          )}
          {type === "saas" && (
            <>
              <rect x="18" y="22" width="64" height="44" rx="2" />
              <line x1="18" y1="32" x2="82" y2="32" />
              <rect x="24" y="40" width="22" height="18" fill="currentColor" opacity="0.35" />
              <rect x="52" y="40" width="24" height="7" />
              <rect x="52" y="51" width="16" height="7" opacity="0.6" />
              <path d="M30 78h40M40 66v12M60 66v12" opacity="0.6" />
            </>
          )}
          {type === "mobile" && (
            <>
              <rect x="34" y="14" width="32" height="72" rx="5" />
              <line x1="45" y1="19" x2="55" y2="19" />
              <rect x="39" y="26" width="22" height="26" fill="currentColor" opacity="0.3" />
              <path d="M39 58h22M39 64h14" opacity="0.7" />
              <circle cx="50" cy="78" r="2.5" />
            </>
          )}
          {type === "data" && (
            <>
              <path d="M16 80h68M16 80V20" opacity="0.6" />
              <rect x="24" y="56" width="8" height="24" fill="currentColor" opacity="0.3" />
              <rect x="38" y="42" width="8" height="38" fill="currentColor" opacity="0.45" />
              <rect x="52" y="50" width="8" height="30" fill="currentColor" opacity="0.3" />
              <rect x="66" y="30" width="8" height="50" fill="currentColor" opacity="0.6" />
              <polyline points="20,60 34,48 48,54 62,36 78,24" />
            </>
          )}
          {type === "code" && (
            <>
              <polyline points="32,30 12,50 32,70" />
              <polyline points="68,30 88,50 68,70" />
              <line x1="44" y1="78" x2="56" y2="22" />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}
