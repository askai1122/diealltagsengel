import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { CONTACT, telHref } from "@/lib/content";
import { useAppState } from "@/lib/store";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: "Impressum – Die Alltagsengel" },
      {
        name: "description",
        content: "Impressum der Alltagsengel, ambulanter Betreuungsdienst in Lilienthal.",
      },
      { property: "og:title", content: "Impressum – Die Alltagsengel" },
      {
        property: "og:description",
        content: "Impressum der Alltagsengel, ambulanter Betreuungsdienst in Lilienthal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Impressum,
});

function Impressum() {
  const { content } = useAppState();
  return (
    <LegalPage title="Impressum">
      <section>
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          {CONTACT.company} – Ambulanter Betreuungsdienst
          <br />
          {CONTACT.person}
          <br />
          {CONTACT.street}
          <br />
          {CONTACT.city}
        </p>
      </section>
      <section>
        <h2>Kontakt</h2>
        <p>
          Telefon: <a href={telHref(content.phone)}>{content.phone}</a>
          <br />
          Mobil: <a href={telHref(content.mobile)}>{content.mobile}</a>
          <br />
          E-Mail: <a href={`mailto:${content.email}`}>{content.email}</a>
        </p>
      </section>
      <section>
        <h2>Verantwortlich für den Inhalt</h2>
        <p>
          {CONTACT.person}, {CONTACT.street}, {CONTACT.city}
        </p>
      </section>
      <section>
        <h2>Standort Wohngemeinschaft</h2>
        <p>
          Senioren-Wohngemeinschaft im Klosterhof Lilienthal, {CONTACT.wgStreet}, {CONTACT.wgCity}
        </p>
      </section>
      <section>
        <h2>Haftung für Inhalte und Links</h2>
        <p>
          Die Inhalte dieser Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit,
          Vollständigkeit und Aktualität der Inhalte sowie für Inhalte externer Links können wir
          jedoch keine Gewähr übernehmen.
        </p>
      </section>
    </LegalPage>
  );
}
