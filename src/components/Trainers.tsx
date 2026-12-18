import { Quote } from "lucide-react";
import { TRAINERS } from "../data";
import { Reveal, SectionTag } from "./ui";

export default function Trainers() {
  return (
    <section
      id="trainers"
      className="scroll-mt-20 border-y border-line bg-coal py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionTag index="04" title="Команда" />
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-4xl font-extrabold uppercase leading-none sm:text-6xl">
                Твои
                <span className="text-outline-acid block">тренеры</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-fog">
              Профессиональные танцовщики и педагоги, которые ставят номера на
              сцену и доводят до результата каждого ученика.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TRAINERS.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.1} y={36}>
              <article className="group relative overflow-hidden rounded-3xl bg-smoke">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={t.image}
                    alt={t.name}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-ink/60 px-3 py-1.5 text-xs font-bold text-acid backdrop-blur-sm">
                    {t.exp}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-2xl font-bold uppercase">
                      {t.name}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {t.styles.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-cream/25 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-cream/85"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr]">
                  <div className="overflow-hidden">
                    <p className="flex items-start gap-3 px-6 pb-6 pt-4 text-sm leading-relaxed text-fog">
                      <Quote className="mt-0.5 h-4 w-4 shrink-0 text-acid" />
                      <span className="font-serif text-base italic text-cream/85">
                        {t.quote}
                      </span>
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
