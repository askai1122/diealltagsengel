import { createFileRoute, Link } from "@tanstack/react-router";

import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import {
  Accent,
  Arrow,
  CheckList,
  EditorialRow,
  Eyebrow,
  FramedPhoto,
  PageHero,
  Photo,
  Reveal,
  wrap,
} from "@/components/site/kit";
import { ParallaxImage } from "@/components/site/Parallax";
import { RoomBoard } from "@/components/site/RoomBoard";
import { SiteLayout } from "@/components/site/SiteLayout";
import { StylizedMap } from "@/components/site/StylizedMap";
import { Button } from "@/components/ui/button";
import { FAQ } from "@/lib/content";
import { img } from "@/lib/images";
import { cn } from "@/lib/utils";

const TITLE = "Wohngemeinschaft Klosterhof Lilienthal – Konzept, Zimmer, Kosten";
const DESCRIPTION =
  "Betreute Senioren-WG im Klosterhof Lilienthal: 10 private Zimmer mit eigenem Bad, Gemeinschaft, 24-Stunden-Betreuung und zentrale Lage. Eröffnung 01.02.2027.";

export const Route = createFileRoute("/wohngemeinschaft")({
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
  component: Wohngemeinschaft,
});

const ACTIVITIES = [
  "Gemeinsames Kochen & Backen",
  "Vorlesen",
  "Gesellschaftsspiele",
  "Musik- & Singrunden",
  "Sitzgymnastik",
  "Spaziergänge im Amtsgarten",
  "Feste im Jahreslauf",
];

const CARE = [
  {
    title: "Grundpflege",
    text: "Körperpflege, Ankleiden und Mobilisation durch einen ambulanten Pflegedienst.",
  },
  { title: "Behandlungspflege", text: "Medizinische Versorgung auf ärztliche Verordnung." },
  { title: "Hauswirtschaft", text: "Reinigung, Wäsche und Einkäufe – zuverlässig erledigt." },
  {
    title: "Alltagsbegleitung",
    text: "Begleiterinnen und Begleiter für Struktur, Gespräche und gute Tage.",
  },
  {
    title: "Wöchentliches Plenum",
    text: "Gemeinsame Runde unter Leitung einer Psychologin bzw. eines Psychologen.",
  },
];

const NEARBY = [
  "Geschäfte & Modehäuser",
  "Klostercafé mit Kuchen",
  "Restaurants",
  "Bank & Sparkasse",
  "Schwimmbad",
  "Landsauna Lilienthal",
  "Volkshochschule",
  "Amtmann-Schröter-Haus mit Seniorenangeboten",
  "Boule-Platz",
  "Ärzte & Apotheken",
  "Krankenhaus Lilienthal",
];

const TIMELINE = [
  {
    when: "Mitte 2026",
    title: "Umbau gestartet",
    text: "Der Klosterhof wird barrierefrei umgebaut.",
  },
  { when: "Ab sofort", title: "Zimmer reservierbar", text: "Sichern Sie sich Ihr Wunschzimmer." },
  { when: "Laufend", title: "Info-Nachmittage", text: "Lernen Sie Haus, Konzept und Team kennen." },
  {
    when: "01.02.2027",
    title: "Eröffnung",
    text: "Die ersten Bewohnerinnen und Bewohner ziehen ein.",
  },
];

function Wohngemeinschaft() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Senioren-Wohngemeinschaft im Klosterhof"
        title={
          <>
            Gemeinsam statt <Accent>einsam.</Accent>
          </>
        }
        intro="Im Klosterhof Lilienthal finden Anfang 2027 ältere Menschen ein Zuhause, das Ruhe, Geborgenheit und Gemeinschaft auf besondere Weise verbindet."
        image={img.hero}
        imageAlt="Der Klosterhof Lilienthal im Morgenlicht"
      >
        <Button asChild variant="forest" size="pill">
          <Link to="/kontakt" search={{ interesse: "WG-Zimmer" }}>
            Zimmer anfragen <Arrow />
          </Link>
        </Button>
        <Button asChild variant="line" size="pill">
          <a href="#zimmer">Freie Zimmer ansehen</a>
        </Button>
      </PageHero>

      {/* Concept */}
      <section className="border-t border-border py-24 md:py-36">
        <div className={cn(wrap, "grid gap-14 lg:grid-cols-12")}>
          <Reveal className="lg:col-span-5">
            <Eyebrow>Das Konzept</Eyebrow>
            <h2 className="mt-8 text-5xl md:text-6xl">
              So viel Hilfe wie nötig. So viel <Accent>Freiheit</Accent> wie möglich.
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-6 lg:col-start-7">
            <p className="text-xl leading-relaxed">
              Die Bewohnerinnen und Bewohner mieten jeweils ein eigenes Zimmer und teilen sich
              Gemeinschaftsbereiche. Pflege, hauswirtschaftliche Unterstützung und Alltagsbegleitung
              werden individuell nach Bedarf organisiert, sodass jeder Mensch so viel Hilfe erhält
              wie nötig — und so viel Freiheit wie möglich.
            </p>
            <blockquote className="mt-12 border-l border-gold pl-8 font-display text-3xl italic leading-snug text-forest md:text-4xl">
              „Hier habe ich meine Ruhe — und trotzdem immer jemanden zum Reden.“
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* Numbered rows */}
      <section className="pb-12">
        <div className={wrap}>
          <EditorialRow
            n="01"
            title="Die Zimmer"
            image={img.room}
            imageAlt="Persönlich eingerichtetes Zimmer mit eigenen Möbeln"
          >
            <p>
              Zehn private Zimmer mit bis zu 20 m² und eigenem, barrierefreiem Bad. Paare sind
              herzlich willkommen.
            </p>
            <CheckList
              items={[
                "Eigenes, abschließbares Zimmer",
                "Einrichtung mit eigenen Möbeln, Fotos und Erinnerungen",
                "Platz für ein Pflegebett",
                "Anschlüsse für TV, Telefon und Internet",
                "Privatsphäre: Wir klopfen an und treten nur mit Einverständnis ein",
              ]}
            />
          </EditorialRow>

          <EditorialRow
            n="02"
            title="Das Gemeinschaftsleben"
            image={img.meal}
            imageAlt="Gemeinsames Mittagessen in der offenen Wohnküche"
            flip
          >
            <p>
              Der Wohn- und Essbereich mit offener Küche ist das Herz des Hauses. Hier wird täglich
              frisch und vollwertig gekocht, überwiegend in Bio-Qualität.
            </p>
            <CheckList
              items={[
                "Lesezimmer mit den Tageszeitungen",
                "Terrasse zum Verweilen",
                "Hochbeete für frische Zutaten",
                "Tagesrhythmus gemeinsam abgestimmt – nie starr",
              ]}
            />
          </EditorialRow>

          <div className="border-t border-border py-14 md:py-20">
            <Reveal className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-2">
                <span
                  aria-hidden
                  className="block font-display text-[5.5rem] font-light italic leading-none text-sage/60 md:text-[8rem]"
                >
                  03
                </span>
              </div>
              <div className="lg:col-span-10">
                <h3 className="text-3xl md:text-[2.6rem]">Aktivitäten</h3>
                <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-display text-3xl italic leading-tight text-forest md:text-5xl">
                  {ACTIVITIES.map((activity, i) => (
                    <li key={activity} className="flex items-center gap-5">
                      {activity}
                      {i < ACTIVITIES.length - 1 ? (
                        <span aria-hidden className="size-2 rounded-full bg-clay" />
                      ) : null}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-muted-foreground">Die Teilnahme ist immer freiwillig.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Care & safety */}
      <section className="bg-forest py-28 text-ivory md:py-40">
        <div className={cn(wrap, "grid gap-16 lg:grid-cols-12")}>
          <Reveal className="lg:col-span-5">
            <Eyebrow tone="gold">04 · Betreuung & Sicherheit</Eyebrow>
            <h2 className="mt-8 text-5xl md:text-6xl">
              Gestufte Unterstützung, <Accent tone="gold">rund um die Uhr</Accent>.
            </h2>
            <div className="mt-12 text-ivory/85">
              <p className="eyebrow mb-5 text-ivory/60">Für Ihre Sicherheit</p>
              <CheckList
                tone="ivory"
                items={[
                  "24-Stunden-Betreuung",
                  "Notrufsysteme",
                  "Rauchmelder",
                  "Sturzprävention",
                  "Gut beleuchtete Flure",
                ]}
              />
            </div>
          </Reveal>
          <ol className="lg:col-span-6 lg:col-start-7">
            {CARE.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.06}>
                <li className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 border-t border-ivory/15 py-7">
                  <span className="font-display text-3xl italic text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-2xl md:text-3xl">{step.title}</h3>
                    <p className="mt-2 text-ivory/70">{step.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12">
        <div className={wrap}>
          <EditorialRow
            n="05"
            title="Essen & Trinken"
            image={img.cooking}
            imageAlt="Frische Kräuter und Pilze werden von Hand geschnitten"
          >
            <p>
              Frische Mahlzeiten aus der Gemeinschaftsküche – und wer möchte, kocht mit. Diäten,
              Unverträglichkeiten, Diabetes und pürierte Kost werden berücksichtigt. Getränke stehen
              den ganzen Tag bereit.
            </p>
          </EditorialRow>
          <EditorialRow
            n="06"
            title="Selbstständigkeit"
            image={img.garden}
            imageAlt="Bewohnerin erntet Kräuter aus dem Hochbeet"
            flip
          >
            <p className="font-display text-3xl italic text-forest">„Hilfe zur Selbsthilfe“</p>
            <p>
              Wir unterstützen – und nehmen nichts ab, was Sie selbst tun können und möchten. So
              bleiben Fähigkeiten erhalten und der Alltag bleibt Ihr eigener.
            </p>
          </EditorialRow>
          <div className="grid gap-8 border-t border-border py-14 md:py-20 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-2">
              <span
                aria-hidden
                className="block font-display text-[5.5rem] font-light italic leading-none text-sage/60 md:text-[8rem]"
              >
                07
              </span>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-10">
              <h3 className="text-3xl md:text-[2.6rem]">Barrierefrei bis ins Detail</h3>
              <div className="mt-8 grid gap-x-12 text-muted-foreground sm:grid-cols-2">
                <CheckList
                  items={["Stufenloser Zugang", "Breite Türen und Flure", "Aufzug", "Haltegriffe"]}
                />
                <div className="mt-3 sm:mt-0">
                  <CheckList
                    items={[
                      "Rutschfeste Böden",
                      "Bodengleiche Duschen",
                      "Klare Beschilderung",
                      "Gute Beleuchtung",
                    ]}
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="bg-sand py-28 md:py-36">
        <div className={cn(wrap, "grid gap-14 lg:grid-cols-12 lg:items-start")}>
          <Reveal className="lg:col-span-6">
            <StylizedMap />
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-5 lg:col-start-8">
            <Eyebrow>08 · Die Lage</Eyebrow>
            <h2 className="mt-8 text-5xl md:text-6xl">
              Alles, was man braucht – <Accent>zu Fuß</Accent>.
            </h2>
            <p className="mt-6 text-muted-foreground">
              Klosterstraße 12, 28865 Lilienthal. Im historischen Ortskern, neben der Klosterkirche
              St. Marien und dem Amtsgarten.
            </p>
            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {NEARBY.map((place) => (
                <li key={place} className="border-t border-border py-3 text-[0.95rem]">
                  {place}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* For whom & costs */}
      <section className="py-28 md:py-36">
        <div className={cn(wrap, "grid gap-16 lg:grid-cols-2")}>
          <Reveal>
            <Eyebrow>09 · Für wen</Eyebrow>
            <h2 className="mt-8 text-4xl md:text-5xl">
              Für Menschen, die <Accent>Gemeinschaft</Accent> mögen.
            </h2>
            <div className="mt-8 text-muted-foreground">
              <CheckList
                items={[
                  "Menschen ab etwa 65 Jahren",
                  "In der Regel Pflegegrad 2 bis 5 mit ärztlicher Diagnose",
                  "Offenheit für das Leben in einer Gemeinschaft",
                  "Ohne Pflegegrad wird die 24-Stunden-Betreuung privat getragen",
                ]}
              />
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <Eyebrow>10 · Kosten</Eyebrow>
            <h2 className="mt-8 text-4xl md:text-5xl">
              Transparent und <Accent>gut beraten</Accent>.
            </h2>
            <p className="mt-8 text-muted-foreground">
              Die Kosten setzen sich aus Miete, Nebenkosten, Haushalts- und Betreuungspauschalen
              sowie ambulanten Pflegeleistungen zusammen. Ein Teil kann über die Pflegekasse
              abgerechnet werden (Pflegegeld bzw. Pflegesachleistungen). Wir beraten zu
              Kostenübernahme, Entlastungsleistungen und Verhinderungspflege und helfen bei
              Anträgen.
            </p>
            <Button asChild variant="line" size="pill" className="mt-8">
              <Link to="/kosten">
                Kosten im Detail <Arrow />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-y border-border bg-paper py-28 md:py-36">
        <div className={wrap}>
          <Reveal>
            <Eyebrow>Der Zeitplan</Eyebrow>
            <h2 className="mt-8 text-5xl md:text-6xl">
              Von Mitte 2026 bis zum <Accent>01.02.2027</Accent>
            </h2>
          </Reveal>
          <ol className="relative mt-20 grid gap-12 md:grid-cols-4 md:gap-8">
            <span
              aria-hidden
              className="absolute left-[7px] top-2 h-full w-px bg-gold/60 md:left-0 md:top-[7px] md:h-px md:w-full"
            />
            {TIMELINE.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1}>
                <li className="relative pl-10 md:pl-0 md:pt-12">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-0 top-1.5 size-[15px] rounded-full border-2 border-gold md:top-0",
                      i === TIMELINE.length - 1 ? "bg-clay" : "bg-paper",
                    )}
                  />
                  <p className="eyebrow text-clay-deep">{step.when}</p>
                  <h3 className="mt-3 text-3xl">{step.title}</h3>
                  <p className="mt-3 text-muted-foreground">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Relatives */}
      <section className="relative isolate overflow-hidden text-ivory">
        <ParallaxImage
          src={img.park}
          alt="Weg durch den Amtsgarten zur Klosterkirche"
          className="absolute inset-0 -z-10 size-full"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-forest-deep/65" />
        <div className={cn(wrap, "grid gap-12 py-32 md:py-44 lg:grid-cols-12")}>
          <Reveal className="lg:col-span-7">
            <Eyebrow tone="ivory">Für Angehörige</Eyebrow>
            <h2 className="mt-8 text-5xl md:text-6xl">
              Sie gehören <em className="text-gold">dazu</em>.
            </h2>
            <p className="mt-8 max-w-xl text-lg text-ivory/85">
              Besuche sind flexibel möglich. Feiern Sie Feste mit, nehmen Sie an Aktivitäten teil
              und bleiben Sie in regelmäßigen Gesprächen mit dem Betreuungsteam auf dem Laufenden.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Room board */}
      <section id="zimmer" className="scroll-mt-24 bg-sand py-28 md:py-36">
        <div className={wrap}>
          <Reveal className="mb-14 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>Zimmerübersicht</Eyebrow>
              <h2 className="mt-8 text-5xl md:text-6xl">
                Zehn Zimmer, <Accent>ein Zuhause</Accent>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <Button asChild variant="forest" size="pill">
                <Link to="/kontakt" search={{ interesse: "WG-Zimmer" }}>
                  Zimmer anfragen <Arrow />
                </Link>
              </Button>
            </div>
          </Reveal>
          <RoomBoard />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-28 md:py-36">
        <div className={cn(wrap, "grid gap-14 lg:grid-cols-12")}>
          <Reveal className="lg:col-span-4">
            <Eyebrow>Häufige Fragen</Eyebrow>
            <h2 className="mt-8 text-5xl md:text-6xl">
              Ihre <Accent>Fragen</Accent>
            </h2>
            <div className="mt-10 hidden lg:block">
              <FramedPhoto
                src={img.cafe}
                alt="Zwei Tassen Kaffee, die sich über einem Tisch begegnen"
                className="aspect-[4/5] w-3/4"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <Faq items={FAQ} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
