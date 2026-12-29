import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { InquiryForm } from "@/components/site/InquiryForm";
import { Accent, Eyebrow, PageHero, Reveal, wrap } from "@/components/site/kit";
import { SiteLayout } from "@/components/site/SiteLayout";
import { StylizedMap } from "@/components/site/StylizedMap";
import { CONTACT, telHref } from "@/lib/content";
import { img } from "@/lib/images";
import { useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";

const TITLE = "Kontakt – Kennenlernen vereinbaren | Die Alltagsengel";
const DESCRIPTION =
  "Kontakt zu den Alltagsengeln in Lilienthal: Anja Schiel, Tel. 04298 – 2769 788. Jetzt Zimmer in der Wohngemeinschaft Klosterhof oder Beratung anfragen.";

export const Route = createFileRoute("/kontakt")({
  validateSearch: (search: Record<string, unknown>): { interesse?: string } => {
    const value = search["interesse"];
    return typeof value === "string" ? { interesse: value } : {};
  },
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
  component: Kontakt,
});

function Kontakt() {
  const { interesse } = Route.useSearch();
  const { content } = useAppState();

  const cards = [
    {
      icon: Phone,
      label: "Telefon",
      value: content.phone,
      href: telHref(content.phone),
      note: `Mobil ${content.mobile}`,
    },
    {
      icon: Mail,
      label: "E-Mail",
      value: content.email,
      href: `mailto:${content.email}`,
      note: "Wir antworten persönlich",
    },
    { icon: MapPin, label: "Büro", value: CONTACT.street, href: undefined, note: CONTACT.city },
    {
      icon: Clock,
      label: "Beratung",
      value: "Nach Vereinbarung",
      href: undefined,
      note: "Telefonisch, bei Ihnen zu Hause oder im Klosterhof",
    },
  ];

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Kontakt"
        title={
          <>
            Schön, dass Sie sich <Accent>melden.</Accent>
          </>
        }
        intro="Ob Zimmer im Klosterhof, Alltagsbegleitung oder eine Frage zur Kostenübernahme: Anja Schiel und das Team der Alltagsengel sind gern für Sie da."
        image={img.phone}
        imageAlt="Ein klassisches Telefon auf einem Holztisch"
      />

      <section className="border-t border-border py-24 md:py-32">
        <div className={cn(wrap, "grid gap-16 lg:grid-cols-12")}>
          <Reveal className="lg:col-span-7">
            <Eyebrow>Ihre Anfrage</Eyebrow>
            <h2 className="mb-12 mt-8 text-5xl md:text-6xl">
              Schreiben Sie <Accent>uns</Accent>
            </h2>
            <InquiryForm {...(interesse ? { initialInterest: interesse } : {})} />
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            <Eyebrow>Direkter Draht</Eyebrow>
            <p className="mt-6 font-display text-3xl">{CONTACT.person}</p>
            <p className="text-muted-foreground">{CONTACT.company}</p>
            <ul className="mt-8 border-b border-border">
              {cards.map((card) => (
                <li key={card.label} className="flex gap-5 border-t border-border py-6">
                  <card.icon
                    className="mt-1 size-5 shrink-0 text-clay-deep"
                    strokeWidth={1.4}
                    aria-hidden
                  />
                  <div className="min-w-0">
                    <p className="eyebrow text-muted-foreground">{card.label}</p>
                    {card.href ? (
                      <a
                        href={card.href}
                        className="mt-1 block break-words font-display text-2xl hover:text-clay-deep"
                      >
                        {card.value}
                      </a>
                    ) : (
                      <p className="mt-1 font-display text-2xl">{card.value}</p>
                    )}
                    <p className="text-[0.92rem] text-muted-foreground">{card.note}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a
              href={`https://www.instagram.com/${CONTACT.instagram}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block break-all text-[0.95rem] text-forest underline decoration-gold underline-offset-4"
            >
              Instagram @{CONTACT.instagram}
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand py-24 md:py-32">
        <div className={cn(wrap, "grid gap-14 lg:grid-cols-12 lg:items-center")}>
          <Reveal className="lg:col-span-4">
            <Eyebrow>So finden Sie uns</Eyebrow>
            <h2 className="mt-8 text-5xl">
              Wohngemeinschaft im <Accent>Klosterhof</Accent>
            </h2>
            <address className="mt-8 text-lg not-italic text-muted-foreground">
              {CONTACT.wgStreet}
              <br />
              {CONTACT.wgCity}
            </address>
            <p className="mt-6 text-muted-foreground">
              Im historischen Ortskern, neben der Klosterkirche St. Marien und dem Amtsgarten. Zu
              unseren Info-Nachmittagen laden wir Sie gern persönlich ein.
            </p>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-7 lg:col-start-6">
            <StylizedMap />
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
