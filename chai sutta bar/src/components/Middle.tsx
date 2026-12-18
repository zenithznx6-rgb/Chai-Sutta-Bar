import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState, type PointerEvent, type ReactNode } from "react";
import { FEATURES, MENU, PROMISE, type Feature } from "../lib/data";
import { Eyebrow, Item, Reveal, Stagger } from "./ui";

/* ------------------------------ icons ------------------------------ */

const ICONS: Record<Feature["icon"], ReactNode> = {
  milk: (
    <>
      <path d="M8 3h8v3.2l2.6 4.4c.9 1.5 1.4 3.2 1.4 5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3.4c0-1.8.5-3.5 1.4-5L8 6.2V3Z" />
      <path d="M4.6 14.4h14.8" />
      <path d="M9.6 3h4.8" />
    </>
  ),
  clay: (
    <>
      <path d="M5.4 6.5h13.2l-1.7 11.2a2.6 2.6 0 0 1-2.6 2.2H9.7a2.6 2.6 0 0 1-2.6-2.2L5.4 6.5Z" />
      <path d="M6.6 10.4h10.8" />
      <path d="M9.5 3.4c1.7 1.2-.4 2.4.8 3.6M14.2 3.4c1.7 1.2-.4 2.4.8 3.6" />
    </>
  ),
  flame: (
    <>
      <path d="M12 21c3.6 0 6-2.4 6-5.7 0-4.4-4.6-6.2-5.4-11.3-2.2 1.5-3.4 4-3.4 6.2 0 1.6.7 2.6.7 3.6 0 1-.8 1.7-1.7 1.7-1.1 0-1.9-.9-1.9-2.3C5.3 15.5 6 17 6 17" />
      <path d="M12 21c-1.7 0-3-1.3-3-3 0-1.6 1.6-2.4 3-4.4 1.4 2 3 2.8 3 4.4 0 1.7-1.3 3-3 3Z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.2V12l3.2 2" />
      <path d="M3.6 12h2M18.4 12h2M12 3.6v2M12 18.4v2" />
    </>
  ),
};

/* ----------------------------- features ---------------------------- */

export function Features() {
  return (
    <section id="why" className="relative scroll-mt-24">
      <div className="mx-auto max-w-[1400px] px-5 pb-8 sm:px-8 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* sticky heading column */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <Eyebrow>The counter</Eyebrow>
                <h2 className="mt-6 text-[clamp(2.1rem,4.4vw,3.4rem)]">
                  Why the adda
                  <br />
                  hits <span className="font-serif font-normal italic text-vermilion">different</span>
                </h2>
                <p className="mt-6 max-w-sm text-[1rem] leading-relaxed text-ink/70">
                  Four things we refuse to change, no matter how busy the 6 PM rush gets. Everything else on the
                  board is negotiable.
                </p>
              </Reveal>
              <Reveal delay={0.12} className="mt-9 hidden lg:block">
                <figure className="overflow-hidden rounded-[22px] border border-ink/12 bg-ink shadow-[0_30px_60px_-42px_rgba(14,43,34,0.85)]">
                  <img
                    src="images/kulhads.jpg"
                    alt="A leaning stack of unglazed terracotta kulhad cups at Chai Sutta Bar"
                    loading="lazy"
                    decoding="async"
                    className="h-[300px] w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <figcaption className="flex items-center gap-3 px-5 py-4">
                    <span className="csb-pulse h-2 w-2 shrink-0 rounded-full bg-vermilion" aria-hidden="true" />
                    <span className="text-[0.83rem] leading-snug text-cream/75">
                      Khurda-fired, single-use, composted behind the shop —{" "}
                      <span className="num font-semibold text-cream">2,400</span> kulhads a week.
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>

          {/* offset rows */}
          <div className="lg:col-span-7">
            <Stagger gap={0.1}>
              {FEATURES.map((f, i) => (
                <Item key={f.n}>
                  <article
                    className={`group relative border-t border-ink/15 py-7 transition-colors duration-500 last:border-b hover:bg-cream-2/60 sm:py-9 ${
                      i % 2 === 1 ? "lg:ml-14" : ""
                    }`}
                  >
                    <div className="flex items-start gap-5 px-1 sm:gap-7 sm:px-3">
                      <div className="flex shrink-0 flex-col items-center gap-3">
                        <span className="label num text-taupe transition-colors duration-300 group-hover:text-vermilion-dark">
                          {f.n}
                        </span>
                        <span
                          className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-500 group-hover:-rotate-6 group-hover:border-vermilion group-hover:bg-vermilion group-hover:text-cream"
                          aria-hidden="true"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="h-6 w-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            {ICONS[f.icon]}
                          </svg>
                        </span>
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-[clamp(1.5rem,3.4vw,2.1rem)] leading-[1.02]">{f.title}</h3>
                        <p className="mt-3 max-w-[46ch] text-[0.97rem] leading-relaxed text-ink/70">{f.body}</p>
                      </div>
                      <span
                        className="ml-auto hidden h-6 w-6 shrink-0 items-center justify-center text-ink/25 transition-all duration-500 group-hover:translate-x-1 group-hover:text-vermilion sm:flex"
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>
                  </article>
                </Item>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- menu ------------------------------ */

export function Menu() {
  const [tab, setTab] = useState(0);
  const [hover, setHover] = useState<{ x: number; y: number; img: string; name: string } | null>(null);
  const reduce = useReducedMotion();
  const group = MENU[tab];

  const clamp = (x: number, y: number) => ({
    x: Math.min(x + 26, window.innerWidth - 214),
    y: Math.min(Math.max(y - 118, 84), Math.max(84, window.innerHeight - 206)),
  });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    setHover((h) => (h ? { ...h, ...clamp(e.clientX, e.clientY) } : h));
  };

  return (
    <section id="menu" className="relative scroll-mt-24 bg-cream-2 py-16 sm:py-20 lg:py-28">
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-25 mix-blend-multiply" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* header */}
        <div className="flex flex-col gap-7 border-b-2 border-ink pb-7 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <Eyebrow tone="vermilion">The board · prices in ₹</Eyebrow>
            <h2 className="mt-6 text-[clamp(2.4rem,7vw,4.6rem)]">
              Sab kuch,
              <br />
              <span className="font-serif font-normal italic">ek jagah.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:max-w-[30rem] md:text-right">
            <p className="text-[0.98rem] leading-relaxed text-ink/70">
              {group.caption} Hover a row to see what lands on the counter. Everything is made to order — nothing
              sits under a heat lamp waiting for you.
            </p>
          </Reveal>
        </div>

        {/* tabs */}
        <div role="tablist" aria-label="Menu sections" className="mt-8 flex flex-wrap gap-2">
          {MENU.map((g, i) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={tab === i}
              aria-controls={`panel-${g.id}`}
              onClick={() => setTab(i)}
              className={`relative rounded-full px-5 py-3 text-[0.9rem] font-semibold tracking-tight transition-colors duration-300 ${
                tab === i ? "text-cream" : "text-ink/65 hover:text-ink"
              }`}
            >
              {tab === i && (
                <motion.span
                  layoutId="menu-tab"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                />
              )}
              <span className="relative z-10">{g.label}</span>
              <span className={`relative z-10 ml-2 num text-[0.78rem] ${tab === i ? "text-vermilion-light" : "text-taupe"}`}>
                {g.items.length}
              </span>
            </button>
          ))}
        </div>

        {/* rows */}
        <div
          role="tabpanel"
          id={`panel-${group.id}`}
          onPointerMove={onMove}
          onPointerLeave={() => setHover(null)}
          className="mt-9"
        >
          <AnimatePresence mode="wait">
            <motion.ul
              key={group.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 0.68, 0.24, 1] }}
              className="grid grid-cols-1 gap-x-14 lg:grid-cols-2"
            >
              {group.items.map((it, i) => (
                <motion.li
                  key={it.name}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.04 + i * 0.045, ease: [0.22, 0.68, 0.24, 1] }}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    setHover({ ...clamp(e.clientX, e.clientY), img: it.img, name: it.name });
                  }}
                  className="group/row relative -mx-3 cursor-default rounded-lg px-3 py-4 transition-colors duration-300 hover:bg-cream"
                >
                  <div className="flex items-baseline gap-3">
                    <div className="min-w-0 shrink">
                      <p className="font-display text-[1.12rem] font-bold tracking-[-0.01em] text-ink transition-colors duration-300 group-hover/row:text-vermilion-dark sm:text-[1.22rem]">
                        {it.name}
                      </p>
                      {it.note && (
                        <p className="mt-1 text-[0.83rem] leading-snug text-taupe transition-colors duration-300 group-hover/row:text-ink/65">
                          {it.note}
                        </p>
                      )}
                    </div>
                    <span
                      className="dot-leader mx-1 h-[7px] min-w-6 flex-1 self-center text-ink/30 transition-colors duration-300 group-hover/row:text-vermilion/55"
                      aria-hidden="true"
                    />
                    <span className="num shrink-0 font-display text-[1.25rem] font-extrabold tracking-tight text-vermilion transition-transform duration-300 group-hover/row:-translate-y-0.5 sm:text-[1.4rem]">
                      ₹{it.price}
                    </span>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-2xl border-t border-ink/15 pt-5 text-[0.85rem] leading-relaxed text-taupe">
            All prices inclusive of taxes. Kulhad deposit ₹0 — the clay goes back to the earth, not to your bill.
            Jain / no-onion-no-garlic versions available on request for every snack plate.
          </p>
        </Reveal>
      </div>

      {/* cursor-following product photograph */}
      <AnimatePresence>
        {hover && (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.86, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            exit={{ opacity: 0, scale: 0.9, rotate: 4 }}
            transition={{ duration: 0.24, ease: [0.22, 0.68, 0.24, 1] }}
            className="pointer-events-none fixed z-40 hidden lg:block"
            style={{
              left: hover.x + 26,
              top: hover.y - 118,
            }}
          >
            <div className="w-[186px] overflow-hidden rounded-2xl border border-white/40 shadow-[0_30px_60px_-28px_rgba(11,31,25,0.75)]">
              <img src={hover.img} alt="" loading="lazy" decoding="async" className="h-[140px] w-full object-cover" />
              <div className="bg-ink px-3.5 py-2.5">
                <p className="label text-[0.55rem] text-cream/60">On the counter</p>
                <p className="mt-1 truncate font-display text-[0.9rem] font-bold text-cream">{hover.name}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ------------------------------ promise ---------------------------- */

export function Promise() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-cream sm:py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-vermilion/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="csb-drift pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-ink-light/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <Eyebrow tone="cream">The Sutta Promise</Eyebrow>
            <h2 className="mt-6 max-w-[16ch] text-[clamp(2.2rem,5.5vw,3.8rem)] text-cream">
              Three things we will <span className="font-serif font-normal italic text-vermilion">not</span> cut.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-[0.98rem] leading-relaxed text-cream/65">
              Small shop, small margins, loud opinions about milk. This is the part of the business we protect
              first when the bills come in.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-cream/15 bg-cream/15 sm:grid-cols-3">
          {PROMISE.map((p) => (
            <Item key={p.title} className="bg-ink p-7 transition-colors duration-500 hover:bg-ink-mid sm:p-9">
              <p className="font-display text-[clamp(2.4rem,5vw,3.4rem)] font-extrabold leading-none tracking-[-0.04em] text-vermilion">
                {p.stat}
              </p>
              <p className="label mt-3 text-cream/65">{p.statLabel}</p>
              <h3 className="mt-7 text-[1.5rem] leading-[1.06] text-cream">{p.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-cream/70">{p.body}</p>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
