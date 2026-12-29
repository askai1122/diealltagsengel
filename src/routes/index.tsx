import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, HandCoins, Pause, Play, Radio } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { CtaBand } from "@/components/site/CtaBand";
import { Faq } from "@/components/site/Faq";
import {
  Accent,
  AccentText,
  Arrow,
  CheckList,
  Counter,
  EditorialRow,
  Eyebrow,
  FramedPhoto,
  Marquee,
  Photo,
  Reveal,
  wrap,
} from "@/components/site/kit";
import { ParallaxImage } from "@/components/site/Parallax";
import { RoomBoard } from "@/components/site/RoomBoard";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Voices } from "@/components/site/Voices";
import { Button } from "@/components/ui/button";
import { FAQ } from "@/lib/content";
import { img } from "@/lib/images";
import { formatDate, useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";

const TITLE = "Senioren-WG im Klosterhof Lilienthal – Die Alltagsengel";
const DESCRIPTION =
  "Gemeinsam statt einsam: betreute Senioren-Wohngemeinschaft im Klosterhof Lilienthal, Eröffnung 01.02.2027. Freie Zimmer – jetzt Kennenlernen vereinbaren.";

// No og:image here: the hero is a bundled asset with a relative URL, so hosting supplies the preview.
export const Route = createFileRoute("/")({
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
  component: Index,
});

const TRUST = [
  {
    icon: BadgeCheck,
    title: "Anerkannt",
    text: "vom Niedersächsischen Landesamt für haushaltsnahe Dienstleistungen",
  },
  {
    icon: HandCoins,
    title: "Kostenübernahme",
    text: "durch die Pflegekasse ab Pflegegrad 1 möglich",
  },
  {
    icon: Radio,
    title: "Bekannt aus dem Radio",
    text: "mit eigenem Radiospot auf Antenne Niedersachsen",
  },
];

const SERVICES = [
  {
    n: "I",
    title: "Alltagsbegleitung",
    items: [
      "Haushaltsnahe Dienstleistungen",
      "Individuelle Alltagsbegleitung",
      "Begleitung zu Terminen & Einkäufen",
    ],
  },
  {
    n: "II",
    title: "Beratung & Support",
    items: [
      "Beratung zu Pflegegrad & Leistungen",
      "Exklusiver Handwerkerservice",
      "Hilfe bei Badumbau & Hausnotruf",
    ],
  },
  {
    n: "III",
    title: "Transparenz",
    items: [
      "Online-Kostenrechner",
      "Direkte Abrechnung mit den Pflegekassen",
      "Informationen zu Fördermitteln",
    ],
  },
];

function Hero() {
  const { content } = useAppState();
  const [lead, ...rest] = content.heroHeadline.split(" – ");
  const tail = rest.join(" – ");
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  // The looping background stays still for visitors who prefer reduced motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      setPlaying(false);
    } else {
      video.play().catch(() => setPlaying(false));
    }
  }, []);

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => undefined);
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="relative isolate flex min-h-svh items-end overflow-hidden bg-forest-deep text-ivory">
      <video
        ref={videoRef}
        src={img.heroLoop}
        poster={img.hero}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
        data-testid="hero-video"
        className="photo-warm absolute inset-0 -z-10 size-full object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-forest-deep via-forest-deep/60 to-forest-deep/45"
      />

      <div className={cn(wrap, "grid gap-12 pb-32 pt-44 lg:grid-cols-12 lg:items-end lg:pb-28")}>
        <div className="lg:col-span-8">
          <Reveal>
            <p className="eyebrow inline-flex items-center gap-3 rounded-full border border-gold/70 bg-forest-deep/40 px-5 py-2.5 text-ivory backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-gold" aria-hidden />
              Eröffnung 01.02.2027 – Freie Zimmer
            </p>
            <h1 className="mt-8 text-[3.4rem] leading-[0.98] sm:text-7xl lg:text-[6.5rem]">
              <AccentText text={lead ?? ""} phrase="statt einsam" />
              {tail ? (
                <span className="mt-5 block text-[1.7rem] font-light leading-tight text-ivory/90 sm:text-4xl lg:text-5xl">
                  {tail}
                </span>
              ) : null}
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-xl text-lg text-ivory/80 md:text-xl">{content.heroSubline}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild variant="ivory" size="pill">
                <Link to="/kontakt" search={{ interesse: "WG-Zimmer" }}>
                  Kennenlernen vereinbaren <Arrow />
                </Link>
              </Button>
              <Button asChild variant="line-ivory" size="pill">
                <Link to="/wohngemeinschaft">Die Wohngemeinschaft entdecken</Link>
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3} className="hidden lg:col-span-3 lg:col-start-10 lg:block">
          <FramedPhoto
            src={img.meal}
            alt="Bewohnerinnen und Bewohner beim gemeinsamen Mittagessen in der hellen Wohnküche"
            priority
            frame="right"
            className="aspect-[3/4] w-full"
          />
          <p className="mt-5 font-display text-xl italic text-ivory/85">
            „Gemeinsam statt einsam.“
          </p>
        </Reveal>
      </div>

      <button
        type="button"
        onClick={toggleVideo}
        aria-label={playing ? "Hintergrundvideo anhalten" : "Hintergrundvideo abspielen"}
        className="absolute bottom-5 right-5 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-ivory/40 bg-forest-deep/40 text-ivory backdrop-blur-sm transition-colors hover:bg-ivory hover:text-forest md:bottom-8 md:right-10"
      >
        {playing ? (
          <Pause className="size-4" aria-hidden />
        ) : (
          <Play className="size-4" aria-hidden />
        )}
      </button>

      <div
        aria-hidden
        className="absolute bottom-0 left-1/2 hidden h-20 w-px -translate-x-1/2 overflow-hidden bg-ivory/20 md:block"
      >
        <span className="scroll-hint block h-full w-full bg-gold" />
      </div>
    </section>
  );
}

function Index() {
  const { news } = useAppState();

  return (
    <SiteLayout overlayHeader>
      <Hero />

      {/* Trust strip */}
      <section aria-label="Auszeichnungen und Vorteile" className="border-b border-border">
        <ul
          className={cn(
            wrap,
            "grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0",
          )}
        >
          {TRUST.map((item, i) => (
            <li
              key={item.title}
              className={cn(
                "flex items-start gap-5 py-8 md:py-10",
                i > 0 && "md:pl-10",
                i < 2 && "md:pr-10",
              )}
            >
              <item.icon
                className="mt-1 size-6 shrink-0 text-clay-deep"
                strokeWidth={1.4}
                aria-hidden
              />
              <p>
                <span className="block font-display text-xl">{item.title}</span>
                <span className="text-[0.92rem] text-muted-foreground">{item.text}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Intro split with quote */}
      <section className="py-28 md:py-40">
        <div className={cn(wrap, "grid gap-16 lg:grid-cols-12")}>
          <Reveal className="lg:col-span-6">
            <Eyebrow>Das Konzept</Eyebrow>
            <blockquote className="mt-10 font-display text-[2.5rem] italic leading-[1.1] md:text-6xl">
              „Hier habe ich meine <span className="text-clay">Ruhe</span> — und trotzdem immer
              jemanden zum Reden.“
            </blockquote>
            <div className="mt-12 max-w-xl space-y-5 text-muted-foreground">
              <p>
                Die Bewohnerinnen und Bewohner mieten jeweils ein eigenes Zimmer und teilen sich
                Gemeinschaftsbereiche. Pflege, hauswirtschaftliche Unterstützung und
                Alltagsbegleitung werden individuell nach Bedarf organisiert, sodass jeder Mensch so
                viel Hilfe erhält wie nötig — und so viel Freiheit wie möglich.
              </p>
            </div>
            <Button asChild variant="line" size="pill" className="mt-10">
              <Link to="/wohngemeinschaft">
                Das Konzept kennenlernen <Arrow />
              </Link>
            </Button>
          </Reveal>

          <div className="relative lg:col-span-5 lg:col-start-8">
            <Reveal>
              <FramedPhoto
                src={img.hands}
                alt="Hände einer älteren Dame mit Teetasse, begleitet von einer Betreuerin"
                className="ml-auto aspect-[4/5] w-4/5"
              />
            </Reveal>
            <Reveal delay={0.2} className="relative z-10 -mt-28 w-1/2 border-8 border-ivory">
              <Photo
                src={img.reading}
                alt="Bewohner liest die Tageszeitung im Lesezimmer"
                className="aspect-[4/5]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee items={["Gemeinsam statt einsam", "Eröffnung 01.02.2027", "Freie Zimmer"]} />

      {/* Klosterhof highlight */}
      <section className="bg-forest py-28 text-ivory md:py-40">
        <div className={cn(wrap, "grid gap-16 lg:grid-cols-12 lg:items-center")}>
          <div className="relative lg:col-span-6">
            <Reveal>
              <Photo
                src={img.hero}
                alt="Fassade des Klosterhofs mit Sprossenfenstern und Rundbogentür"
                arch
                className="aspect-[4/5] w-4/5"
              />
            </Reveal>
            <Reveal delay={0.2} className="relative -mt-36 ml-auto w-3/5 border-8 border-forest">
              <Photo
                src={img.garden}
                alt="Bewohnerin pflegt Kräuter im Hochbeet auf der Terrasse"
                className="aspect-[4/3]"
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal>
              <Eyebrow tone="gold">Senioren-Wohngemeinschaft</Eyebrow>
              <h2 className="mt-8 text-5xl md:text-6xl">
                Der Klosterhof, mitten in <Accent tone="gold">Lilienthal</Accent>.
              </h2>
              <p className="mt-8 text-ivory/75">
                Unsere erste betreute Senioren-Wohngemeinschaft entsteht im historischen Ortskern –
                direkt neben der Klosterkirche St. Marien und dem Amtsgarten.
              </p>
              <div className="mt-8 text-ivory/90">
                <CheckList
                  tone="ivory"
                  items={[
                    "10 Bewohnerinnen und Bewohner",
                    "Private, abschließbare Zimmer bis 20 m²",
                    "Eigenes barrierefreies Bad in jedem Zimmer",
                    "Paare sind herzlich willkommen",
                    "Klosterstraße 12, 28865 Lilienthal",
                  ]}
                />
              </div>
            </Reveal>
          </div>
        </div>

        <dl className={cn(wrap, "mt-24 grid gap-10 border-t border-ivory/15 pt-14 sm:grid-cols-3")}>
          {[
            { to: 10, suffix: "", label: "Bewohner" },
            { to: 24, suffix: " Std.", label: "Betreuung" },
            { to: 100, suffix: " %", label: "barrierefrei" },
          ].map((stat) => (
            <div key={stat.label}>
              <dd className="font-display text-7xl leading-none text-gold md:text-8xl">
                <Counter to={stat.to} suffix={stat.suffix} />
              </dd>
              <dt className="eyebrow mt-4 text-ivory/70">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* So leben Sie bei uns */}
      <section className="py-28 md:py-40">
        <div className={wrap}>
          <Reveal className="mb-16 max-w-3xl">
            <Eyebrow>So leben Sie bei uns</Eyebrow>
            <h2 className="mt-8 text-5xl md:text-7xl">
              Ein Zuhause mit <Accent>eigener Tür</Accent> – und offenen Türen.
            </h2>
          </Reveal>

          <EditorialRow
            n="01"
            title="Ihr eigenes Zimmer"
            image={img.room}
            imageAlt="Helles, persönlich eingerichtetes Zimmer mit Sessel am Sprossenfenster"
          >
            <p>
              Ihr Zimmer ist abschließbar und gehört ganz Ihnen. Richten Sie es mit eigenen Möbeln,
              Bildern und Erinnerungsstücken ein. Platz für ein Pflegebett ist ebenso vorhanden wie
              Anschlüsse für Fernsehen, Telefon und Internet.
            </p>
            <p>
              Ihre Privatsphäre wird respektiert: Wir klopfen an und treten nur mit Ihrem
              Einverständnis ein.
            </p>
          </EditorialRow>

          <EditorialRow
            n="02"
            title="Gemeinschaft, die trägt"
            image={img.meal}
            imageAlt="Gemeinsames Essen am langen Tisch der Wohnküche"
            flip
          >
            <p>
              Wohn- und Essbereich mit offener Küche, ein Lesezimmer mit den Tageszeitungen, die
              Terrasse und Hochbeete für frische Zutaten: Hier begegnet man sich – ganz ungezwungen.
            </p>
            <p>Der Tagesrhythmus wird gemeinsam abgestimmt und ist nie starr vorgegeben.</p>
          </EditorialRow>

          <EditorialRow
            n="03"
            title="Betreuung nach Maß"
            image={img.walk}
            imageAlt="Alltagsbegleiterin spaziert mit einer Bewohnerin durch den herbstlichen Park"
          >
            <p>
              Grundpflege, Behandlungspflege auf ärztliche Verordnung, hauswirtschaftliche Hilfe und
              Alltagsbegleitung greifen ineinander. Rund um die Uhr ist jemand für Sie da.
            </p>
            <p>Unser Grundsatz heißt „Hilfe zur Selbsthilfe“: unterstützen, nicht abnehmen.</p>
          </EditorialRow>

          <EditorialRow
            n="04"
            title="Frisch gekocht, jeden Tag"
            image={img.food}
            imageAlt="Frisch zubereitete Mahlzeit mit Gemüse und Kräutern"
            flip
          >
            <p>
              In der Gemeinschaftsküche wird täglich frisch und vollwertig gekocht, überwiegend in
              Bio-Qualität. Wer mag, schnippelt und rührt mit.
            </p>
            <p>
              Diäten, Unverträglichkeiten, Diabetes oder pürierte Kost berücksichtigen wir
              selbstverständlich. Getränke stehen den ganzen Tag bereit.
            </p>
          </EditorialRow>
        </div>
      </section>

      {/* Full-bleed band */}
      <section className="relative isolate overflow-hidden text-ivory">
        <ParallaxImage
          src={img.park}
          alt="Parkweg unter alten Eichen mit Blick auf eine Backsteinkirche"
          className="absolute inset-0 -z-10 size-full"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-forest-deep/55" />
        <div className={cn(wrap, "py-36 md:py-52")}>
          <Reveal className="max-w-3xl">
            <Eyebrow tone="ivory">Die Lage</Eyebrow>
            <p className="mt-8 font-display text-4xl leading-[1.1] md:text-6xl">
              Zwischen Klosterkirche St. Marien und Amtsgarten – ein paar Schritte zum Café, zum
              Arzt, ins <em className="text-gold">Grüne</em>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Room availability */}
      <section className="bg-sand py-28 md:py-36">
        <div className={wrap}>
          <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-2xl">
              <Eyebrow>Freie Zimmer ab 01.02.2027</Eyebrow>
              <h2 className="mt-8 text-5xl md:text-6xl">
                Aktuelle <Accent>Verfügbarkeit</Accent>
              </h2>
            </div>
            <Button asChild variant="forest" size="pill">
              <Link to="/kontakt" search={{ interesse: "WG-Zimmer" }}>
                Zimmer anfragen <Arrow />
              </Link>
            </Button>
          </Reveal>
          <Reveal delay={0.1}>
            <RoomBoard />
          </Reveal>
        </div>
      </section>

      {/* Ambulatory services */}
      <section className="py-28 md:py-40">
        <div className={wrap}>
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow>Ambulanter Betreuungsdienst</Eyebrow>
              <h2 className="mt-8 text-5xl md:text-7xl">
                Ihr verlässlicher <Accent>Alltagsengel</Accent> – auch zu Hause.
              </h2>
            </div>
            <p className="text-muted-foreground lg:col-span-4 lg:col-start-9">
              Bei uns sind Sie nicht nur eine Nummer, die versorgt wird, sondern Sie haben einen
              verlässlichen Alltagsengel, der Ihnen hilfreich zur Seite steht.
            </p>
          </Reveal>

          <div className="mt-16 grid border-y border-border md:grid-cols-3 md:divide-x md:divide-border">
            {SERVICES.map((service, i) => (
              <Reveal key={service.title} delay={i * 0.1}>
                <article className="group h-full border-b border-border px-0 py-12 transition-colors duration-500 last:border-b-0 hover:bg-paper md:border-b-0 md:px-10">
                  <span className="font-display text-3xl italic text-gold">{service.n}</span>
                  <h3 className="mt-6 text-4xl">{service.title}</h3>
                  <ul className="mt-8">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="border-t border-border py-3.5 text-[0.95rem] text-muted-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-12">
            <Button asChild variant="line" size="pill">
              <Link to="/leistungen">
                Alle Leistungen ansehen <Arrow />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Cost calculator teaser */}
      <section className="border-t border-border bg-paper">
        <div className={cn(wrap, "grid gap-14 py-28 md:py-36 lg:grid-cols-12 lg:items-center")}>
          <Reveal className="lg:col-span-5">
            <Photo
              src={img.papers}
              alt="Gemeinsames Ausfüllen von Antragsunterlagen"
              className="aspect-[5/4] w-full"
            />
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-6 lg:col-start-7">
            <Eyebrow>Kosten & Rechner</Eyebrow>
            <h2 className="mt-8 text-5xl md:text-6xl">
              Was übernimmt die <Accent>Pflegekasse</Accent>?
            </h2>
            <p className="mt-8 max-w-lg text-muted-foreground">
              Mit unserem Kostenrechner sehen Sie in wenigen Sekunden, was Alltagsbegleitung im
              Monat kostet – und welcher Teil über die Pflegekasse abgerechnet werden kann.
            </p>
            <p className="mt-10 flex items-baseline gap-4">
              <span className="font-display text-7xl leading-none text-forest">131 €</span>
              <span className="max-w-[14rem] text-sm text-muted-foreground">
                Entlastungsbetrag pro Monat – schon ab Pflegegrad 1
              </span>
            </p>
            <Button asChild variant="forest" size="pill" className="mt-10">
              <Link to="/kosten">
                Zum Kostenrechner <Arrow />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* News */}
      {news.length > 0 ? (
        <section className="py-28 md:py-36" aria-labelledby="news-title">
          <div className={wrap}>
            <Reveal>
              <Eyebrow>Neuigkeiten</Eyebrow>
              <h2 id="news-title" className="mt-8 text-5xl md:text-6xl">
                Aus dem <Accent>Klosterhof</Accent>
              </h2>
            </Reveal>
            <div className="mt-14 border-b border-border">
              {news.slice(0, 4).map((item) => (
                <Reveal key={item.id}>
                  <article className="grid gap-3 border-t border-border py-9 md:grid-cols-12 md:gap-8">
                    <time
                      dateTime={item.date}
                      className="eyebrow pt-2 text-clay-deep md:col-span-3"
                    >
                      {formatDate(item.date)}
                    </time>
                    <h3 className="text-3xl md:col-span-4">{item.title}</h3>
                    <p className="text-muted-foreground md:col-span-5">{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <Voices />

      {/* FAQ */}
      <section className="py-28 md:py-40">
        <div className={cn(wrap, "grid gap-14 lg:grid-cols-12")}>
          <Reveal className="lg:col-span-4">
            <Eyebrow>Häufige Fragen</Eyebrow>
            <h2 className="mt-8 text-5xl md:text-6xl">
              Gut zu <Accent>wissen</Accent>
            </h2>
            <p className="mt-8 text-muted-foreground">
              Ihre Frage ist nicht dabei? Rufen Sie uns an – wir nehmen uns Zeit.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
            <Faq items={FAQ.slice(0, 6)} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
