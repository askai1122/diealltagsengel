import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { telHref } from "@/lib/content";
import { useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";

import { Accent, Arrow, Eyebrow, Reveal, wrap } from "./kit";

export function CtaBand() {
  const { content } = useAppState();
  return (
    <section className="relative overflow-hidden bg-forest text-ivory">
      <div
        aria-hidden
        className="arch absolute -bottom-10 right-[6%] hidden h-[26rem] w-72 border border-gold/25 lg:block"
      />
      <div
        aria-hidden
        className="arch absolute -bottom-10 right-[calc(6%+3rem)] hidden h-[20rem] w-48 border border-gold/15 lg:block"
      />
      <div className={cn(wrap, "relative py-28 md:py-40")}>
        <Reveal>
          <Eyebrow tone="gold">Kennenlernen vereinbaren</Eyebrow>
          <h2 className="mt-8 max-w-3xl text-5xl md:text-7xl">
            Lernen wir uns <Accent tone="gold">persönlich</Accent> kennen.
          </h2>
          <p className="mt-8 max-w-xl text-lg text-ivory/75">
            Rufen Sie uns an oder schreiben Sie uns. Wir nehmen uns Zeit für Ihre Fragen – zur
            Wohngemeinschaft im Klosterhof, zur Alltagsbegleitung und zur Kostenübernahme.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <a
            href={telHref(content.phone)}
            className="mt-14 inline-block font-display text-[2.5rem] leading-none tracking-tight transition-colors hover:text-gold sm:text-6xl md:text-8xl"
          >
            {content.phone}
          </a>
          <div className="mt-12 flex flex-wrap gap-4">
            <Button asChild variant="ivory" size="pill">
              <Link to="/kontakt">
                Kennenlernen vereinbaren <Arrow />
              </Link>
            </Button>
            <Button asChild variant="line-ivory" size="pill">
              <a href={`mailto:${content.email}`}>{content.email}</a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
