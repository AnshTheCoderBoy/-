import { Reveal, RevealText } from "./Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  inverted = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  inverted?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <Reveal>
        <span
          className={cn(
            "eyebrow inline-flex items-center gap-2.5",
            inverted ? "text-gold" : "text-primary",
          )}
        >
          <span className={cn("h-px w-8", inverted ? "bg-gold/60" : "bg-primary/50")} />
          {eyebrow}
        </span>
      </Reveal>
      <h2
        className={cn(
          "mt-5 text-[clamp(2rem,5vw,3.9rem)] leading-[1.02] font-semibold",
          inverted ? "text-on-dark" : "text-foreground",
        )}
      >
        <RevealText text={title} />
      </h2>
      {lead && (
        <Reveal delay={0.12}>
          <p
            className={cn(
              "mt-6 text-[1.02rem] leading-relaxed",
              inverted ? "text-on-dark/70" : "text-muted-foreground",
            )}
          >
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
}
