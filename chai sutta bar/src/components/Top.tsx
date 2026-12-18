import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { BRAND, MARQUEE, STATS } from "../lib/data";
import LQIP from "../lib/heroLqip";
import { Counter, Eyebrow, GhostButton, Logo, PrimaryButton, Stagger, Item, useOpenStatus } from "./ui";

const LINKS = [
  { href: "#menu", label: "Menu" },
  { href: "#why", label: "Why us" },
  { href: "#stories", label: "Stories" },
  { href: "#visit", label: "Visit" },
];

/* ============================== NAVBAR ============================== */

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const status = useOpenStatus();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "border-b border-ink/10 bg-cream/80 backdrop-blur-xl supports-[backdrop-filter]:bg-cream/65"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <nav
          className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8"
          aria-label="Primary"
        >
          <a href="#top" className="group flex items-center gap-3" aria-label="Chai Sutta Bar Keonjhar — home">
            <Logo className="h-9 w-9 shrink-0 transition-transform duration-500 group-hover:-rotate-6" />
            <span className="leading-none">
              <span className="block font-display text-[0.98rem] font-extrabold tracking-[-0.02em] text-ink">
                CHAI SUTTA BAR
              </span>
              <span className="label mt-1 block text-[0.58rem] text-taupe">Keonjhar · Odisha</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative rounded-full px-4 py-2 text-[0.9rem] font-medium text-ink/75 transition-colors duration-300 hover:text-ink"
                >
                  {l.label}
                  <span className="pointer-events-none absolute inset-x-4 bottom-1.5 h-px origin-left scale-x-0 bg-vermilion transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-ink/12 bg-cream-2/70 px-3.5 py-2 backdrop-blur sm:inline-flex">
              <span
                className={`csb-pulse h-1.5 w-1.5 rounded-full ${status.open ? "bg-vermilion" : "bg-taupe"}`}
                aria-hidden="true"
              />
              <span className="label text-[0.6rem] text-ink/70">{status.label}</span>
            </span>
            <a
              href={BRAND.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full bg-ink px-5 py-2.5 text-[0.85rem] font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-vermilion sm:inline-flex"
            >
              Order on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-cream lg:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 block h-[1.5px] w-4 bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 top-1.5 block h-[1.5px] w-4 bg-current transition-all duration-300 ${open ? "opacity-0" : "opacity-100"}`}
                />
                <span
                  className={`absolute left-0 block h-[1.5px] w-4 bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
                />
              </span>
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 0.68, 0.24, 1] }}
            className="border-b border-ink/10 bg-cream/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="mx-auto max-w-[1400px] px-5 py-4 sm:px-8">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.35 }}
                  className="border-b border-ink/8 last:border-0"
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-3.5 font-display text-2xl font-extrabold tracking-tight text-ink"
                  >
                    {l.label}
                    <span className="label text-taupe">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mx-auto flex max-w-[1400px] gap-3 px-5 pb-6 sm:px-8">
              <PrimaryButton href={BRAND.whatsapp} className="flex-1">
                Order on WhatsApp
              </PrimaryButton>
              <GhostButton href={BRAND.phoneHref} className="flex-1">
                Call now
              </GhostButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* =============================== HERO =============================== */

/**
 * Hero art. A 43KB WebP is preloaded in index.html with high priority, so the
 * browser starts fetching before React has even mounted. A 475-byte inline
 * blur-up paints the frame instantly so the panel is never a blank slab, then
 * the real image cross-fades over it once decoded.
 */
function HeroImage({
  className = "",
  position,
  alt,
}: {
  className?: string;
  position: string;
  alt?: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <picture className={`relative block overflow-hidden ${className}`} style={{ backgroundImage: `url(${LQIP})`, backgroundSize: "cover", backgroundPosition: position }}>
      <source type="image/webp" srcSet="images/hero-chai.webp" />
      <img
        src="images/hero-chai.jpg"
        alt={alt ?? ""}
        aria-hidden={alt ? undefined : true}
        // Above the fold on both desktop and mobile — never defer it.
        loading="eager"
        fetchPriority="high"
        decoding="async"
        draggable={false}
        onLoad={() => setLoaded(true)}
        className="h-full w-full object-cover transition-opacity duration-700 ease-out"
        style={{ objectPosition: position, opacity: loaded ? 1 : 0 }}
      />
    </picture>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const status = useOpenStatus();

  const rise = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 30, filter: "blur(12px)" },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.85, delay: 0.15 + i * 0.09, ease: [0.22, 0.68, 0.24, 1] as const },
    }),
  };

  return (
    <section id="top" className="relative isolate overflow-hidden pt-[68px]">
      {/* enamel-board wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 90% at 8% 0%, #FFFDF7 0%, #F6F0E4 42%, #EFE5D2 78%, #E6D9C1 100%)",
        }}
      />
      <div className="grain-overlay pointer-events-none absolute inset-0 -z-10 opacity-[0.28] mix-blend-multiply" aria-hidden="true" />

      {/* image bleeding off the right edge (lg+) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[47%] lg:block">
        <HeroImage className="h-full w-full" position="62% 50%" />
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/45 to-cream/0" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream/60 via-transparent to-cream/30" />
        <div className="absolute inset-0 bg-ink/12 mix-blend-multiply" />
        {/* ambient steam */}
        <div className="absolute inset-0 overflow-hidden">
          <span
            className="csb-steam absolute bottom-[18%] left-[42%] h-56 w-56 rounded-full bg-white/45 blur-3xl"
            style={{ animationDelay: "0s" }}
          />
          <span
            className="csb-steam absolute bottom-[14%] left-[58%] h-44 w-44 rounded-full bg-white/35 blur-3xl"
            style={{ animationDelay: "2.6s" }}
          />
          <span
            className="csb-steam absolute bottom-[20%] left-[70%] h-40 w-40 rounded-full bg-white/30 blur-3xl"
            style={{ animationDelay: "5s" }}
          />
        </div>
        {/* glass price chip */}
        <div className="absolute bottom-[14%] right-[8%] hidden rounded-2xl border border-white/35 bg-white/15 px-5 py-4 backdrop-blur-xl shadow-[0_20px_50px_-24px_rgba(11,31,25,0.7)] xl:block">
          <span className="label text-[0.58rem] text-cream/80">Today's pour</span>
          <p className="mt-2 font-display text-3xl font-extrabold leading-none text-cream">₹15</p>
          <p className="mt-1.5 text-[0.8rem] font-medium text-cream/85">Kulhad Masala Chai</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-24">
        <div className="lg:col-span-7 lg:pr-6">
          <motion.div initial="hidden" animate="show" custom={0} variants={rise}>
            <Eyebrow tone="vermilion">Keonjhar · Odisha · since 2021</Eyebrow>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="show"
            custom={1}
            variants={rise}
            className="mt-7 text-[clamp(3rem,8.6vw,7rem)]"
          >
            Ek kulhad.
            <br />
            <span className="font-serif font-normal italic tracking-[-0.01em] text-vermilion">Poori duniya.</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            custom={2}
            variants={rise}
            className="mt-7 max-w-[34rem] text-[1.05rem] leading-relaxed text-ink/72 sm:text-[1.15rem]"
          >
            Chai Sutta Bar Keonjhar is the counter where the town actually stops. Full-cream milk, Assam CTC
            leaves and single-use clay kulhads that go back to the earth —{" "}
            <span className="font-serif italic text-ink">cut-sachet kaad ke, roz fresh.</span>
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            custom={3}
            variants={rise}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <PrimaryButton href={BRAND.whatsapp}>Order on WhatsApp</PrimaryButton>
            <GhostButton href="#menu">See the full menu</GhostButton>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            custom={4}
            variants={rise}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink/12 pt-6"
          >
            <span className="flex items-center gap-2">
              <span className="text-[0.95rem] font-semibold text-ink">4.6 ★</span>
              <span className="text-[0.85rem] text-taupe">312 Google reviews</span>
            </span>
            <span className="hidden h-3 w-px bg-ink/15 sm:block" aria-hidden="true" />
            <span className="text-[0.85rem] text-taupe">Part of 650+ CSB outlets · 390 cities</span>
            <span className="hidden h-3 w-px bg-ink/15 sm:block" aria-hidden="true" />
            <span className={`flex items-center gap-2 text-[0.85rem] ${status.open ? "text-ink" : "text-taupe"}`}>
              <span className={`csb-pulse h-1.5 w-1.5 rounded-full ${status.open ? "bg-vermilion" : "bg-taupe"}`} />
              {status.label}
            </span>
          </motion.div>
        </div>

        {/* mobile / tablet image */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 0.68, 0.24, 1] }}
          className="relative overflow-hidden rounded-[26px] lg:hidden"
        >
          <HeroImage
            className="h-[300px] w-full sm:h-[400px]"
            position="60% 50%"
            alt="Steaming kulhad clay cups of masala chai on a steel counter at Chai Sutta Bar, Keonjhar"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
          <div className="absolute bottom-4 left-4 rounded-2xl border border-white/30 bg-white/15 px-4 py-3 backdrop-blur-xl">
            <p className="font-display text-2xl font-extrabold leading-none text-cream">₹15</p>
            <p className="mt-1 text-[0.75rem] font-medium text-cream/85">Kulhad Masala Chai</p>
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="relative hidden h-12 justify-center lg:flex" aria-hidden="true">
        <span className="relative block h-12 w-px overflow-hidden bg-ink/15">
          <span className="csb-scroll-cue absolute inset-x-0 top-0 block h-6 bg-vermilion" />
        </span>
      </div>
      <style>{`@keyframes csb-scroll-cue{0%{transform:translateY(-100%);opacity:0}40%{opacity:1}100%{transform:translateY(100%);opacity:0}}
.csb-scroll-cue{animation:csb-scroll-cue 2.4s ease-in-out infinite}`}</style>
    </section>
  );
}

/* =========================== SOCIAL PROOF =========================== */

export function Proof() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <section aria-label="Social proof" className="relative">
      {/* marquee band */}
      <div className="csb-marquee-wrap relative overflow-hidden border-y border-ink/15 bg-ink py-3.5">
        <div className="csb-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {items.map((m, i) => (
            <span key={i} className="flex items-center gap-8">
              <span className="label text-cream/85">{m}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-vermilion" aria-hidden="true" />
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-ink to-transparent" />
      </div>

      {/* counters */}
      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:py-20">
        <Stagger className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {STATS.map((s) => (
            <Item key={s.label}>
              <div className="border-t-2 border-ink pt-4">
                <p className="font-display text-[clamp(2.2rem,6vw,3.6rem)] font-extrabold leading-none tracking-[-0.04em] text-ink">
                  <Counter to={s.value} decimals={s.decimals} suffix={s.suffix} />
                </p>
                <p className="mt-3 text-[0.95rem] font-semibold text-ink/85">{s.label}</p>
                <p className="mt-1 text-[0.83rem] text-taupe">{s.note}</p>
              </div>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
