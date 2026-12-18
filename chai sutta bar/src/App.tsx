import { motion, useScroll, useSpring } from "framer-motion";
import { Cta, Faq, Footer, Testimonials } from "./components/Bottom";
import { Features, Menu, Promise } from "./components/Middle";
import { Hero, Nav, Proof } from "./components/Top";
import { BRAND } from "./lib/data";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-vermilion"
    />
  );
}

function WhatsAppFab() {
  return (
    <a
      href={BRAND.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 right-5 z-50 flex h-14 items-center gap-3 rounded-full bg-vermilion px-4 text-cream shadow-[0_18px_40px_-14px_rgba(228,71,28,0.75)] transition-all duration-300 hover:-translate-y-1 hover:bg-vermilion-dark sm:hidden"
      aria-label="Order on WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.8c0 1.9.5 3.7 1.5 5.3L2 22l5.1-1.6a9.9 9.9 0 0 0 4.9 1.3c5.4 0 9.8-4.4 9.8-9.8S17.5 2 12.04 2Zm5.7 14c-.2.7-1.3 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.2-.2-1.3-1.7-1.3-3.3 0-1.6.8-2.3 1.1-2.7.3-.3.6-.4.9-.4h.6c.2 0 .5-.1.7.5.3.7.9 2.3 1 2.5.1.2.1.4 0 .6-.1.2-.2.4-.3.6-.2.2-.4.5-.6.7-.2.2-.4.4-.2.8.2.4 1 1.6 2.1 2.6 1.4 1.2 2.6 1.6 3 1.8.4.2.6.1.8-.1.2-.2.9-1 1.1-1.4.2-.4.5-.3.8-.2.3.1 2 .9 2.3 1.1.3.2.6.3.7.5.1.1.1.7-.1 1.3Z" />
      </svg>
      <span className="max-w-0 overflow-hidden whitespace-nowrap font-display text-[0.92rem] font-bold transition-all duration-400 group-hover:max-w-[9rem] group-hover:pr-1">
        Order chai
      </span>
    </a>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-cream text-ink antialiased">
      <a
        href="#menu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream"
      >
        Skip to menu
      </a>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Proof />
        <Features />
        <Menu />
        <Promise />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
