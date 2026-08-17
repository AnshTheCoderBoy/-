import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Globe, Heart, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { LogoLockup } from "./Logo";
import { languages, useI18n, type TKey } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

const links: { to: string; key: TKey }[] = [
  { to: "/", key: "nav.home" },
  { to: "/about", key: "nav.about" },
  { to: "/projects", key: "nav.projects" },
  { to: "/gallery", key: "nav.gallery" },
  { to: "/media", key: "nav.media" },
  { to: "/volunteer", key: "nav.volunteer" },
  { to: "/contact", key: "nav.contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { scrollY } = useScroll();
  const { lang, setLang, t } = useI18n();
  const { theme, toggle } = useTheme();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const onHome = pathname === "/";

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 48));

  const transparent = onHome && !scrolled;

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-all duration-500",
          scrolled ? "py-2" : "py-4",
        )}
      >
        <div className="shell">
          <div
            className={cn(
              "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-full px-4 py-2.5 transition-all duration-500 lg:px-6",
              transparent
                ? "border border-on-dark/15 bg-transparent"
                : "glass shadow-elegant",
            )}
          >
            <Link to="/" className="min-w-0" aria-label="Jivhala Sanstha home">
              <LogoLockup inverted={transparent} />
            </Link>

            <div className="flex items-center gap-1.5">
              <nav className="mr-2 hidden items-center xl:flex">
                {links.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    activeOptions={{ exact: l.to === "/" }}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 font-display text-[0.8rem] font-medium transition-colors",
                      transparent
                        ? "text-on-dark/80 hover:text-on-dark"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                    activeProps={{
                      className: transparent ? "text-on-dark" : "text-primary",
                    }}
                  >
                    {t(l.key)}
                  </Link>
                ))}
              </nav>

              {/* language */}
              <div className="relative">
                <button
                  onClick={() => setLangOpen((v) => !v)}
                  aria-label="Change language"
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3 py-2 font-display text-[0.7rem] font-semibold tracking-wide transition-colors",
                    transparent
                      ? "text-on-dark/85 hover:bg-on-dark/10"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )}
                >
                  <Globe className="h-4 w-4" />
                  {languages.find((l) => l.code === lang)?.short}
                </button>
                <AnimatePresence>
                  {langOpen && (
                    <motion.ul
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      className="glass absolute right-0 top-12 w-36 overflow-hidden rounded-2xl p-1.5 shadow-elegant"
                    >
                      {languages.map((l) => (
                        <li key={l.code}>
                          <button
                            onClick={() => {
                              setLang(l.code);
                              setLangOpen(false);
                            }}
                            className={cn(
                              "w-full rounded-xl px-3 py-2 text-left text-sm transition-colors hover:bg-secondary",
                              lang === l.code && "text-primary font-semibold",
                            )}
                          >
                            {l.label}
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={toggle}
                aria-label="Toggle dark mode"
                className={cn(
                  "rounded-full p-2.5 transition-colors",
                  transparent
                    ? "text-on-dark/85 hover:bg-on-dark/10"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              <a
                href="/donate"
                className="hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-display text-[0.8rem] font-semibold text-accent-foreground shadow-glow transition-transform duration-300 hover:scale-[1.04] sm:inline-flex"
              >
                <Heart className="h-3.5 w-3.5" />
                {t("nav.donate")}
              </a>

              <button
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className={cn(
                  "rounded-full p-2.5 transition-colors xl:hidden",
                  transparent ? "text-on-dark hover:bg-on-dark/10" : "text-foreground hover:bg-secondary",
                )}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-forest-deep/95 backdrop-blur-xl xl:hidden"
          >
            <div className="shell flex h-full flex-col pt-6 pb-10">
              <div className="flex items-center justify-between">
                <LogoLockup inverted />
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2 text-on-dark">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="mt-12 flex flex-col gap-1">
                {links.map((l, i) => (
                  <motion.div
                    key={l.to}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.1 }}
                  >
                    <Link
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className="block border-b border-on-dark/10 py-4 font-display text-2xl font-semibold text-on-dark"
                    >
                      {t(l.key)}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <a
                href="/donate"
                onClick={() => setOpen(false)}
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 font-display font-semibold text-accent-foreground"
              >
                <Heart className="h-4 w-4" /> {t("nav.donate")}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
