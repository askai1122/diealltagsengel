import type { ReactNode } from "react";

import { Eyebrow, wrap } from "./kit";
import { SiteLayout } from "./SiteLayout";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <SiteLayout>
      <article className={`${wrap} max-w-3xl pb-28 pt-44 md:pt-56`}>
        <Eyebrow>Rechtliches</Eyebrow>
        <h1 className="mt-7 text-5xl md:text-7xl">{title}</h1>
        <div className="mt-14 space-y-10 [&_h2]:mb-3 [&_h2]:text-3xl [&_p]:text-muted-foreground [&_a]:text-forest [&_a]:underline [&_a]:decoration-gold [&_a]:underline-offset-4">
          {children}
        </div>
        <p className="mt-16 border-t border-border pt-6 text-sm text-muted-foreground">
          Hinweis: Dies ist eine Demo-Website. Die rechtlichen Texte sind Platzhalter und müssen vor
          einer Veröffentlichung geprüft und ergänzt werden.
        </p>
      </article>
    </SiteLayout>
  );
}
