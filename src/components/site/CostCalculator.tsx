import { useState } from "react";

import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  ENTLASTUNGSBETRAG,
  SERVICES,
  estimate,
  euro,
  type Pflegegrad,
  type ServiceId,
} from "@/lib/calculator";
import { cn } from "@/lib/utils";

const GRADES: Pflegegrad[] = [1, 2, 3, 4, 5];

export function CostCalculator() {
  const [pflegegrad, setPflegegrad] = useState<Pflegegrad>(2);
  const [hours, setHours] = useState(3);
  const [services, setServices] = useState<ServiceId[]>(["haushalt", "begleitung"]);
  const [useUmwandlung, setUseUmwandlung] = useState(true);

  const result = estimate({ pflegegrad, hoursPerWeek: hours, services, useUmwandlung });
  const share = result.cost > 0 ? Math.round((result.covered / result.cost) * 100) : 0;

  const toggle = (id: ServiceId, on: boolean) =>
    setServices((list) => (on ? [...list, id] : list.filter((s) => s !== id)));

  return (
    <div className="grid border border-border lg:grid-cols-12">
      <div className="space-y-12 bg-paper p-8 md:p-12 lg:col-span-7">
        <fieldset>
          <legend className="eyebrow text-clay-deep">01 · Ihr Pflegegrad</legend>
          <div role="radiogroup" aria-label="Pflegegrad" className="mt-5 flex flex-wrap gap-3">
            {GRADES.map((grade) => (
              <button
                key={grade}
                type="button"
                role="radio"
                aria-checked={pflegegrad === grade}
                aria-label={`Pflegegrad ${grade}`}
                onClick={() => setPflegegrad(grade)}
                className={cn(
                  "grid size-14 cursor-pointer place-items-center rounded-full border font-display text-2xl transition-colors duration-300",
                  pflegegrad === grade
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-primary/30 text-primary hover:border-primary",
                )}
              >
                {grade}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <div className="flex items-end justify-between gap-6">
            <p id="hours-label" className="eyebrow text-clay-deep">
              02 · Stunden pro Woche
            </p>
            <p className="font-display text-5xl leading-none" data-testid="calc-hours">
              {hours}
              <span className="ml-2 text-lg italic text-muted-foreground">Std.</span>
            </p>
          </div>
          <Slider
            className="mt-6"
            min={1}
            max={20}
            step={1}
            value={[hours]}
            onValueChange={(v) => setHours(v[0] ?? hours)}
            thumbLabel="Stunden pro Woche"
          />
          <div className="mt-2 flex justify-between text-sm text-muted-foreground">
            <span>1 Std.</span>
            <span>20 Std.</span>
          </div>
        </div>

        <fieldset>
          <legend className="eyebrow text-clay-deep">03 · Gewünschte Leistungen</legend>
          <ul className="mt-3">
            {SERVICES.map((service) => (
              <li
                key={service.id}
                className="flex items-center justify-between gap-6 border-b border-border py-4"
              >
                <label htmlFor={`svc-${service.id}`} className="cursor-pointer">
                  <span className="block font-display text-xl">{service.label}</span>
                  <span className="text-sm text-muted-foreground">
                    {service.hint} · ca. {service.rate} € pro Stunde
                  </span>
                </label>
                <Switch
                  id={`svc-${service.id}`}
                  checked={services.includes(service.id)}
                  onCheckedChange={(on) => toggle(service.id, on)}
                />
              </li>
            ))}
            <li className="flex items-center justify-between gap-6 py-4">
              <label htmlFor="umwandlung" className="cursor-pointer">
                <span className="block font-display text-xl">Umwandlungsanspruch nutzen</span>
                <span className="text-sm text-muted-foreground">
                  Bis zu 40 % der Pflegesachleistung für Alltagsunterstützung (ab Pflegegrad 2)
                </span>
              </label>
              <Switch id="umwandlung" checked={useUmwandlung} onCheckedChange={setUseUmwandlung} />
            </li>
          </ul>
        </fieldset>
      </div>

      <div
        className="flex flex-col bg-forest p-8 text-ivory md:p-12 lg:col-span-5"
        aria-live="polite"
      >
        <p className="eyebrow text-gold">Ihre Schätzung pro Monat</p>
        <p className="mt-6 font-display text-7xl leading-none md:text-8xl" data-testid="calc-cost">
          {euro(result.cost)}
        </p>
        <p className="mt-3 text-sm text-ivory/65">
          {result.hoursPerMonth.toLocaleString("de-DE", { maximumFractionDigits: 1 })} Stunden im
          Monat
          {result.rate > 0 ? ` · Ø ${result.rate.toLocaleString("de-DE")} € pro Stunde` : ""}
        </p>

        <div className="mt-10 h-2 overflow-hidden rounded-full bg-ivory/15" aria-hidden>
          <div
            className="h-full bg-gold transition-[width] duration-700 ease-out"
            style={{ width: `${share}%` }}
          />
        </div>

        <dl className="mt-8 space-y-4">
          <div className="flex items-baseline justify-between gap-4 border-b border-ivory/15 pb-4">
            <dt className="text-ivory/75">Mögliche Übernahme durch die Pflegekasse</dt>
            <dd className="font-display text-3xl text-gold" data-testid="calc-covered">
              {euro(result.covered)}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-b border-ivory/15 pb-4">
            <dt className="text-ivory/75">Ihr voraussichtlicher Eigenanteil</dt>
            <dd className="font-display text-3xl" data-testid="calc-own">
              {euro(result.own)}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-sm text-ivory/60">Verfügbares Budget der Pflegekasse</dt>
            <dd className="text-sm text-ivory/80">{euro(result.budget)}</dd>
          </div>
        </dl>

        {services.length === 0 ? (
          <p className="mt-8 text-sm text-gold">Bitte wählen Sie mindestens eine Leistung aus.</p>
        ) : null}

        <p className="mt-auto pt-10 text-[0.8rem] leading-relaxed text-ivory/55">
          Unverbindliche Beispielrechnung. Grundlage: Entlastungsbetrag {ENTLASTUNGSBETRAG} €
          monatlich und Pflegesachleistungen nach SGB XI (Beträge seit 01.01.2025), Stundensätze als
          Richtwerte. Ihren tatsächlichen Anspruch klären wir gemeinsam mit Ihrer Pflegekasse.
        </p>
      </div>
    </div>
  );
}
