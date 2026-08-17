import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp, Heart, Phone } from "lucide-react";
import { useState } from "react";

const PHONE = "919049948454";

const WHATSAPP_PATH =
  "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.4 1.3-1.94 1.35-.55.05-1.06.24-3.57-.86-2.85-1.25-4.6-4.28-4.74-4.48-.14-.2-1.12-1.6-1.08-3.02.04-1.42.79-2.1 1.06-2.38.27-.29.58-.36.78-.36h.55c.18 0 .42-.03.64.51.24.6.8 2.04.87 2.19.07.15.11.32.01.51-.09.2-.18.32-.34.5-.16.19-.34.42-.48.56-.16.16-.32.33-.14.65.18.32.8 1.35 1.72 2.19 1.18 1.07 2.17 1.4 2.48 1.56.31.16.5.14.68-.05.19-.19.8-.9 1.02-1.21.21-.31.43-.25.72-.14.29.11 1.83.9 2.14 1.06.31.16.52.24.6.37.07.14.07.79-.17 1.47Z";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    d: "M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.25 2.2.42.6.23 1 .5 1.5 1s.78.9 1 1.5c.17.4.36 1 .42 2.2.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 1.8-.42 2.2a4 4 0 0 1-1 1.5 4 4 0 0 1-1.5 1c-.4.17-1 .36-2.2.42-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.8-.25-2.2-.42a4 4 0 0 1-1.5-1 4 4 0 0 1-1-1.5c-.17-.4-.36-1-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-1.8.42-2.2a4 4 0 0 1 1-1.5 4 4 0 0 1 1.5-1c.4-.17 1-.36 2.2-.42C8.4 2.2 8.8 2.2 12 2.2Zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4Zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-10.4a1.44 1.44 0 1 1-2.9 0 1.44 1.44 0 0 1 2.9 0Z",
    className: "bg-forest-deep text-on-dark",
  },
  {
    label: "X (Twitter)",
    href: "https://x.com",
    d: "M17.5 3h3l-6.5 7.4L21.5 21h-5.6l-4.3-5.6L6.5 21H3.4l7-7.9L2.6 3h5.7l4 5.3L17.5 3Z",
    className: "bg-navy text-on-dark",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/watch?v=vGL8OOhsp2M",
    d: "M21.6 7.2c-.2-1-1-1.8-2-2C17.8 4.8 12 4.8 12 4.8s-5.8 0-7.6.4c-1 .2-1.8 1-2 2C2 9 2 12 2 12s0 3 .4 4.8c.2 1 1 1.8 2 2 1.8.4 7.6.4 7.6.4s5.8 0 7.6-.4c1-.2 1.8-1 2-2 .4-1.8.4-4.8.4-4.8s0-3-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z",
    className: "bg-forest-deep text-on-dark",
  },
];

export function FloatingButtons() {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 600));

  return (
    <div className="pointer-events-none fixed right-4 bottom-20 z-[90] flex flex-col items-end gap-2.5 lg:bottom-8">
      <a
        href={`https://wa.me/${PHONE}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-elegant transition-transform duration-300 hover:scale-110"
      >
        <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] fill-current">
          <path d={WHATSAPP_PATH} />
        </svg>
      </a>
      <a
        href={`tel:+${PHONE}`}
        aria-label="Call the Sanstha"
        className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy text-on-dark shadow-elegant transition-transform duration-300 hover:scale-110"
      >
        <Phone className="h-5 w-5" />
      </a>
      {socialLinks.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noreferrer"
          aria-label={s.label}
          className={`pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full shadow-elegant transition-transform duration-300 hover:scale-110 ${s.className}`}
        >
          <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] fill-current">
            <path d={s.d} />
          </svg>
        </a>
      ))}
      <a
        href="/donate"
        aria-label="Donate"
        className="pointer-events-auto hidden h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-glow transition-transform duration-300 hover:scale-110 lg:flex"
      >
        <Heart className="h-5 w-5" />
      </a>
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full glass text-foreground shadow-elegant"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}


const socials = [
  { label: "Instagram", href: "https://instagram.com", d: "M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.25 2.2.42.6.23 1 .5 1.5 1s.78.9 1 1.5c.17.4.36 1 .42 2.2.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 1.8-.42 2.2a4 4 0 0 1-1 1.5 4 4 0 0 1-1.5 1c-.4.17-1 .36-2.2.42-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.8-.25-2.2-.42a4 4 0 0 1-1.5-1 4 4 0 0 1-1-1.5c-.17-.4-.36-1-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-1.8.42-2.2a4 4 0 0 1 1-1.5 4 4 0 0 1 1.5-1c.4-.17 1-.36 2.2-.42C8.4 2.2 8.8 2.2 12 2.2Zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4Zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-10.4a1.44 1.44 0 1 1-2.9 0 1.44 1.44 0 0 1 2.9 0Z" },
  { label: "Facebook", href: "https://facebook.com", d: "M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.5l.5-3H13v-2c0-.6.4-1 1-1Z" },
  { label: "X", href: "https://x.com", d: "M17.5 3h3l-6.5 7.4L21.5 21h-5.6l-4.3-5.6L6.5 21H3.4l7-7.9L2.6 3h5.7l4 5.3L17.5 3Z" },
  { label: "YouTube", href: "https://www.youtube.com/watch?v=vGL8OOhsp2M", d: "M21.6 7.2c-.2-1-1-1.8-2-2C17.8 4.8 12 4.8 12 4.8s-5.8 0-7.6.4c-1 .2-1.8 1-2 2C2 9 2 12 2 12s0 3 .4 4.8c.2 1 1 1.8 2 2 1.8.4 7.6.4 7.6.4s5.8 0 7.6-.4c1-.2 1.8-1 2-2 .4-1.8.4-4.8.4-4.8s0-3-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" },
  { label: "LinkedIn", href: "https://linkedin.com", d: "M6.9 8.4H3.6V21h3.3V8.4Zm.2-3.4a1.9 1.9 0 1 0-3.8 0 1.9 1.9 0 0 0 3.8 0ZM21 14.1c0-3.4-1.8-5-4.2-5-1.6 0-2.5.9-2.9 1.5V8.4H10.6V21H14v-6.6c0-1.3.6-2.2 1.8-2.2 1.1 0 1.7.8 1.7 2.2V21H21v-6.9Z" },
];

export function SocialBar() {
  return (
    <div className="fixed left-4 top-1/2 z-[80] hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex">
      <span className="h-14 w-px bg-gradient-to-b from-transparent to-border" />
      {socials.map((s, i) => (
        <motion.a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noreferrer"
          aria-label={s.label}
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5 + i * 0.07 }}
          className="text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
        >
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current">
            <path d={s.d} />
          </svg>
        </motion.a>
      ))}
      <span className="h-14 w-px bg-gradient-to-t from-transparent to-border" />
    </div>
  );
}
