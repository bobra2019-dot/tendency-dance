import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star, Quote } from "lucide-react";
import { REVIEWS } from "../data";
import { Reveal, SectionTag, EASE } from "./ui";
import { cn } from "../utils/cn";

export default function Reviews() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);

  const paginate = useCallback((d: number) => {
    setState(([i]) => [(i + d + REVIEWS.length) % REVIEWS.length, d]);
  }, []);

  useEffect(() => {
    const t = setInterval(() => paginate(1), 6000);
    return () => clearInterval(t);
  }, [paginate]);

  const review = REVIEWS[index];

  return (
    <section id="reviews" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionTag index="07" title="Отзывы" />
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-4xl font-extrabold uppercase leading-none sm:text-6xl">
                Говорят
                <span className="text-outline block">ученики</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-acid text-acid" />
                ))}
              </div>
              <span className="font-display text-lg font-bold">4.9</span>
              <span className="text-sm text-fog">· 320+ отзывов</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="relative mt-14 overflow-hidden rounded-3xl border border-line bg-coal px-6 py-12 sm:px-12 sm:py-16">
            <Quote className="absolute -right-4 -top-4 h-40 w-40 text-acid/8" />
            <div className="relative min-h-[220px] sm:min-h-[180px]">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.figure
                  key={index}
                  custom={dir}
                  initial={{ opacity: 0, x: dir >= 0 ? 60 : -60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir >= 0 ? -60 : 60 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <div className="flex gap-1">
                    {Array.from({ length: review.stars }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-acid text-acid" />
                    ))}
                  </div>
                  <blockquote className="mt-6 max-w-3xl font-serif text-2xl italic leading-snug text-cream sm:text-3xl">
                    «{review.text}»
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-acid font-display text-lg font-extrabold text-ink">
                      {review.name[0]}
                    </span>
                    <span>
                      <span className="block font-display text-base font-bold uppercase">
                        {review.name}
                      </span>
                      <span className="block text-sm text-fog">{review.role}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex items-center justify-between">
              <div className="flex gap-2">
                {REVIEWS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setState([i, i > index ? 1 : -1])}
                    aria-label={`Отзыв ${i + 1}`}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-500",
                      i === index ? "w-10 bg-acid" : "w-4 bg-line hover:bg-fog"
                    )}
                  />
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => paginate(-1)}
                  aria-label="Предыдущий отзыв"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-all duration-300 hover:border-acid hover:bg-acid hover:text-ink"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => paginate(1)}
                  aria-label="Следующий отзыв"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-all duration-300 hover:border-acid hover:bg-acid hover:text-ink"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
