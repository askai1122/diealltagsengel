import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import { Eyebrow, wrap } from "./kit";

const VOICES = [
  {
    text: "Hier habe ich meine Ruhe — und trotzdem immer jemanden zum Reden.",
    who: "Leitgedanke der Wohngemeinschaft",
    where: "Klosterhof Lilienthal",
  },
  {
    text: "Bei uns sind Sie nicht nur eine Nummer, die versorgt wird, sondern Sie haben einen verlässlichen Alltagsengel, der Ihnen hilfreich zur Seite steht.",
    who: "Anja Schiel",
    where: "Die Alltagsengel",
  },
  {
    text: "So viel Hilfe wie nötig — und so viel Freiheit wie möglich.",
    who: "Unser Versprechen",
    where: "Pflege, Hauswirtschaft und Alltagsbegleitung nach Bedarf",
  },
  {
    text: "Hilfe zur Selbsthilfe: Wir unterstützen, ohne Ihnen etwas aus der Hand zu nehmen.",
    who: "Unsere Haltung",
    where: "Selbstständigkeit im Alltag",
  },
] as const;

const round =
  "grid size-12 cursor-pointer place-items-center rounded-full border border-ivory/35 text-ivory transition-colors hover:bg-ivory hover:text-forest";

export function Voices() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const running = !paused && !reduce;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setIndex((v) => (v + 1) % VOICES.length), 7000);
    return () => window.clearInterval(timer);
  }, [running]);

  const voice = VOICES[index] ?? VOICES[0];
  const go = (step: number) => setIndex((v) => (v + step + VOICES.length) % VOICES.length);

  return (
    <section
      aria-roledescription="Karussell"
      aria-label="Stimmen und Leitgedanken"
      className="bg-forest py-28 text-ivory md:py-36"
    >
      <div className={cn(wrap, "grid gap-12 lg:grid-cols-12")}>
        <div className="lg:col-span-3">
          <Eyebrow tone="gold">Stimmen & Leitgedanken</Eyebrow>
          <span
            aria-hidden
            className="mt-6 block font-display text-[9rem] italic leading-[0.7] text-gold/70"
          >
            „
          </span>
        </div>
        <div className="lg:col-span-9">
          <div className="min-h-[19rem] md:min-h-[17rem]" aria-live={running ? "off" : "polite"}>
            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
              >
                <blockquote className="font-display text-3xl italic leading-[1.2] md:text-5xl">
                  {voice.text}
                </blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.95rem]">
                  <span className="h-px w-10 bg-gold" aria-hidden />
                  <span>{voice.who}</span>
                  <span className="text-ivory/60">{voice.where}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              className={round}
              onClick={() => go(-1)}
              aria-label="Vorheriges Zitat"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              className={round}
              onClick={() => setPaused((v) => !v)}
              aria-label={
                paused ? "Automatischen Wechsel fortsetzen" : "Automatischen Wechsel anhalten"
              }
            >
              {paused || reduce ? (
                <Play className="size-4" aria-hidden />
              ) : (
                <Pause className="size-4" aria-hidden />
              )}
            </button>
            <button
              type="button"
              className={round}
              onClick={() => go(1)}
              aria-label="Nächstes Zitat"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
            <p className="ml-4 font-display text-xl italic text-ivory/70">
              <span className="tabular-nums">{String(index + 1).padStart(2, "0")}</span> /{" "}
              <span className="tabular-nums">{String(VOICES.length).padStart(2, "0")}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
