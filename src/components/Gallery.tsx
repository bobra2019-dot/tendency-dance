import { Camera } from "lucide-react";
import { GALLERY } from "../data";
import { Reveal, SectionTag } from "./ui";

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="scroll-mt-20 border-y border-line bg-coal py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionTag index="06" title="Галерея" />
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-4xl font-extrabold uppercase leading-none sm:text-6xl">
                Моменты
                <span className="text-outline-acid block">из зала</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="flex max-w-sm items-start gap-2 text-fog">
              <Camera className="mt-0.5 h-4 w-4 shrink-0 text-acid" />
              Тренировки, репетиции, концерты и баттлы — жизнь студии в
              кадрах.
            </p>
          </Reveal>
        </div>

        <div className="masonry mt-14">
          {GALLERY.map((g, i) => (
            <Reveal key={g.src} delay={(i % 4) * 0.08} y={30}>
              <figure className="group relative overflow-hidden rounded-2xl">
                <img
                  src={g.src}
                  alt={g.caption}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/85 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="translate-y-3 font-display text-sm font-bold uppercase tracking-wide transition-transform duration-500 group-hover:translate-y-0">
                    {g.caption}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
