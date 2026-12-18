import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
} from "lucide-react";
import { IMAGES, PHONE, PHONE_HREF, ADDRESS, VK_URL, STYLES } from "../data";
import { Reveal, SectionTag, VkIcon } from "./ui";

const CONTACTS = [
  {
    icon: MapPin,
    label: "Адрес",
    value: ADDRESS,
    href: undefined as string | undefined,
  },
  {
    icon: Phone,
    label: "Телефон",
    value: PHONE,
    href: PHONE_HREF,
  },
  {
    icon: Clock,
    label: "Часы работы",
    value: "Ежедневно 11:00 — 22:00",
    href: undefined,
  },
];

export default function Contacts() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [style, setStyle] = useState(STYLES[0].name);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSent(true);
  };

  return (
    <section id="contacts" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.cta}
          alt=""
          className="h-full w-full object-cover opacity-25"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left */}
          <div>
            <SectionTag index="09" title="Запись" />
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-display text-4xl font-extrabold uppercase leading-[1.05] sm:text-6xl">
                Твоё первое занятие —{" "}
                <span className="font-serif italic normal-case text-acid">
                  бесплатно
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md leading-relaxed text-cream/70">
                Оставь заявку — перезвоним в течение часа, подберём
                направление и удобное время. Дальше только музыка и ты.
              </p>
            </Reveal>

            <div className="mt-10 flex flex-col gap-4">
              {CONTACTS.map((c, i) => (
                <Reveal key={c.label} delay={0.25 + i * 0.08}>
                  <div className="flex items-center gap-4 rounded-2xl border border-line bg-ink/60 p-5 backdrop-blur-sm">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-acid/12 text-acid">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-fog">
                        {c.label}
                      </p>
                      {c.href ? (
                        <a
                          href={c.href}
                          className="font-display text-lg font-bold transition-colors hover:text-acid"
                        >
                          {c.value}
                        </a>
                      ) : (
                        <p className="font-display text-lg font-bold">{c.value}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}

              <Reveal delay={0.5}>
                <a
                  href={VK_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-acid/40 bg-acid/10 p-5 transition-all duration-300 hover:bg-acid hover:text-ink"
                >
                  <span className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-acid text-ink transition-colors group-hover:bg-ink group-hover:text-acid">
                      <VkIcon className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-widest opacity-70">
                        Мы в VK
                      </span>
                      <span className="font-display text-lg font-bold">
                        vk.ru/tendency_dance
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:rotate-45" />
                </a>
              </Reveal>
            </div>
          </div>

          {/* Form */}
          <Reveal delay={0.2} y={50}>
            <div className="rounded-3xl border border-line bg-ink/80 p-7 backdrop-blur-xl sm:p-10">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.15, type: "spring", stiffness: 200, damping: 14 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-acid text-ink"
                  >
                    <CheckCircle2 className="h-10 w-10" />
                  </motion.span>
                  <h3 className="mt-7 font-display text-2xl font-extrabold uppercase sm:text-3xl">
                    Заявка отправлена!
                  </h3>
                  <p className="mt-4 max-w-sm text-fog">
                    {name}, мы перезвоним на {phone} в ближайшее время и
                    запишем тебя на {style}. Готовься к музыке.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-8 rounded-full border border-line px-6 py-3 text-sm font-bold uppercase tracking-wide transition-colors hover:border-acid hover:text-acid"
                  >
                    Отправить ещё одну
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="flex flex-col gap-5">
                  <h3 className="font-display text-xl font-extrabold uppercase sm:text-2xl">
                    Записаться на пробное
                  </h3>
                  <label className="block">
                    <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-fog">
                      Твоё имя
                    </span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Как к тебе обращаться?"
                      className="w-full rounded-xl border border-line bg-smoke px-5 py-4 text-cream outline-none transition-colors placeholder:text-fog/60 focus:border-acid"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-fog">
                      Телефон
                    </span>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      type="tel"
                      placeholder="+7 (___) ___-__-__"
                      className="w-full rounded-xl border border-line bg-smoke px-5 py-4 text-cream outline-none transition-colors placeholder:text-fog/60 focus:border-acid"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-fog">
                      Направление
                    </span>
                    <select
                      value={style}
                      onChange={(e) => setStyle(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-line bg-smoke px-5 py-4 text-cream outline-none transition-colors focus:border-acid"
                    >
                      {STYLES.map((s) => (
                        <option key={s.id} value={s.name} className="bg-smoke">
                          {s.name}
                        </option>
                      ))}
                      <option value="Пока не знаю" className="bg-smoke">
                        Пока не знаю — помогите выбрать
                      </option>
                    </select>
                  </label>
                  <button
                    type="submit"
                    className="group mt-2 flex items-center justify-center gap-2 rounded-full bg-acid py-4 font-display text-sm font-extrabold uppercase text-ink transition-transform duration-300 hover:scale-[1.02]"
                  >
                    Записаться бесплатно
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
                  </button>
                  <p className="text-center text-xs leading-relaxed text-fog/80">
                    Нажимая кнопку, ты соглашаешься с политикой обработки
                    персональных данных.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
