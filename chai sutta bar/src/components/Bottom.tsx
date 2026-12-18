import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { BRAND, FAQS, HOURS, TESTIMONIALS } from "../lib/data";
import { Eyebrow, GhostButton, Item, Logo, PrimaryButton, Reveal, Stagger } from "./ui";

/* --------------------------- testimonials -------------------------- */

export function Testimonials() {
  return (
    <section id="stories" className="relative scroll-mt-24 overflow-hidden py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <Eyebrow>Regulars, not influencers</Eyebrow>
            <h2 className="mt-6 max-w-[14ch] text-[clamp(2.2rem,5.5vw,3.8rem)]">
              What the counter <span className="font-serif font-normal italic text-vermilion">hears</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full border border-ink/20 px-5 py-3 text-[0.9rem] font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-cream"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
              </svg>
              Tag {BRAND.instagramHandle}
            </a>
          </Reveal>
        </div>

        <Stagger className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-5">
          {TESTIMONIALS.map((t, i) => (
            <Item
              key={t.name}
              className={i === 1 ? "md:mt-10" : i === 2 ? "md:mt-4" : ""}
            >
              <figure
                className={`group relative flex h-full flex-col justify-between rounded-[22px] border border-ink/12 bg-[#FFFCF5] p-7 shadow-[0_24px_50px_-38px_rgba(14,43,34,0.7)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_34px_60px_-34px_rgba(14,43,34,0.55)] sm:p-8 ${
                  i === 0 ? "-rotate-[1.1deg]" : i === 1 ? "rotate-[0.8deg]" : "-rotate-[0.6deg]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-4 left-8 h-8 w-24 rounded-sm bg-vermilion/85 shadow-sm"
                  style={{ clipPath: "polygon(3% 12%, 97% 0%, 100% 88%, 0% 100%)" }}
                />
                <blockquote className="font-serif text-[1.24rem] italic leading-[1.42] text-ink sm:text-[1.32rem]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-7 border-t border-ink/12 pt-5">
                  <span className="label text-vermilion-dark">{t.tag}</span>
                  <p className="mt-2.5 font-display text-[1.05rem] font-extrabold tracking-tight text-ink">{t.name}</p>
                  <p className="mt-1 text-[0.85rem] text-taupe">{t.role}</p>
                </figcaption>
              </figure>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* -------------------------------- faq ------------------------------ */

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative bg-cream-2 py-16 sm:py-20 lg:py-28">
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-25 mix-blend-multiply" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow>Before you ask</Eyebrow>
              <h2 className="mt-6 text-[clamp(2.1rem,4vw,3.2rem)]">
                Questions,
                <br />
                <span className="font-serif font-normal italic text-vermilion">answered.</span>
              </h2>
              <p className="mt-6 max-w-sm text-[0.97rem] leading-relaxed text-ink/70">
                Still stuck? Message us — a human on the counter replies, usually within a couple of minutes
                during opening hours.
              </p>
              <div className="mt-7">
                <GhostButton href={BRAND.whatsapp}>Ask on WhatsApp</GhostButton>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Stagger gap={0.06} className="border-t border-ink/15">
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <Item key={f.q} className="border-b border-ink/15">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        className="group flex w-full items-start gap-5 py-6 text-left transition-colors duration-300 hover:text-vermilion-dark"
                      >
                        <span className="label num mt-2 shrink-0 text-taupe transition-colors group-hover:text-vermilion-dark">
                          0{i + 1}
                        </span>
                        <span className="flex-1 font-display text-[1.15rem] font-bold leading-snug tracking-[-0.01em] sm:text-[1.32rem]">
                          {f.q}
                        </span>
                        <span
                          className={`relative mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-400 ${
                            isOpen ? "rotate-45 border-vermilion bg-vermilion text-cream" : "border-ink/25 text-ink"
                          }`}
                          aria-hidden="true"
                        >
                          <svg viewBox="0 0 14 14" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M7 1.5v11M1.5 7h11" strokeLinecap="round" />
                          </svg>
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="body"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.42, ease: [0.22, 0.68, 0.24, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-[62ch] pb-7 pl-10 pr-4 text-[0.97rem] leading-relaxed text-ink/70 sm:pr-10">
                            {f.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Item>
                );
              })}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- cta ------------------------------- */

export function Cta() {
  return (
    <section id="visit" className="relative scroll-mt-24 overflow-hidden bg-night text-cream">
      <img
        src="images/storefront.jpg"
        alt="The Chai Sutta Bar storefront in Keonjhar at night, warm light spilling onto the street"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
        style={{ objectPosition: "70% 50%" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-night via-night/90 to-night/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-night/70" />

      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-[46rem]">
          <Reveal>
            <Eyebrow tone="cream">Chhachhia Road · Keonjhar 758001</Eyebrow>
            <h2 className="mt-7 text-[clamp(2.5rem,7vw,5.2rem)] text-cream">
              Aaj shaam,
              <br />
              <span className="font-serif font-normal italic text-vermilion">ek kulhad?</span>
            </h2>
            <p className="mt-6 max-w-[36rem] text-[1.05rem] leading-relaxed text-cream/75">
              Seven in the morning to half past eleven at night, seven days a week. Send the order ahead and
              walk straight to the counter — or just show up and take the stool at the end.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <PrimaryButton href={BRAND.whatsapp}>Order on WhatsApp</PrimaryButton>
              <GhostButton href={BRAND.maps} tone="cream">
                Get directions
              </GhostButton>
              <GhostButton href={BRAND.phoneHref} tone="cream">
                {BRAND.phone}
              </GhostButton>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-12 grid grid-cols-1 gap-8 border-t border-cream/20 pt-8 sm:grid-cols-3">
              <div>
                <dt className="label text-vermilion-light">Address</dt>
                <dd className="mt-3 text-[0.95rem] leading-relaxed text-cream/80">
                  {BRAND.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="label text-vermilion-light">Today</dt>
                <dd className="num mt-3 text-[0.95rem] leading-relaxed text-cream/80">
                  7:00 AM – 11:30 PM
                  <span className="block text-cream/55">Friday &amp; Saturday till 12:00 AM</span>
                </dd>
              </div>
              <div>
                <dt className="label text-vermilion-light">Delivery</dt>
                <dd className="num mt-3 text-[0.95rem] leading-relaxed text-cream/80">
                  ₹20 within 4 km
                  <span className="block text-cream/55">Free above ₹250</span>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ footer ----------------------------- */

export function Footer() {
  return (
    <footer className="border-t border-ink/12 bg-cream">
      <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:py-18">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#top" className="flex items-center gap-3">
              <Logo className="h-10 w-10" />
              <span className="leading-none">
                <span className="block font-display text-[1.05rem] font-extrabold tracking-[-0.02em] text-ink">
                  CHAI SUTTA BAR
                </span>
                <span className="label mt-1.5 block text-[0.58rem] text-taupe">Keonjhar · Odisha</span>
              </span>
            </a>
            <p className="mt-6 max-w-xs text-[0.92rem] leading-relaxed text-ink/65">
              Part of Chai Sutta Bar — 650+ outlets across 390 cities and four countries, starting from a ₹3 lakh
              shop in Indore in 2016.
            </p>
            <div className="mt-6 flex gap-2.5">
              {[
                {
                  label: "Instagram",
                  href: BRAND.instagram,
                  path: "M12 2.2c3.2 0 3.6 0 4.8.07 1.2.06 1.8.25 2.2.42.6.22 1 .48 1.4.9.4.4.7.8.9 1.4.17.4.36 1 .42 2.2.07 1.2.07 1.6.07 4.8s0 3.6-.07 4.8c-.06 1.2-.25 1.8-.42 2.2-.22.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.17-1 .36-2.2.42-1.2.07-1.6.07-4.8.07s-3.6 0-4.8-.07c-1.2-.06-1.8-.25-2.2-.42-.6-.22-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.17-.4-.36-1-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.8c.06-1.2.25-1.8.42-2.2.22-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.17 1-.36 2.2-.42C8.4 2.2 8.8 2.2 12 2.2Zm0 3.2a6.6 6.6 0 1 0 0 13.2 6.6 6.6 0 0 0 0-13.2Zm0 10.9a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6Zm6.9-11.2a1.55 1.55 0 1 1-3.1 0 1.55 1.55 0 0 1 3.1 0Z",
                },
                {
                  label: "WhatsApp",
                  href: BRAND.whatsapp,
                  path: "M12.04 2C6.6 2 2.2 6.4 2.2 11.8c0 1.9.5 3.7 1.5 5.3L2 22l5.1-1.6a9.9 9.9 0 0 0 4.9 1.3c5.4 0 9.8-4.4 9.8-9.8S17.5 2 12.04 2Zm5.7 14c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.2-.2-1.3-1.7-1.3-3.3 0-1.6.8-2.3 1.1-2.7.3-.3.6-.4.9-.4h.6c.2 0 .5-.1.7.5.3.7.9 2.3 1 2.5.1.2.1.4 0 .6-.1.2-.2.4-.3.6-.2.2-.4.5-.6.7-.2.2-.4.4-.2.8.2.4 1 1.6 2.1 2.6 1.4 1.2 2.6 1.6 3 1.8.4.2.6.1.8-.1.2-.2.9-1 1.1-1.4.2-.4.5-.3.8-.2.3.1 2 .9 2.3 1.1.3.2.6.3.7.5.1.1.1.7-.1 1.3Z",
                },
                {
                  label: "Call",
                  href: BRAND.phoneHref,
                  path: "M6.6 3h-.9A2.7 2.7 0 0 0 3 5.7C3 13.6 10.4 21 18.3 21a2.7 2.7 0 0 0 2.7-2.7v-.9a1.4 1.4 0 0 0-1-1.3l-3.2-1a1.4 1.4 0 0 0-1.6.5l-.8 1a12.6 12.6 0 0 1-5.7-5.7l1-.8a1.4 1.4 0 0 0 .5-1.6l-1-3.2a1.4 1.4 0 0 0-1.3-1Z",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/18 text-ink/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-vermilion hover:bg-vermilion hover:text-cream"
                >
                  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <nav className="lg:col-span-2" aria-label="Footer">
            <p className="label text-taupe">Explore</p>
            <ul className="mt-5 space-y-3">
              {[
                ["Menu", "#menu"],
                ["Why us", "#why"],
                ["Stories", "#stories"],
                ["Visit", "#visit"],
              ].map(([l, h]) => (
                <li key={l}>
                  <a
                    href={h}
                    className="text-[0.93rem] text-ink/70 transition-colors duration-300 hover:text-vermilion-dark"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="label text-taupe">Opening hours</p>
            <table className="mt-5 w-full">
              <caption className="sr-only">Opening hours for Chai Sutta Bar Keonjhar</caption>
              <tbody>
                {HOURS.map((h) => (
                  <tr key={h.day} className="border-b border-ink/10 last:border-0">
                    <th scope="row" className="py-2.5 pr-3 text-left text-[0.9rem] font-medium text-ink/75">
                      {h.day}
                    </th>
                    <td className="num py-2.5 text-right text-[0.9rem] text-ink/85">{h.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="lg:col-span-3">
            <p className="label text-taupe">Find us</p>
            <address className="mt-5 not-italic text-[0.93rem] leading-relaxed text-ink/70">
              {BRAND.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <a
              href={BRAND.phoneHref}
              className="num mt-4 block font-display text-[1.35rem] font-extrabold tracking-tight text-ink transition-colors hover:text-vermilion-dark"
            >
              {BRAND.phone}
            </a>
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-[0.93rem] text-ink/70 underline decoration-ink/25 underline-offset-4 transition-colors hover:text-vermilion-dark hover:decoration-vermilion-dark"
            >
              {BRAND.instagramHandle}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-ink/12 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.82rem] text-taupe">
            © {new Date().getFullYear()} Chai Sutta Bar, Keonjhar. An independently operated CSB outlet.
          </p>
          <p className="label text-[0.58rem] text-taupe">Made with mitti, doodh &amp; chai patti</p>
        </div>
      </div>
    </footer>
  );
}
