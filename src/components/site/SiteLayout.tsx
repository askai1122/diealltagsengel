import { Link } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { AtSign, Mail, MapPin, Menu, Phone } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CONTACT, telHref } from "@/lib/content";
import { useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";

import { Arrow, wrap } from "./kit";
import { Logo } from "./Logo";

const NAV = [
  { to: "/wohngemeinschaft", label: "Wohngemeinschaft" },
  { to: "/leistungen", label: "Leistungen" },
  { to: "/kosten", label: "Kosten & Rechner" },
  { to: "/ueber-uns", label: "Über uns" },
  { to: "/kontakt", label: "Kontakt" },
] as const;

function Header({ overlay }: { overlay: boolean }) {
  const { content } = useAppState();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const light = overlay && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
        scrolled ? "border-border bg-ivory/85 backdrop-blur-md" : "border-transparent",
        !scrolled && !overlay && "bg-ivory",
      )}
    >
      <div
        className={cn(
          "overflow-hidden transition-[max-height,opacity] duration-500",
          scrolled ? "max-h-0 opacity-0" : "max-h-14 opacity-100",
        )}
      >
        <p
          className={cn(
            "eyebrow flex items-center justify-center gap-3 px-4 py-2.5 text-center text-ivory",
            light ? "bg-forest-deep/55" : "bg-forest",
          )}
        >
          <span className="size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
          <span>{content.announcement}</span>
          <span className="hidden opacity-70 sm:inline">
            · Senioren-WG im Klosterhof Lilienthal
          </span>
        </p>
      </div>

      <div className={cn(wrap, "flex h-20 items-center justify-between gap-6")}>
        <Link to="/" aria-label="Die Alltagsengel – zur Startseite" className="shrink-0">
          <Logo tone={light ? "ivory" : "forest"} />
        </Link>

        <nav
          aria-label="Hauptnavigation"
          className={cn(
            "hidden items-center gap-8 transition-colors duration-500 lg:flex",
            light ? "text-ivory" : "text-ink",
          )}
        >
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="relative py-2 text-[0.9rem] tracking-wide after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:scale-x-100"
              activeProps={{ className: "after:scale-x-100" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            asChild
            variant={light ? "ivory" : "forest"}
            size="pill-sm"
            className="hidden sm:inline-flex"
          >
            <Link to="/kontakt">
              Kennenlernen <Arrow />
            </Link>
          </Button>

          <Sheet>
            <SheetTrigger
              aria-label="Menü öffnen"
              className={cn(
                "grid size-11 cursor-pointer place-items-center rounded-full border transition-colors lg:hidden",
                light ? "border-ivory/50 text-ivory" : "border-primary/30 text-forest",
              )}
            >
              <Menu className="size-5" aria-hidden />
            </SheetTrigger>
            <SheetContent
              side="right"
              aria-describedby={undefined}
              className="flex w-full flex-col border-0 bg-forest p-8 text-ivory sm:max-w-md"
            >
              <SheetTitle className="eyebrow text-gold">Menü</SheetTitle>
              <nav aria-label="Mobile Navigation" className="mt-10 flex flex-col">
                <SheetClose asChild>
                  <Link to="/" className="border-b border-ivory/15 py-4 font-display text-3xl">
                    Start
                  </Link>
                </SheetClose>
                {NAV.map((item) => (
                  <SheetClose asChild key={item.to}>
                    <Link
                      to={item.to}
                      className="border-b border-ivory/15 py-4 font-display text-3xl"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto pt-10">
                <p className="eyebrow text-ivory/60">Wir sind für Sie da</p>
                <a href={telHref(content.phone)} className="mt-2 block font-display text-3xl">
                  {content.phone}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const { content } = useAppState();
  return (
    <footer className="bg-forest-deep text-ivory">
      <div className={cn(wrap, "grid gap-14 py-20 md:grid-cols-12")}>
        <div className="md:col-span-5">
          <Logo tone="ivory" />
          <p className="mt-8 max-w-sm font-display text-3xl italic leading-tight text-ivory/90">
            „Für ein sorgenfreies Leben!“
          </p>
          <p className="mt-6 max-w-sm text-sm text-ivory/65">
            Anerkannt vom Niedersächsischen Landesamt für haushaltsnahe Dienstleistungen.
            Kostenübernahme durch die Pflegekasse ab Pflegegrad 1 möglich.
          </p>
        </div>

        <nav aria-label="Seiten" className="md:col-span-2">
          <p className="eyebrow text-gold">Seiten</p>
          <ul className="mt-6 space-y-3 text-[0.95rem]">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-ivory/80 transition-colors hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="eyebrow text-gold">Wohngemeinschaft</p>
          <address className="mt-6 space-y-1 text-[0.95rem] not-italic text-ivory/80">
            <p>Klosterhof Lilienthal</p>
            <p>{CONTACT.wgStreet}</p>
            <p>{CONTACT.wgCity}</p>
          </address>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow text-gold">Kontakt</p>
          <address className="mt-6 space-y-3 text-[0.95rem] not-italic text-ivory/80">
            <p className="flex gap-3">
              <MapPin className="mt-1.5 size-4 shrink-0 text-gold" aria-hidden />
              <span>
                {CONTACT.person} · {CONTACT.company}
                <br />
                {CONTACT.street}, {CONTACT.city}
              </span>
            </p>
            <p className="flex gap-3">
              <Phone className="mt-1.5 size-4 shrink-0 text-gold" aria-hidden />
              <span>
                <a href={telHref(content.phone)} className="hover:text-ivory">
                  Tel. {content.phone}
                </a>
                <br />
                <a href={telHref(content.mobile)} className="hover:text-ivory">
                  Mobil {content.mobile}
                </a>
              </span>
            </p>
            <p className="flex gap-3">
              <Mail className="mt-1.5 size-4 shrink-0 text-gold" aria-hidden />
              <a href={`mailto:${content.email}`} className="break-all hover:text-ivory">
                {content.email}
              </a>
            </p>
            <p className="flex gap-3">
              <AtSign className="mt-1.5 size-4 shrink-0 text-gold" aria-hidden />
              <a
                href={`https://www.instagram.com/${CONTACT.instagram}`}
                target="_blank"
                rel="noreferrer"
                className="break-all hover:text-ivory"
              >
                Instagram @{CONTACT.instagram}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-ivory/12">
        <div
          className={cn(
            wrap,
            "flex flex-col gap-4 py-8 pb-24 text-sm text-ivory/60 md:flex-row md:items-center md:justify-between md:pb-8",
          )}
        >
          <p suppressHydrationWarning>© {new Date().getFullYear()} Die Alltagsengel · Lilienthal</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link to="/impressum" className="hover:text-ivory">
                Impressum
              </Link>
            </li>
            <li>
              <Link to="/datenschutz" className="hover:text-ivory">
                Datenschutz
              </Link>
            </li>
            <li>
              <Link to="/admin" className="hover:text-ivory">
                Verwaltung
              </Link>
            </li>
          </ul>
          <p>
            Demo-Website erstellt von{" "}
            <a
              href="https://zahriontech.com"
              target="_blank"
              rel="noreferrer"
              className="text-ivory/85 underline decoration-gold underline-offset-4 hover:text-ivory"
            >
              zahriontech.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function DemoBadge() {
  return (
    <a
      href="https://zahriontech.com"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-4 left-4 z-40 rounded-full border border-border bg-ivory px-4 py-2 text-[0.72rem] tracking-wide text-forest shadow-soft transition-transform duration-300 hover:-translate-y-0.5"
    >
      Demo by <span className="font-medium">zahriontech.com</span>
    </a>
  );
}

export function SiteLayout({
  children,
  overlayHeader = false,
}: {
  children: ReactNode;
  overlayHeader?: boolean;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
        <a
          href="#inhalt"
          className="sr-only z-[80] rounded-full bg-forest px-5 py-3 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Zum Inhalt springen
        </a>
        <Header overlay={overlayHeader} />
        <main id="inhalt">{children}</main>
        <Footer />
        <DemoBadge />
        <div className="grain-overlay" aria-hidden />
      </div>
    </MotionConfig>
  );
}
