import { createFileRoute, Link } from "@tanstack/react-router";

import { CtaBand } from "@/components/site/CtaBand";
import { Accent, Arrow, Eyebrow, PageHero, Photo, Reveal, wrap } from "@/components/site/kit";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { CONTACT, telHref } from "@/lib/content";
import { img } from "@/lib/images";
import { useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";

const TITLE = "Über uns – Die Alltagsengel aus Lilienthal";
const DESCRIPTION =
  "Die Alltagsengel: ambulanter Betreuungsdienst mit Hauptsitz in Lilienthal. Ihre Ansprechpartnerin Anja Schiel, unsere Werte und unsere Anerkennung.";

export const Route = createFileRoute("/ueber-uns")({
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
  component: UeberUns,
});

const VALUES = [
  {
    title: "Verlässlichkeit",
    text: "Ein fester Alltagsengel statt wechselnder Gesichter – jemand, auf den Sie sich verlassen können.",
  },
  {
    title: "Respekt",
    text: "Wir klopfen an. Ihre Privatsphäre, Ihr Tempo und Ihre Gewohnheiten gehen vor.",
  },
  {
    title: "Selbstständigkeit",
    text: "Hilfe zur Selbsthilfe: Wir unterstützen, ohne Ihnen etwas aus der Hand zu nehmen.",
  },
  {
    title: "Gemeinschaft",
    text: "Gemeinsam statt einsam – zu Hause wie in unserer Wohngemeinschaft im Klosterhof.",
  },
];

function UeberUns() {
  const { content } = useAppState();
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Über uns"
        title={
          <>
            Für ein <Accent>sorgenfreies</Accent> Leben!
          </>
        }
        intro="Die Alltagsengel sind ein ambulanter Betreuungsdienst mit Hauptsitz in Lilienthal. Wir sorgen dafür, dass Menschen im Alter gut begleitet sind – zu Hause und bald auch im Klosterhof."
        image={img.together}
        imageAlt="Viele Hände liegen als Zeichen des Zusammenhalts übereinander"
      />

      <section className="border-t border-border py-28 md:py-36">
        <div className={cn(wrap, "grid gap-16 lg:grid-cols-12")}>
          <Reveal className="lg:col-span-5">
            <Eyebrow>Unsere Geschichte</Eyebrow>
            <h2 className="mt-8 text-5xl md:text-6xl">
              Vom Alltagsengel zur <Accent>Wohngemeinschaft</Accent>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="space-y-6 text-lg lg:col-span-6 lg:col-start-7">
            <p>
              Als ambulanter Betreuungsdienst begleiten wir Menschen in ihrem Alltag: im Haushalt,
              bei Einkäufen und Terminen, mit Zeit für Gespräche und mit Beratung rund um Pflegegrad
              und Leistungen.
            </p>
            <p className="text-muted-foreground">
              Bei uns sind Sie nicht nur eine Nummer, die versorgt wird, sondern Sie haben einen
              verlässlichen Alltagsengel, der Ihnen hilfreich zur Seite steht.
            </p>
            <p className="text-muted-foreground">
              Mit der Senioren-Wohngemeinschaft im Klosterhof Lilienthal gehen wir den nächsten
              Schritt: unsere erste betreute Wohngemeinschaft für zehn Bewohnerinnen und Bewohner,
              mitten im historischen Ortskern. Eröffnung ist am 1. Februar 2027.
            </p>
            <Button asChild variant="line" size="pill">
              <Link to="/wohngemeinschaft">
                Zur Wohngemeinschaft <Arrow />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand py-28 md:py-36">
        <div className={cn(wrap, "grid gap-14 lg:grid-cols-12 lg:items-center")}>
          <Reveal className="lg:col-span-4">
            <div className="arch flex aspect-[4/5] flex-col items-center justify-center border border-gold/70 bg-forest text-ivory">
              <span className="font-display text-[7rem] italic leading-none text-gold">AS</span>
              <span className="eyebrow mt-6 text-ivory/70">Ihre Ansprechpartnerin</span>
            </div>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-7 lg:col-start-6">
            <Eyebrow>Persönlich für Sie da</Eyebrow>
            <h2 className="mt-8 text-5xl md:text-7xl">{CONTACT.person}</h2>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Anja Schiel ist Ihre Ansprechpartnerin bei den Alltagsengeln – für die
              Wohngemeinschaft im Klosterhof ebenso wie für Alltagsbegleitung und Beratung.
            </p>
            <dl className="mt-10 grid gap-x-10 border-t border-input sm:grid-cols-2">
              <div className="border-b border-input py-5">
                <dt className="eyebrow text-clay-deep">Telefon</dt>
                <dd className="mt-2 font-display text-3xl">
                  <a href={telHref(content.phone)} className="hover:text-clay-deep">
                    {content.phone}
                  </a>
                </dd>
              </div>
              <div className="border-b border-input py-5">
                <dt className="eyebrow text-clay-deep">Mobil</dt>
                <dd className="mt-2 font-display text-3xl">
                  <a href={telHref(content.mobile)} className="hover:text-clay-deep">
                    {content.mobile}
                  </a>
                </dd>
              </div>
              <div className="border-b border-input py-5">
                <dt className="eyebrow text-clay-deep">E-Mail</dt>
                <dd className="mt-2 break-all text-lg">
                  <a href={`mailto:${content.email}`} className="hover:text-clay-deep">
                    {content.email}
                  </a>
                </dd>
              </div>
              <div className="border-b border-input py-5">
                <dt className="eyebrow text-clay-deep">Anschrift</dt>
                <dd className="mt-2 text-lg">
                  {CONTACT.street}, {CONTACT.city}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="py-28 md:py-36">
        <div className={wrap}>
          <Reveal>
            <Eyebrow>Unsere Werte</Eyebrow>
            <h2 className="mt-8 max-w-3xl text-5xl md:text-6xl">
              Woran Sie uns <Accent>erkennen</Accent>
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-x-12 md:grid-cols-2">
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={(i % 2) * 0.1}>
                <article className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 border-t border-border py-10">
                  <span className="font-display text-3xl italic text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-4xl">{value.title}</h3>
                    <p className="mt-3 text-muted-foreground">{value.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest py-28 text-ivory md:py-36">
        <div className={cn(wrap, "grid gap-14 lg:grid-cols-12 lg:items-center")}>
          <Reveal className="lg:col-span-6">
            <Eyebrow tone="gold">Anerkennung</Eyebrow>
            <h2 className="mt-8 text-5xl md:text-6xl">
              Geprüft, anerkannt – und <Accent tone="gold">im Radio</Accent> zu hören.
            </h2>
            <ul className="mt-10">
              {[
                "Anerkannt vom Niedersächsischen Landesamt für haushaltsnahe Dienstleistungen",
                "Kostenübernahme durch die Pflegekasse ab Pflegegrad 1 möglich",
                "Eigener Radiospot auf Antenne Niedersachsen",
              ].map((line) => (
                <li key={line} className="border-t border-ivory/15 py-5 text-lg text-ivory/85">
                  {line}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-5 lg:col-start-8">
            <Photo
              src={img.walk}
              alt="Begleitung beim Spaziergang im herbstlichen Park"
              arch
              className="aspect-[4/5] w-full"
            />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </SiteLayout>
  );
}
