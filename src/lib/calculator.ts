// Cost estimate for ambulatory everyday support. Benefit amounts are the statutory
// values valid since 01.01.2025 (SGB XI); hourly rates are demo assumptions.

export type Pflegegrad = 1 | 2 | 3 | 4 | 5;

/** Entlastungsbetrag (§ 45b SGB XI), monthly, Pflegegrad 1–5. */
export const ENTLASTUNGSBETRAG = 131;

/** Pflegesachleistungen (§ 36 SGB XI), monthly. */
export const SACHLEISTUNG: Record<Pflegegrad, number> = {
  1: 0,
  2: 796,
  3: 1497,
  4: 1859,
  5: 2299,
};

/** Up to 40 % of the Sachleistung may be converted for recognised everyday support. */
export const UMWANDLUNG_SHARE = 0.4;

export const WEEKS_PER_MONTH = 4.33;

export const SERVICES = [
  {
    id: "haushalt",
    label: "Hauswirtschaftliche Hilfe",
    hint: "Reinigung, Wäsche, Einkauf",
    rate: 36,
  },
  {
    id: "begleitung",
    label: "Alltagsbegleitung",
    hint: "Struktur, Gespräche, Aktivierung",
    rate: 38,
  },
  { id: "termine", label: "Begleitung zu Terminen", hint: "Arzt, Behörden, Einkäufe", rate: 38 },
] as const;

export type ServiceId = (typeof SERVICES)[number]["id"];

export interface EstimateInput {
  pflegegrad: Pflegegrad;
  hoursPerWeek: number;
  services: readonly ServiceId[];
  useUmwandlung: boolean;
}

export interface Estimate {
  /** Average hourly rate of the selected services. */
  rate: number;
  hoursPerMonth: number;
  /** Estimated monthly cost in whole euros. */
  cost: number;
  /** Monthly budget the Pflegekasse can provide. */
  budget: number;
  /** Part of the cost the Pflegekasse covers. */
  covered: number;
  /** Remaining own contribution. */
  own: number;
}

export function estimate(input: EstimateInput): Estimate {
  const selected = SERVICES.filter((s) => input.services.includes(s.id));
  const rate = selected.length ? selected.reduce((sum, s) => sum + s.rate, 0) / selected.length : 0;
  const hoursPerMonth = Math.max(0, input.hoursPerWeek) * WEEKS_PER_MONTH;
  const cost = Math.round(hoursPerMonth * rate);
  const budget =
    ENTLASTUNGSBETRAG +
    (input.useUmwandlung ? Math.round(SACHLEISTUNG[input.pflegegrad] * UMWANDLUNG_SHARE) : 0);
  const covered = Math.min(cost, budget);
  return { rate, hoursPerMonth, cost, budget, covered, own: cost - covered };
}

export function euro(value: number): string {
  return `${Math.round(value).toLocaleString("de-DE")} €`;
}
