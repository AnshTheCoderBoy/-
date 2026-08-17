import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

/** Premium entry loader — a tree drawing itself while the percentage climbs. */
export function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem("jivhala-loaded")) {
      setDone(true);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const total = 2100;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / total);
      setProgress(Math.round(100 * (1 - Math.pow(1 - p, 2.2))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        window.sessionStorage.setItem("jivhala-loaded", "1");
        setTimeout(() => setDone(true), 380);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-forest-deep"
          exit={{ opacity: 0, filter: "blur(14px)" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(60% 50% at 50% 60%, color-mix(in oklab, var(--color-leaf) 32%, transparent), transparent)",
            }}
          />

          <svg viewBox="0 0 200 220" className="relative h-56 w-52 text-on-dark" fill="none">
            <motion.path
              d="M100 210V96"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
            <motion.path
              d="M100 150C74 150 56 134 52 108c26-3 44 15 48 42Z"
              fill="currentColor"
              initial={{ opacity: 0, scale: 0.4, originX: 1, originY: 1 }}
              animate={{ opacity: 0.85, scale: 1 }}
              transition={{ delay: 0.55, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="M100 124c26 0 44-16 48-42-26-3-44 15-48 42Z"
              fill="currentColor"
              initial={{ opacity: 0, scale: 0.4, originX: 0, originY: 1 }}
              animate={{ opacity: 0.62, scale: 1 }}
              transition={{ delay: 0.85, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="M100 178c-22 0-37-13-40-34 22-2 37 13 40 34Z"
              fill="currentColor"
              initial={{ opacity: 0, scale: 0.4, originX: 1, originY: 1 }}
              animate={{ opacity: 0.45, scale: 1 }}
              transition={{ delay: 1.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="M46 200c12 12 32 16 54 16s42-4 54-16"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.8 }}
              transition={{ delay: 1.35, duration: 0.9 }}
            />
          </svg>

          <div className="relative mt-8 text-center">
            <p className="font-display text-2xl font-bold tracking-[0.32em] text-on-dark">JIVHALA</p>
            <p className="mt-2 text-[0.6rem] tracking-[0.3em] text-on-dark/60 uppercase">
              Samaj Vikas Sanstha · Est. 2010
            </p>
          </div>

          <div className="relative mt-9 w-52">
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-on-dark/15">
              <motion.div
                className="h-full rounded-full bg-gold"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
            <p className="mt-3 text-center font-display text-xs font-semibold tabular-nums text-on-dark/70">
              {progress}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
