import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Users, BarChart3 } from "lucide-react";
import { STYLES } from "../data";
import { Reveal, SectionTag, EASE } from "./ui";
import { cn } from "../utils/cn";

export default function Styles() {
  const [active, setActive] = useState(0);
  const current = STYLES[active];

  return (
    <section
      id="styles"
      className="relative scroll-mt-20 border-y border-line bg-coal py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionTag index="02" title="Направления" />
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-4xl font-extrabold uppercase leading-none sm:text-6xl">
                Выбери свой
                <span className="text-outline-acid block">стиль</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-fog">
              Восемь направлений для детей и взрослых. Наведи курсор на стиль —
              и посмотри, что тебя ждёт в зале.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          {/* List */}
          <div>
            {STYLES.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.05} y={20}>
                <button
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={cn(
                    "group flex w-full items-center justify-between gap-4 border-b border-line py-5 text-left transition-all duration-300 sm:py-6",
                    i === 0 && "border-t",
                    active === i ? "pl-2 sm:pl-4" : "pl-0"
                  )}
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={cn(
                        "font-display text-xs font-bold transition-colors",
                        active === i ? "text-acid" : "text-fog/60"
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "font-display text-2xl font-bold uppercase transition-all duration-300 sm:text-4xl",
                        active === i
                          ? "translate-x-1 text-acid"
                          : "text-cream group-hover:text-cream/80"
                      )}
                    >
                      {s.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="hidden text-xs font-bold uppercase tracking-widest text-fog sm:block">
                      {s.age}
                    </span>
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300",
                        active === i
                          ? "rotate-45 border-acid bg-acid text-ink"
                          : "border-line text-fog"
                      )}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          {/* Preview panel */}
          <div className="relative hidden lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                <AnimatePresence mode="popLayout">
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.name}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      <p className="font-display text-sm font-bold uppercase tracking-[0.3em] text-acid">
                        {current.en}
                      </p>
                      <p className="mt-3 leading-relaxed text-cream/85">
                        {current.desc}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        <span className="flex items-center gap-1.5 rounded-full border border-cream/25 px-3 py-1.5 text-xs font-bold">
                          <Users className="h-3.5 w-3.5 text-acid" />
                          Возраст {current.age}
                        </span>
                        <span className="flex items-center gap-1.5 rounded-full border border-cream/25 px-3 py-1.5 text-xs font-bold">
                          <BarChart3 className="h-3.5 w-3.5 text-acid" />
                          {current.level}
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:hidden">
          {STYLES.map((s) => (
            <Reveal key={s.id} y={24}>
              <div className="group relative overflow-hidden rounded-2xl">
                <img
                  src={s.image}
                  alt={s.name}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold uppercase">
                      {s.name}
                    </h3>
                    <span className="rounded-full bg-acid px-2.5 py-1 text-[11px] font-extrabold text-ink">
                      {s.age}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm text-cream/75">
                    {s.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
