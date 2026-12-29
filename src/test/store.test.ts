import { beforeEach, describe, expect, it } from "vitest";

import { DEFAULT_PASSWORD, actions, countRooms, getState, inquiriesToCsv } from "@/lib/store";

describe("Demo-Datenspeicher", () => {
  beforeEach(() => actions.resetAll());

  it("starts with ten rooms and the demo password", () => {
    expect(getState().rooms).toHaveLength(10);
    expect(getState().adminPassword).toBe(DEFAULT_PASSWORD);
  });

  it("reflects a room status change in the availability counts", () => {
    const before = countRooms(getState().rooms);
    actions.updateRoom(1, { status: "belegt" });
    const after = countRooms(getState().rooms);
    expect(after.belegt).toBe(before.belegt + 1);
    expect(after.frei).toBe(before.frei - 1);
  });

  it("stores an inquiry as new and exports it as CSV", () => {
    actions.addInquiry({
      name: 'Erika "Rika" Muster',
      phone: "0421 000000",
      email: "",
      interest: "WG-Zimmer",
      callback: "Vormittags",
      message: "Bitte um Rückruf",
    });
    const [inquiry] = getState().inquiries;
    expect(inquiry?.status).toBe("neu");
    const csv = inquiriesToCsv(getState().inquiries);
    expect(csv.split("\r\n")).toHaveLength(2);
    expect(csv).toContain('"Erika ""Rika"" Muster"');
  });
});
