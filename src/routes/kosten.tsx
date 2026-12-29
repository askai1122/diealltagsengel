import { createFileRoute, Link } from "@tanstack/react-router";

import { CostCalculator } from "@/components/site/CostCalculator";
import { CtaBand } from "@/components/site/CtaBand";
import { Accent, Arrow, Eyebrow, PageHero, Reveal, wrap } from "@/components/site/kit";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { img } from "@/lib/images";
import { cn } from "@/lib/utils";

const TITLE = "Kosten & Kostenrechner – Die Alltagsengel Lilienthal";
const DESCRIPTION =
  "Kostenrechner für Alltagsbegleitung mit möglicher Übernahme durch die Pflegekasse – und so setzen sich die Kosten der Wohngemeinschaft im Klosterhof zusammen.";

export const Route = createFileRoute("/kosten")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Kosten,
});

const PARTS = [
  {
    title: "Miete",
    text: "Ihr eigenes Zimmer mit barrierefreiem Bad sowie Ihr Anteil an den Gemeinschaftsbereichen.",
    tag: "privat",
  },
  {
    title: "Nebenkosten",
    text: "Die laufenden Betriebs- und Verbrauchskosten des Hauses.",
    tag: "privat",
  },
  {
    title: "Haushalts- & Betreuungspauschalen",
    text: "Verpflegung, Hauswirtschaft, Alltagsbegleitung und die 24-Stunden-Betreuung.",
    tag: "teilweise Pflegekasse",
  },
  {
    title: "Ambulante Pflegeleistungen",
    text: "Grund- und Behandlungspflege, individuell nach Ihrem Bedarf.",
    tag: "Pflegekasse / Krankenkasse",
  },
];

const HELP = [
  {
    title: "Pflegegeld & Pflegesachleistungen",
    text: "Ein Teil der Kosten kann direkt über die Pflegekasse abgerechnet werden.",
  },
  {
    title: "Entlastungsleistungen",
    text: "Der monatliche Entlastungsbetrag steht bereits ab Pflegegrad 1 zur Verfügung.",
  },
  {
    title: "Verhinderungspflege",
    text: "Wir zeigen Ihnen, wie Sie diese Leistung sinnvoll einsetzen.",
  },
  {
    title: "Hilfe bei Anträgen",
    text: "Wir unterstützen Sie beim Ausfüllen und Einreichen – Schritt für Schritt.",
  },
];

function Kosten() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Kosten & Rechner"
        title={
          <>
            Klarheit, bevor Sie sich <Accent>entscheiden.</Accent>
          </>
        }
        intro="Berechnen Sie unverbindlich, was Alltagsbegleitung im Monat kostet – und welchen Teil die Pflegekasse übernehmen kann."
        image={img.calc}
        imageAlt="Formulare, Taschenrechner und Stift auf einem Schreibtisch"
      />

      <section className="pb-28 md:pb-36" aria-labelledby="rechner-title">
        <div className={wrap}>
          <Reveal>
            <Eyebrow>Kostenrechner Alltagsbegleitung</Eyebrow>
            <h2 id="rechner-title" className="mb-12 mt-8 text-5xl md:text-6xl">
              In drei Schritten zur <Accent>Schätzung</Accent>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <CostCalculator />
          </Reveal>
        </div>
      </section>

      <section className="bg-sand py-28 md:py-36">
        <div className={cn(wrap, "grid gap-16 lg:grid-cols-12")}>
          <Reveal className="lg:col-span-4">
            <Eyebrow>Wohngemeinschaft Klosterhof</Eyebrow>
            <h2 className="mt-8 text-5xl md:text-6xl">
              So setzen sich die <Accent>Kosten</Accent> zusammen
            </h2>
            <p className="mt-8 text-muted-foreground">
              Die genauen Beträge hängen von Zimmer und Pflegebedarf ab. Wir nennen sie Ihnen gern
              im persönlichen Gespräch – transparent und ohne Kleingedrucktes.
            </p>
            <Button asChild variant="forest" size="pill" className="mt-10">
              <Link to="/kontakt" search={{ interesse: "Beratung" }}>
                Persönliche Kostenberatung <Arrow />
              </Link>
            </Button>
          </Reveal>
          <ol className="lg:col-span-7 lg:col-start-6">
            {PARTS.map((part, i) => (
              <Reveal key={part.title} delay={i * 0.07}>
                <li className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 border-t border-input py-8 last:border-b">
                  <span className="font-display text-4xl italic text-clay">{i + 1}</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <h3 className="text-3xl">{part.title}</h3>
                      <span className="eyebrow rounded-full border border-primary/30 px-3 py-1 text-[0.6rem] text-forest">
                        {part.tag}
                      </span>
                    </div>
                    <p className="mt-3 text-muted-foreground">{part.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-28 md:py-36">
        <div className={wrap}>
          <Reveal className="max-w-3xl">
            <Eyebrow>Wir beraten Sie</Eyebrow>
            <h2 className="mt-8 text-5xl md:text-6xl">
              Was Ihnen <Accent>zusteht</Accent> – und wie Sie es bekommen
            </h2>
            <p className="mt-8 text-muted-foreground">
              Ohne Pflegegrad wird die 24-Stunden-Betreuung in der Wohngemeinschaft privat getragen.
              Mit Pflegegrad beteiligt sich die Pflegekasse. Wir klären mit Ihnen, was möglich ist.
            </p>
          </Reveal>
          <div className="mt-16 grid gap-x-12 md:grid-cols-2">
            {HELP.map((item, i) => (
              <Reveal key={item.title} delay={(i % 2) * 0.1}>
                <article className="border-t border-border py-9">
                  <h3 className="text-3xl">{item.title}</h3>
                  <p className="mt-3 text-muted-foreground">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
