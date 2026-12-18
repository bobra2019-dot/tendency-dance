import { ArrowUp } from "lucide-react";
import { PHONE, PHONE_HREF, VK_URL } from "../data";
import { VkIcon } from "./ui";

const NAV = [
  { href: "#about", label: "О студии" },
  { href: "#styles", label: "Направления" },
  { href: "#schedule", label: "Расписание" },
  { href: "#trainers", label: "Тренеры" },
  { href: "#pricing", label: "Цены" },
  { href: "#contacts", label: "Контакты" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-coal">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="font-display text-2xl font-extrabold uppercase">
              Tendency <span className="text-acid">Dance</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-fog">
              Школа танцев, где каждый находит свой ритм. Приходи на
              бесплатное пробное занятие — дальше музыка сделает остальное.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={VK_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Группа VK"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-all duration-300 hover:border-acid hover:bg-acid hover:text-ink"
              >
                <VkIcon className="h-5 w-5" />
              </a>
              <a
                href={PHONE_HREF}
                aria-label="Позвонить"
                className="flex h-11 items-center rounded-full border border-line px-5 text-sm font-bold transition-all duration-300 hover:border-acid hover:bg-acid hover:text-ink"
              >
                {PHONE}
              </a>
            </div>
          </div>

          <nav className="grid grid-cols-2 gap-x-16 gap-y-3">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-semibold text-fog transition-colors hover:text-acid"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <a
            href="#top"
            className="group flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-300 hover:border-acid hover:bg-acid hover:text-ink"
            aria-label="Наверх"
          >
            <ArrowUp className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1" />
          </a>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-xs text-fog/70 sm:flex-row">
          <p>© {new Date().getFullYear()} TENDENCY DANCE. Все права защищены.</p>
          <p className="font-display uppercase tracking-[0.3em]">
            Сделано с любовью к движению
          </p>
        </div>
      </div>
    </footer>
  );
}
