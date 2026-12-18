import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  Reveal — things arrive from below with a soft blur clearing        */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "span" | "li" | "section";
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-12% 0px -8% 0px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 0.68, 0.24, 1] }}
    >
      {children}
    </MotionTag>
  );
}

/* ------------------------------------------------------------------ */
/*  Staggered entrance for grouped children                            */
/* ------------------------------------------------------------------ */

export function Stagger({
  children,
  className,
  gap = 0.08,
}: {
  children: ReactNode;
  className?: string;
  gap?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px -6% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

export function Item({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 24, filter: "blur(8px)" },
        show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 0.68, 0.24, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tiny tracked-out label with a rule                                  */
/* ------------------------------------------------------------------ */

export function Eyebrow({
  children,
  tone = "ink",
  className = "",
}: {
  children: ReactNode;
  tone?: "ink" | "cream" | "vermilion";
  className?: string;
}) {
  const color = tone === "cream" ? "text-cream/70" : tone === "vermilion" ? "text-vermilion-dark" : "text-ink/70";
  const rule = tone === "cream" ? "bg-cream/30" : tone === "vermilion" ? "bg-vermilion/50" : "bg-ink/25";
  return (
    <span className={`label inline-flex items-center gap-3 ${color} ${className}`}>
      <span className={`h-px w-8 shrink-0 ${rule}`} aria-hidden="true" />
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Count-up number, triggered on scroll                                */
/* ------------------------------------------------------------------ */

export function Counter({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setN(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 1500;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, reduce]);

  return (
    <span ref={ref} className="num">
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Wordmark — hand-drawn kulhad + steam monogram                       */
/* ------------------------------------------------------------------ */

export function Logo({ className = "", tone = "ink" }: { className?: string; tone?: "ink" | "cream" }) {
  const fg = tone === "cream" ? "#F6F0E4" : "#0E2B22";
  const ac = "#E4471C";
  return (
    <svg viewBox="0 0 44 44" className={className} role="img" aria-label="Chai Sutta Bar">
      <path d="M6 20 H38 L34.2 37.4 A3.4 3.4 0 0 1 30.9 40 H13.1 a3.4 3.4 0 0 1 -3.3 -2.6 Z" fill={fg} />
      <path d="M9.2 24.6 H34.8" stroke={ac} strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M17 15.5 c2.6 -2.4 0.4 -4.6 1.6 -7.4 M23 14.6 c2.8 -2.6 0.4 -5 1.7 -8.2 M29 15.5 c2.6 -2.4 0.4 -4.6 1.6 -7.4"
        stroke={fg}
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />
      <circle cx="22" cy="41.5" r="1.7" fill={ac} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Buttons                                                             */
/* ------------------------------------------------------------------ */

export function PrimaryButton({
  href,
  children,
  className = "",
  tone = "vermilion",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "vermilion" | "cream" | "ink";
}) {
  const tones = {
    vermilion: "bg-vermilion text-cream hover:bg-vermilion-dark",
    cream: "bg-cream text-ink hover:bg-white",
    ink: "bg-ink text-cream hover:bg-ink-mid",
  };
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-4 text-[0.95rem] font-semibold tracking-tight transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(14,43,34,0.55)] active:translate-y-0 ${tones[tone]} ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <svg
        viewBox="0 0 16 16"
        className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </a>
  );
}

export function GhostButton({
  href,
  children,
  className = "",
  tone = "ink",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "ink" | "cream";
}) {
  const tones = {
    ink: "border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-cream",
    cream: "border-cream/35 text-cream hover:border-cream hover:bg-cream hover:text-ink",
  };
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-7 py-4 text-[0.95rem] font-semibold tracking-tight transition-all duration-300 hover:-translate-y-0.5 ${tones[tone]} ${className}`}
    >
      {children}
    </a>
  );
}

/* ------------------------------------------------------------------ */
/*  Live open/closed status computed in IST                             */
/* ------------------------------------------------------------------ */

export function useOpenStatus() {
  const [state, setState] = useState({ open: false, label: "" });
  useEffect(() => {
    const compute = () => {
      const now = new Date();
      const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
      const h = ist.getHours() + ist.getMinutes() / 60;
      const day = ist.getDay();
      const close = day === 5 || day === 6 ? 24 : 23.5;
      const open = h >= 7 && h < close;
      const fmt = (v: number) => {
        const hh = Math.floor(v) % 24;
        const mm = Math.round((v - Math.floor(v)) * 60);
        const ap = hh >= 12 ? "PM" : "AM";
        const disp = hh % 12 === 0 ? 12 : hh % 12;
        return `${disp}:${mm.toString().padStart(2, "0")} ${ap}`;
      };
      setState({
        open,
        label: open ? `Open till ${fmt(close)}` : `Opens ${fmt(7)} AM`,
      });
    };
    compute();
    const id = setInterval(compute, 30000);
    return () => clearInterval(id);
  }, []);
  return state;
}
