import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Play } from "lucide-react";
import { useRef } from "react";
import { IMAGES } from "../data";
import { EASE, Counter } from "./ui";

const STATS = [
  { value: 12, suffix: "+", label: "лет на сцене" },
  { value: 2500, suffix: "+", label: "учеников" },
  { value: 8, suffix: "", label: "направлений" },
  { value: 15, suffix: "", label: "тренеров" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden"
    >
      {/* Video background */}
      <motion.div style={{ y: videoY }} className="absolute inset-0 scale-110">
        <video
          className="h-full w-full object-cover"
          src={IMAGES.heroVideo}
          poster={IMAGES.heroPoster}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/45 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-ink/40" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: titleY, opacity: fade }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 pb-10 pt-32 sm:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="flex h-2 w-2 animate-pulse rounded-full bg-acid" />
          <span className="text-xs font-bold uppercase tracking-[0.35em] text-cream/80 sm:text-sm">
            Школа танцев · набор открыт
          </span>
        </motion.div>

        <h1 className="font-display font-extrabold uppercase leading-[0.92] tracking-tight">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: EASE }}
              className="block text-[13.5vw] text-cream sm:text-[11vw] lg:text-[9.5rem]"
            >
              Tendency
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.45, ease: EASE }}
              className="text-outline block text-[13.5vw] sm:text-[11vw] lg:text-[9.5rem]"
            >
              Dance
            </motion.span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: EASE }}
            className="max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg"
          >
            Научим танцевать с нуля — хип-хоп, контемп, хилс, джаз-фанк и ещё
            четыре направления. Один зал, лучшие тренеры и команда, в которую
            влюбляются с первого занятия.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8, ease: EASE }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#contacts"
              className="group flex items-center gap-2 rounded-full bg-acid px-7 py-4 font-display text-sm font-bold uppercase text-ink transition-transform duration-300 hover:scale-105"
            >
              Пробное занятие — 0 ₽
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
            </a>
            <a
              href="#styles"
              className="group flex items-center gap-3 rounded-full border border-cream/30 px-6 py-4 text-sm font-bold uppercase tracking-wide text-cream backdrop-blur-sm transition-colors duration-300 hover:border-acid hover:text-acid"
            >
              <Play className="h-4 w-4 fill-current" />
              Направления
            </a>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-cream/15 bg-cream/15 backdrop-blur-md sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-ink/60 px-5 py-5">
              <Counter
                to={s.value}
                suffix={s.suffix}
                className="font-display text-3xl font-extrabold text-acid sm:text-4xl"
              />
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-cream/60">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-3 text-cream/50 transition-colors hover:text-acid xl:flex"
        aria-label="Листайте вниз"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.4em] [writing-mode:vertical-lr]">
          листай вниз
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
