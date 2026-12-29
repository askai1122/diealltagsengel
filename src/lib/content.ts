// Static German copy shared between pages.

export const CONTACT = {
  person: "Anja Schiel",
  company: "Die Alltagsengel",
  street: "Moorhauser Landstr. 18",
  city: "28865 Lilienthal",
  wgStreet: "Klosterstraße 12",
  wgCity: "28865 Lilienthal",
  instagram: "die_alltagsengel_lilienthal",
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ: FaqItem[] = [
  {
    q: "Wann eröffnet die Wohngemeinschaft im Klosterhof?",
    a: "Am 1. Februar 2027. Der barrierefreie Umbau läuft seit Mitte 2026, die Zimmer können bereits jetzt reserviert werden. Gern laden wir Sie vorab zu einem Info-Nachmittag ein.",
  },
  {
    q: "Für wen ist die Wohngemeinschaft gedacht?",
    a: "Für Menschen ab etwa 65 Jahren, in der Regel mit Pflegegrad 2 bis 5 und ärztlicher Diagnose, die offen für ein Leben in Gemeinschaft sind. Ohne Pflegegrad wird die 24-Stunden-Betreuung privat getragen. Auch Paare sind herzlich willkommen.",
  },
  {
    q: "Kann ich mein Zimmer selbst einrichten?",
    a: "Ja. Sie bringen Ihre eigenen Möbel, Bilder und Erinnerungsstücke mit. Jedes Zimmer ist abschließbar, bietet Platz für ein Pflegebett und hat Anschlüsse für Fernsehen, Telefon und Internet. Unsere Mitarbeitenden klopfen an und treten nur mit Ihrem Einverständnis ein.",
  },
  {
    q: "Wie ist die Betreuung organisiert?",
    a: "Gestuft und ganz nach Bedarf: Grundpflege durch einen ambulanten Pflegedienst, Behandlungspflege auf ärztliche Verordnung, hauswirtschaftliche Unterstützung und Alltagsbegleiter für Struktur und Gespräche. Dazu kommen eine 24-Stunden-Betreuung, Notrufsysteme und ein wöchentliches Plenum unter psychologischer Leitung.",
  },
  {
    q: "Wie setzen sich die Kosten zusammen?",
    a: "Aus Miete, Nebenkosten, Haushalts- und Betreuungspauschalen sowie den ambulanten Pflegeleistungen. Ein Teil kann über die Pflegekasse abgerechnet werden (Pflegegeld bzw. Pflegesachleistungen). Wir beraten Sie zu Kostenübernahme, Entlastungsleistungen und Verhinderungspflege und helfen bei den Anträgen.",
  },
  {
    q: "Muss ich an den Aktivitäten teilnehmen?",
    a: "Nein. Kochen und Backen, Vorlesen, Singrunden oder Spaziergänge im Amtsgarten sind Angebote. Die Teilnahme ist immer freiwillig, und der Tagesrhythmus wird gemeinsam abgestimmt, nie starr vorgegeben.",
  },
  {
    q: "Können Angehörige jederzeit zu Besuch kommen?",
    a: "Ja. Besuche sind flexibel möglich. Angehörige feiern Feste mit, nehmen an Aktivitäten teil und tauschen sich regelmäßig mit dem Betreuungsteam aus.",
  },
];
