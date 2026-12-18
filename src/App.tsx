import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Styles from "./components/Styles";
import Schedule from "./components/Schedule";
import Trainers from "./components/Trainers";
import Pricing from "./components/Pricing";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Faq from "./components/Faq";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import { Marquee, EASE } from "./components/ui";

const MARQUEE_ITEMS = [
  "Hip-Hop",
  "Contemporary",
  "Heels",
  "Jazz-Funk",
  "Breaking",
  "K-Pop",
  "Балет",
  "Стретчинг",
];

function Preloader() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf: number;
    const tick = (t: number) => {
      const p = Math.min((t - start) / 1100, 1);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <motion.div
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: EASE }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="text-center"
      >
        <p className="font-display text-3xl font-extrabold uppercase sm:text-5xl">
          Tendency <span className="text-acid">Dance</span>
        </p>
        <p className="mt-3 text-xs font-bold uppercase tracking-[0.4em] text-fog">
          школа танцев
        </p>
      </motion.div>
      <div className="mt-10 h-px w-56 overflow-hidden bg-line">
        <motion.div
          className="h-full bg-acid"
          style={{ width: `${count}%` }}
        />
      </div>
      <p className="mt-4 font-display text-sm font-bold text-acid">{count}%</p>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="grain relative min-h-screen bg-ink font-body text-cream antialiased">
      <AnimatePresence>{loading && <Preloader key="preloader" />}</AnimatePresence>

      <Navbar />

      <main>
        <Hero />

        <div className="border-y border-line bg-ink py-6">
          <Marquee items={MARQUEE_ITEMS} />
        </div>

        <About />

        <Styles />

        <Schedule />

        <Trainers />

        <Pricing />

        <div className="overflow-hidden border-y border-line bg-acid py-5">
          <Marquee items={["Пробное занятие", "0 рублей", "Запишись сейчас"]} slow />
        </div>

        <Gallery />

        <Reviews />

        <Faq />

        <Contacts />
      </main>

      <Footer />
    </div>
  );
}
