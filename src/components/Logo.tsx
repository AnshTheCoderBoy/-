import { cn } from "@/lib/utils";

/** Jivhala mark — a sapling growing from cupped hands, drawn as pure SVG. */
export function LogoMark({
  className,
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("h-9 w-9", className)}
      fill="none"
      role="img"
      aria-label="Jivhala Sanstha emblem"
    >
      <circle cx="32" cy="32" r="30" className="stroke-current opacity-25" strokeWidth="1.5" />
      {/* trunk */}
      <path
        d="M32 50V26"
        className="stroke-current"
        strokeWidth="2.6"
        strokeLinecap="round"
        style={animated ? { strokeDasharray: 26, animation: "fade-up 1.2s ease both" } : undefined}
      />
      {/* leaves */}
      <path
        d="M32 30c-7 0-12-4-12-10 7-1 12 3 12 10Z"
        className="fill-current opacity-90"
      />
      <path d="M32 24c7 0 12-4 12-10-7-1-12 3-12 10Z" className="fill-current opacity-70" />
      <path d="M32 38c-6 0-10-3-10-8 6-1 10 3 10 8Z" className="fill-current opacity-55" />
      {/* cupped hands */}
      <path
        d="M14 46c4 8 10 11 18 11s14-3 18-11"
        className="stroke-current"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LogoLockup({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex min-w-0 items-center gap-3">
      <LogoMark className={cn("h-10 w-10 shrink-0", inverted ? "text-on-dark" : "text-primary")} />
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "font-display text-[0.95rem] font-bold tracking-tight",
            inverted ? "text-on-dark" : "text-foreground",
          )}
        >
          JIVHALA
        </span>
        <span
          className={cn(
            "mt-0.5 truncate text-[0.6rem] font-medium tracking-[0.2em] uppercase",
            inverted ? "text-on-dark/65" : "text-muted-foreground",
          )}
        >
          Samaj Vikas Sanstha
        </span>
      </span>
    </span>
  );
}
