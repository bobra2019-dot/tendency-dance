import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Flame, ArrowUpRight } from "lucide-react";
import { SCHEDULE } from "../data";
import { Reveal, SectionTag, EASE } from "./ui";
import { cn } from "../utils/cn";

const DAYS = Object.keys(SCHEDULE);

export default function Schedule() {
  const [day, setDay] = useState("Пн");
  const slots = SCHEDULE[day];

  return (
    <section id="schedule" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionTag index="03" title="Расписание" />
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-4xl font-extrabold uppercase leading-none sm:text-6xl">
                Неделя
                <span className="text-outline block">танцев</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="flex max-w-sm items-start gap-2 text-fog">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-acid" />
              Занятия проходят ежедневно с 11:00 до 22:00. Выбери день — и
              бронируй место в группе.
            </p>
          </Reveal>
        </div>

        {/* Day tabs */}
        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-wrap gap-2">
            {DAYS.map((d) => (
              <button
                key={d}
                onClick={() => setDay(d)}
                className={cn(
                  "relative rounded-full px-5 py-3 font-display text-sm font-bold uppercase transition-colors duration-300 sm:px-7",
                  day === d ? "text-ink" : "text-cream/60 hover:text-cream"
                )}
              >
                {day === d && (
                  <motion.span
                    layoutId="day-pill"
                    className="absolute inset-0 rounded-full bg-acid"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{d}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* Slots */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-line">
          <AnimatePresence mode="wait">
            <motion.div
              key={day}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              {slots.map((s, i) => (
                <div
                  key={i}
                  className={cn(
                    "group grid grid-cols-1 items-center gap-3 border-b border-line px-5 py-5 transition-colors duration-300 last:border-b-0 hover:bg-smoke sm:grid-cols-[90px_1fr_auto_auto_auto] sm:gap-6 sm:px-8",
                  )}
                >
                  <span className="font-display text-xl font-extrabold text-acid">
                    {s.time}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold uppercase sm:text-xl">
                      {s.style}
                    </h3>
                    <p className="mt-0.5 text-sm text-fog">
                      {s.trainer} · {s.level}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold",
                      s.spots <= 3
                        ? "bg-red-500/15 text-red-400"
                        : "bg-acid/10 text-acid"
                    )}
                  >
                    <Flame className="h-3.5 w-3.5" />
                    {s.spots <= 3
                      ? `осталось ${s.spots} места`
                      : `${s.spots} мест`}
                  </span>
                  <a
                    href="#contacts"
                    className="flex w-fit items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-extrabold uppercase tracking-wide transition-all duration-300 hover:border-acid hover:bg-acid hover:text-ink"
                  >
                    Записаться
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-6 text-sm text-fog">
            * Расписание может меняться в праздничные дни. Актуальную версию
            всегда можно уточнить в нашей группе VK.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
