import { Link } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "gold" | "ghost" | "outline" | "glass";

const styles: Record<Variant, string> = {
  solid:
    "bg-primary text-primary-foreground shadow-elegant hover:shadow-lift",
  gold: "bg-accent text-accent-foreground shadow-glow hover:brightness-105",
  ghost: "bg-transparent text-foreground hover:bg-secondary",
  outline:
    "border border-primary/35 text-primary hover:bg-primary hover:text-primary-foreground",
  glass:
    "glass-dark text-on-dark hover:bg-on-dark/15",
};

type Props = {
  children: ReactNode;
  variant?: Variant;
  to?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  strength?: number;
  type?: "button" | "submit";
};

export function MagneticButton({
  children,
  variant = "solid",
  to,
  href,
  onClick,
  className,
  strength = 14,
  type = "button",
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 240, damping: 18 });
  const y = useSpring(my, { stiffness: 240, damping: 18 });

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set(((e.clientX - (r.left + r.width / 2)) / r.width) * strength * 2);
    my.set(((e.clientY - (r.top + r.height / 2)) / r.height) * strength * 2);
  };

  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const inner = (
    <motion.span
      style={{ x, y }}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 font-display text-sm font-semibold tracking-tight transition-all duration-300",
        styles[variant],
        className,
      )}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-on-dark/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </motion.span>
  );

  const wrapperProps = {
    ref,
    onMouseMove: handleMove,
    onMouseLeave: reset,
    className: "group inline-flex",
  };

  if (to) {
    return (
      <span {...wrapperProps}>
        <Link to={to}>{inner}</Link>
      </span>
    );
  }
  if (href) {
    return (
      <span {...wrapperProps}>
        <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
          {inner}
        </a>
      </span>
    );
  }
  return (
    <span {...wrapperProps}>
      <button type={type} onClick={onClick}>
        {inner}
      </button>
    </span>
  );
}
