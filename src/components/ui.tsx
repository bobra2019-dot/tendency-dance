import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "../utils/cn";

export const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 44,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionTag({ index, title }: { index: string; title: string }) {
  return (
    <Reveal>
      <div className="flex items-center gap-4">
        <span className="font-display text-xs font-semibold tracking-[0.3em] text-acid">
          {index}
        </span>
        <span className="h-px w-12 bg-acid/60" />
        <span className="text-xs font-bold uppercase tracking-[0.35em] text-fog">
          {title}
        </span>
      </div>
    </Reveal>
  );
}

export function Counter({
  to,
  suffix = "",
  className,
}: {
  to: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix]);

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  );
}

export function Marquee({
  items,
  className,
  slow = false,
  outline = false,
}: {
  items: string[];
  className?: string;
  slow?: boolean;
  outline?: boolean;
}) {
  const row = [...items, ...items];
  return (
    <div className={cn("overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max items-center gap-8 pr-8",
          slow ? "animate-marquee-slow" : "animate-marquee"
        )}
      >
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span
              className={cn(
                "font-display text-2xl font-bold uppercase tracking-wide whitespace-nowrap sm:text-4xl",
                outline ? "text-outline" : "text-cream"
              )}
            >
              {item}
            </span>
            <span className="text-acid text-xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function VkIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M13.16 17.83c-5.56 0-8.66-3.83-8.75-10.2h2.72c.08 4.66 2.12 6.66 3.74 7.1V7.63h2.56v4.05c1.6-.2 3.2-2.03 3.78-4.05h2.55c-.32 1.83-1.64 3.36-2.7 4.18 1.06.66 2.93 2.1 3.56 6.02h-2.83c-.5-2.42-1.76-3.83-3.36-4.1v4.1h-.27Z" />
    </svg>
  );
}
