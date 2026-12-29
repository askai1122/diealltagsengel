import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export const wrap = "mx-auto w-full max-w-7xl px-6 md:px-10";

export const unsplash = (id: string, width = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=72`;

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({
  children,
  className,
  tone = "clay",
}: {
  children: ReactNode;
  className?: string;
  tone?: "clay" | "gold" | "ivory";
}) {
  return (
    <p
      className={cn(
        "eyebrow flex items-center gap-4",
        tone === "clay" && "text-clay-deep",
        tone === "gold" && "text-gold",
        tone === "ivory" && "text-ivory/80",
        className,
      )}
    >
      <span className="h-px w-10 shrink-0 bg-current opacity-70" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

/** Italic terracotta accent word inside a serif headline. */
export function Accent({
  children,
  tone = "clay",
}: {
  children: ReactNode;
  tone?: "clay" | "gold";
}) {
  return (
    <em className={cn("font-display italic", tone === "clay" ? "text-clay" : "text-gold")}>
      {children}
    </em>
  );
}

/** Renders a headline and sets the given phrase in italic accent. */
export function AccentText({ text, phrase }: { text: string; phrase: string }) {
  const index = text.indexOf(phrase);
  if (index < 0 || !phrase) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <Accent>{phrase}</Accent>
      {text.slice(index + phrase.length)}
    </>
  );
}

export function Photo({
  src,
  alt,
  className,
  arch = false,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  arch?: boolean;
  priority?: boolean;
}) {
  return (
    <div className={cn("group/photo relative overflow-hidden bg-sand", arch && "arch", className)}>
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : {})}
        className="photo-warm absolute inset-0 size-full object-cover transition-transform duration-[1600ms] ease-out group-hover/photo:scale-[1.06]"
      />
    </div>
  );
}

/** Photo with a fine offset gold frame behind it. */
export function FramedPhoto({
  src,
  alt,
  className,
  arch = true,
  priority = false,
  frame = "left",
}: {
  src: string;
  alt: string;
  className?: string;
  arch?: boolean;
  priority?: boolean;
  frame?: "left" | "right";
}) {
  return (
    <div className={cn("relative", className)}>
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 border border-gold/70",
          arch && "arch",
          frame === "left" ? "-translate-x-4 -translate-y-4" : "translate-x-4 -translate-y-4",
        )}
      />
      <Photo src={src} alt={alt} arch={arch} priority={priority} className="size-full" />
    </div>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={cn("overflow-hidden border-y border-border py-5", className)}>
      <div className="marquee-track flex w-max items-center whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
            {row.map((item, i) => (
              <span key={i} className="flex items-center font-display text-2xl italic md:text-3xl">
                <span className="px-8">{item}</span>
                <span className="size-1.5 rounded-full bg-clay" aria-hidden />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function SectionNumber({ n, className }: { n: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "block font-display text-[5.5rem] font-light italic leading-none text-sage/60 md:text-[8rem]",
        className,
      )}
    >
      {n}
    </span>
  );
}

/** Arrow that slides on hover inside a Button. */
export function Arrow() {
  return (
    <ArrowRight
      aria-hidden
      className="transition-transform duration-500 ease-out group-hover/btn:translate-x-1.5"
    />
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-20 pt-40 md:pb-28 md:pt-52">
      <div className={cn(wrap, "grid gap-14 lg:grid-cols-12 lg:items-end")}>
        <div className="lg:col-span-7">
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-7 text-[2.9rem] md:text-7xl">{title}</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-xl text-lg text-muted-foreground md:text-xl">{intro}</p>
            {children ? <div className="mt-10 flex flex-wrap gap-4">{children}</div> : null}
          </Reveal>
        </div>
        <Reveal delay={0.2} className="lg:col-span-4 lg:col-start-9">
          <FramedPhoto
            src={image}
            alt={imageAlt}
            priority
            className="mx-auto aspect-[4/5] w-full max-w-sm"
          />
        </Reveal>
      </div>
    </section>
  );
}

/** Editorial numbered row: number, headline, text and an optional image. */
export function EditorialRow({
  n,
  title,
  children,
  image,
  imageAlt,
  flip = false,
}: {
  n: string;
  title: ReactNode;
  children: ReactNode;
  image?: string;
  imageAlt?: string;
  flip?: boolean;
}) {
  return (
    <div className="grid gap-8 border-t border-border py-14 md:py-20 lg:grid-cols-12 lg:gap-12">
      <Reveal className="lg:col-span-2">
        <SectionNumber n={n} />
      </Reveal>
      <Reveal
        delay={0.08}
        className={cn("lg:col-span-5", flip && image ? "lg:order-3 lg:col-start-8" : "")}
      >
        <h3 className="text-3xl md:text-[2.6rem]">{title}</h3>
        <div className="mt-6 space-y-4 text-muted-foreground">{children}</div>
      </Reveal>
      {image ? (
        <Reveal
          delay={0.16}
          className={cn("lg:col-span-4", flip ? "lg:order-2 lg:col-start-3" : "lg:col-start-9")}
        >
          <Photo src={image} alt={imageAlt ?? ""} className="aspect-[4/3] w-full" />
        </Reveal>
      ) : null}
    </div>
  );
}

export function CheckList({ items, tone = "ink" }: { items: string[]; tone?: "ink" | "ivory" }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span
            aria-hidden
            className={cn("mt-[0.8em] h-px w-6 shrink-0", tone === "ink" ? "bg-clay" : "bg-gold")}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
