import { Check, Sparkles } from "lucide-react";
import { PLANS } from "../data";
import { Reveal, SectionTag } from "./ui";
import { cn } from "../utils/cn";

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="text-center">
          <div className="flex justify-center">
            <SectionTag index="05" title="Абонементы" />
          </div>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display text-4xl font-extrabold uppercase leading-none sm:text-6xl">
              Цены без
              <span className="text-outline block">звёздочек</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-5 max-w-md text-fog">
              Начни с бесплатного пробного — и решай, какой формат тебе по
              душе. Никаких скрытых платежей.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.12} y={40} className="h-full">
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border p-8 transition-transform duration-500 hover:-translate-y-2",
                  p.featured
                    ? "border-acid bg-acid text-ink shadow-[0_0_80px_-20px_rgba(215,246,81,0.45)]"
                    : "border-line bg-coal"
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide text-acid">
                    <Sparkles className="h-3.5 w-3.5" />
                    Выбор учеников
                  </span>
                )}
                <h3
                  className={cn(
                    "font-display text-sm font-bold uppercase tracking-[0.3em]",
                    p.featured ? "text-ink/70" : "text-fog"
                  )}
                >
                  {p.name}
                </h3>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
                    {p.price}
                  </span>
                </div>
                <p
                  className={cn(
                    "mt-2 text-sm font-semibold",
                    p.featured ? "text-ink/70" : "text-fog"
                  )}
                >
                  {p.per}
                </p>
                <ul className="mt-8 flex flex-1 flex-col gap-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm font-medium">
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          p.featured ? "bg-ink text-acid" : "bg-acid/15 text-acid"
                        )}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contacts"
                  className={cn(
                    "mt-9 rounded-full py-4 text-center font-display text-sm font-bold uppercase transition-all duration-300",
                    p.featured
                      ? "bg-ink text-cream hover:scale-[1.03]"
                      : "border border-line text-cream hover:border-acid hover:bg-acid hover:text-ink"
                  )}
                >
                  {p.cta}
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-10 text-center text-sm text-fog">
            Студентам и школьникам — скидка 15% по студенческому билету.
            Семейный абонемент на двоих — минус 20%.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
