import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { IMAGES } from "../data";
import { Reveal, SectionTag, Counter, EASE } from "./ui";

const MANIFESTO =
  "Танец — это не про шаги. Это про то, как ты чувствуешь музыку, своё тело и себя. Мы создаём пространство, где можно быть любым — и где каждый находит свой ритм.";

function ManifestoText() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.35"],
  });
  const words = MANIFESTO.split(" ");

  return (
    <p
      ref={ref}
      className="font-display text-[clamp(1.5rem,4vw,3.2rem)] font-semibold leading-[1.25] tracking-tight"
    >
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const isAccent = ["ритм.", "музыку,", "себя."].includes(children);
  return (
    <motion.span
      style={{ opacity }}
      className={isAccent ? "font-serif italic text-acid" : undefined}
    >
      {children}{" "}
    </motion.span>
  );
}

export default function About() {
  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <SectionTag index="01" title="О студии" />

        <div className="mt-12">
          <ManifestoText />
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Collage */}
          <div ref={imgRef} className="relative h-[420px] sm:h-[520px]">
            <motion.div
              style={{ y: y1 }}
              className="absolute left-0 top-0 w-[62%] overflow-hidden rounded-2xl"
            >
              <img
                src={IMAGES.about1}
                alt="Группа танцует в студии"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </motion.div>
            <motion.div
              style={{ y: y2 }}
              className="absolute bottom-0 right-0 w-[52%] overflow-hidden rounded-2xl border-4 border-ink"
            >
              <img
                src={IMAGES.about2}
                alt="Тренировка в современном зале"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
              className="absolute -bottom-6 left-6 w-[38%] overflow-hidden rounded-2xl border-4 border-ink sm:left-10"
            >
              <img
                src={IMAGES.about3}
                alt="Репетиция танца"
                className="aspect-square w-full object-cover"
                loading="lazy"
              />
            </motion.div>
            <div className="absolute -top-4 right-4 flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
              <svg viewBox="0 0 100 100" className="animate-spin-slow h-full w-full">
                <defs>
                  <path id="circlePath" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
                </defs>
                <text className="fill-acid font-display text-[10.5px] font-bold uppercase tracking-[0.22em]">
                  <textPath href="#circlePath">
                    tendency dance · tendency dance ·
                  </textPath>
                </text>
              </svg>
              <span className="absolute text-2xl text-acid">✦</span>
            </div>
          </div>

          {/* Text + facts */}
          <div className="flex flex-col justify-center">
            <Reveal>
              <h2 className="font-display text-3xl font-bold uppercase leading-tight sm:text-4xl">
                Мы не учим «правильно» —{" "}
                <span className="font-serif italic normal-case text-acid">
                  мы учим по-настоящему
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 leading-relaxed text-fog">
                TENDENCY DANCE — это школа, где за 12 лет научились танцевать
                более 2500 человек. У нас нет «слишком поздно» и «не моё» — есть
                группы с нуля, где тренер доводит до результата каждого, и
                профи-группы для тех, кто хочет сцену, баттлы и конкурсы.
              </p>
              <p className="mt-4 leading-relaxed text-fog">
                Светлый зал с зеркалами, профессиональный звук, тёплая команда
                и комьюнити, которое поддержит на любом этапе. Приходи — и
                найди свой ритм.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8">
              {[
                { v: 98, s: "%", l: "доходят до результата" },
                { v: 40, s: "+", l: "групп в неделю" },
                { v: 300, s: "м²", l: "танцевального зала" },
              ].map((f) => (
                <div key={f.l}>
                  <Counter
                    to={f.v}
                    suffix={f.s}
                    className="font-display text-3xl font-extrabold text-cream sm:text-4xl"
                  />
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-fog">
                    {f.l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
