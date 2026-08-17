import { Link, useRouterState } from "@tanstack/react-router";
import { Heart, Home, Images, Layers, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "Home", Icon: Home },
  { to: "/projects", label: "Projects", Icon: Layers },
  { to: "/donate", label: "Donate", Icon: Heart, accent: true },
  { to: "/gallery", label: "Gallery", Icon: Images },
  { to: "/contact", label: "Contact", Icon: Phone },
];

export function MobileBottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav className="fixed inset-x-0 bottom-0 z-[95] glass border-t px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden">
      <ul className="grid grid-cols-5">
        {items.map(({ to, label, Icon, accent }) => {
          const active = pathname === to;
          return (
            <li key={to}>
              <Link
                to={to}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-2xl py-1.5 transition-colors",
                  accent
                    ? "text-accent-foreground"
                    : active
                      ? "text-primary"
                      : "text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full transition-all",
                    accent && "bg-accent shadow-glow",
                    !accent && active && "bg-secondary",
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <span className="text-[0.62rem] font-medium tracking-tight">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
