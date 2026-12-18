import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ } from "../data";
import { Reveal, SectionTag, EASE } from "./ui";
import { cn } from "../utils/cn";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-y border-line bg-coal py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionTag index="08" title="Вопросы" />
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-4xl font-extrabold uppercase leading-none sm:text-5xl">
                Спрашивали?
                <span className="text-outline-acid block">Отвечаем</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-sm text-fog">
                Не нашёл ответ? Напиши нам в VK — отвечаем быстро и по делу.
              </p>
            </Reveal>
          </div>

          <div>
            {FAQ.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={i * 0.06} y={20}>
                  <div className="border-b border-line first:border-t">
                    <button
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span
                        className={cn(
                          "font-display text-base font-bold transition-colors sm:text-lg",
                          isOpen ? "text-acid" : "text-cream"
                        )}
                      >
                        {f.q}
                      </span>
                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-400",
                          isOpen
                            ? "rotate-45 border-acid bg-acid text-ink"
                            : "border-line text-fog"
                        )}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-7 leading-relaxed text-fog">
                            {f.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
