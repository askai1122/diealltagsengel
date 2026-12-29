import { describe, expect, it } from "vitest";

import { estimate } from "@/lib/calculator";

describe("Kostenrechner", () => {
  it("covers small needs fully with the Entlastungsbetrag from Pflegegrad 1", () => {
    // 1 h/week household help: 4.33 h × 36 € = 156 €, Pflegekasse pays 131 €.
    const r = estimate({
      pflegegrad: 1,
      hoursPerWeek: 1,
      services: ["haushalt"],
      useUmwandlung: true,
    });
    expect(r.cost).toBe(156);
    expect(r.budget).toBe(131);
    expect(r.covered).toBe(131);
    expect(r.own).toBe(25);
  });

  it("adds 40 % of the Pflegesachleistung when conversion is used", () => {
    // Pflegegrad 3: 131 € + 40 % of 1.497 € (599 €) = 730 €.
    const r = estimate({
      pflegegrad: 3,
      hoursPerWeek: 4,
      services: ["begleitung"],
      useUmwandlung: true,
    });
    expect(r.budget).toBe(730);
    expect(r.cost).toBe(658);
    expect(r.own).toBe(0);
  });

  it("never covers more than the cost and costs nothing without a service", () => {
    const none = estimate({ pflegegrad: 5, hoursPerWeek: 10, services: [], useUmwandlung: true });
    expect(none.cost).toBe(0);
    expect(none.covered).toBe(0);
    const without = estimate({
      pflegegrad: 5,
      hoursPerWeek: 10,
      services: ["haushalt", "termine"],
      useUmwandlung: false,
    });
    expect(without.budget).toBe(131);
    expect(without.cost).toBe(1602);
    expect(without.own).toBe(1471);
  });
});
