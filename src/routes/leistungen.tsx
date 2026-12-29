import { createFileRoute, Link } from "@tanstack/react-router";

import { CtaBand } from "@/components/site/CtaBand";
import {
  Accent,
  Arrow,
  CheckList,
  Eyebrow,
  FramedPhoto,
  PageHero,
  Photo,
  Reveal,
  SectionNumber,
  wrap,
} from "@/components/site/kit";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { img } from "@/lib/images";
import { cn } from "@/lib/utils";

const TITLE = "Leistungen – Alltagsbegleitung, Beratung & Handwerkerservice";
const DESCRIPTION =
  "Die Alltagsengel in Lilienthal: haushaltsnahe Dienstleistungen, Alltagsbegleitung, Beratung zu Pflegegrad und Leistungen sowie exklusiver Handwerkerservice.";

export const Route = createFileRoute("/leistungen")({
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
  component: Leistungen,
});

const BLOCKS = [
  {
    n: "01",
    title: "Alltagsbegleitung",
    lead: "Damit der Alltag zu Hause leicht bleibt – verlässlich, persönlich und mit Zeit für ein gutes Gespräch.",
    items: [
      "Haushaltsnahe Dienstleistungen",
      "Individuelle Alltagsbegleitung",
      "Begleitung zu Terminen und Einkäufen",
    ],
    image: img.walk,
    alt: "Alltagsbegleiterin geht Arm in Arm mit einer Seniorin spazieren",
  },
  {
    n: "02",
    title: "Beratung & Support",
    lead: "Wir kennen die Wege durch Anträge und Leistungen – und gehen sie gemeinsam mit Ihnen.",
    items: [
      "Beratung zu Pflegegrad und Leistungen",
      "Exklusiver Handwerkerservice",
      "Hilfe bei Badumbau und Hausnotruf",
    ],
    image: img.papers,
    alt: "Unterlagen werden gemeinsam am Tisch ausgefüllt",
  },
  {
    n: "03",
    title: "Transparenz",
    lead: "Klare Kosten, klare Abrechnung: Sie wissen jederzeit, woran Sie sind.",
    items: [
      "Online-Kostenrechner",
      "Direkte Abrechnung mit den Pflegekassen",
      "Informationen zu Fördermitteln",
    ],
    image: img.calc,
    alt: "Taschenrechner und Formulare auf einem Schreibtisch",
  },
];

function Leistungen() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Ambulanter Betreuungsdienst"
        title={
          <>
            Ein Alltagsengel an Ihrer <Accent>Seite.</Accent>
          </>
        }
        intro="Wir begleiten Menschen in Lilienthal und Umgebung in ihrem Zuhause – mit haushaltsnaher Hilfe, persönlicher Begleitung und Beratung, die wirklich weiterhilft."
        image={img.hands}
        imageAlt="Hände einer Seniorin und ihrer Betreuerin bei Tee und Kuchen"
      >
        <Button asChild variant="forest" size="pill">
          <Link to="/kontakt" search={{ interesse: "Alltagsbegleitung" }}>
            Beratung anfragen <Arrow />
          </Link>
        </Button>
      </PageHero>

      <section className="pb-12">
        <div className={wrap}>
          {BLOCKS.map((block, i) => (
            <div
              key={block.title}
              className="grid gap-10 border-t border-border py-16 md:py-24 lg:grid-cols-12 lg:items-center"
            >
              <Reveal className={cn("lg:col-span-6", i % 2 === 1 && "lg:order-2 lg:col-start-7")}>
                <Photo src={block.image} alt={block.alt} className="aspect-[3/2] w-full" />
              </Reveal>
              <Reveal
                delay={0.12}
                className={cn("lg:col-span-5", i % 2 === 1 ? "lg:order-1" : "lg:col-start-8")}
              >
                <SectionNumber n={block.n} />
                <h2 className="mt-4 text-4xl md:text-6xl">{block.title}</h2>
                <p className="mt-6 text-lg text-muted-foreground">{block.lead}</p>
                <div className="mt-8">
                  <CheckList items={block.items} />
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-forest py-28 text-ivory md:py-40">
        <Reveal className={cn(wrap, "max-w-5xl")}>
          <Eyebrow tone="gold">Unser Anspruch</Eyebrow>
          <blockquote className="mt-10 font-display text-3xl italic leading-[1.2] md:text-5xl">
            „Bei uns sind Sie nicht nur eine Nummer, die versorgt wird, sondern Sie haben einen
            verlässlichen <span className="text-gold">Alltagsengel</span>, der Ihnen hilfreich zur
            Seite steht.“
          </blockquote>
        </Reveal>
      </section>

      <section className="py-28 md:py-40">
        <div className={cn(wrap, "grid gap-16 lg:grid-cols-12 lg:items-center")}>
          <Reveal className="lg:col-span-5">
            <FramedPhoto
              src={img.handyman}
              alt="Handwerker stellt ein Heizkörperventil ein"
              arch={false}
              className="aspect-[4/5] w-full"
            />
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-6 lg:col-start-7">
            <Eyebrow>Exklusiv für unsere Kundinnen und Kunden</Eyebrow>
            <h2 className="mt-8 text-5xl md:text-6xl">
              Handwerker, wenn es <Accent>schnell</Accent> gehen muss.
            </h2>
            <p className="mt-8 text-lg text-muted-foreground">
              Die Heizung fällt aus, der Wasserhahn tropft, eine Steckdose funktioniert nicht? Durch
              unsere Kooperation mit{" "}
              <strong className="font-medium text-ink">Haus- und Gebäudetechnik Kreye</strong> aus
              Lilienthal erhalten Sie kurzfristig einen Handwerkertermin.
            </p>
            <ul className="mt-10 grid grid-cols-3 border-y border-border text-center">
              {["Heizung", "Sanitär", "Elektro"].map((trade) => (
                <li
                  key={trade}
                  className="border-l border-border py-8 font-display text-2xl italic first:border-l-0 md:text-3xl"
                >
                  {trade}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-muted-foreground">
              Auch beim barrierefreien Badumbau und bei der Einrichtung eines Hausnotrufs stehen wir
              Ihnen zur Seite.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border bg-sand py-24">
        <div className={cn(wrap, "grid gap-10 md:grid-cols-3")}>
          {[
            ["Anerkannt", "vom Niedersächsischen Landesamt für haushaltsnahe Dienstleistungen."],
            ["Ab Pflegegrad 1", "können die Kosten von der Pflegekasse übernommen werden."],
            ["Direkt abgerechnet", "Wir rechnen unmittelbar mit Ihrer Pflegekasse ab."],
          ].map(([title, text]) => (
            <Reveal key={title}>
              <p className="font-display text-4xl text-forest">{title}</p>
              <p className="mt-3 text-muted-foreground">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
