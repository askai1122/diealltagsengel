import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { CONTACT } from "@/lib/content";
import { useAppState } from "@/lib/store";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: "Datenschutz – Die Alltagsengel" },
      {
        name: "description",
        content: "Datenschutzhinweise der Alltagsengel, ambulanter Betreuungsdienst in Lilienthal.",
      },
      { property: "og:title", content: "Datenschutz – Die Alltagsengel" },
      {
        property: "og:description",
        content: "Datenschutzhinweise der Alltagsengel, ambulanter Betreuungsdienst in Lilienthal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Datenschutz,
});

function Datenschutz() {
  const { content } = useAppState();
  return (
    <LegalPage title="Datenschutz">
      <section>
        <h2>Verantwortliche Stelle</h2>
        <p>
          {CONTACT.company}, {CONTACT.person}, {CONTACT.street}, {CONTACT.city} ·{" "}
          <a href={`mailto:${content.email}`}>{content.email}</a>
        </p>
      </section>
      <section>
        <h2>Kontaktformular</h2>
        <p>
          In dieser Demo-Version werden Angaben aus dem Kontaktformular ausschließlich im Speicher
          Ihres eigenen Browsers abgelegt und nicht an einen Server übertragen.
        </p>
      </section>
      <section>
        <h2>Schriften und Bilder</h2>
        <p>
          Diese Seite lädt Schriften von Google Fonts und einzelne Bilder von Unsplash. Dabei wird
          Ihre IP-Adresse an diese Anbieter übermittelt.
        </p>
      </section>
      <section>
        <h2>Ihre Rechte</h2>
        <p>
          Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der
          Verarbeitung Ihrer personenbezogenen Daten sowie ein Beschwerderecht bei der zuständigen
          Aufsichtsbehörde.
        </p>
      </section>
    </LegalPage>
  );
}
