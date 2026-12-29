// All dynamic demo data lives in the browser under one versioned localStorage key.
import { useSyncExternalStore } from "react";

export type RoomStatus = "frei" | "reserviert" | "belegt";
export type InquiryStatus = "neu" | "gelesen" | "erledigt";

export interface Room {
  id: number;
  name: string;
  size: number;
  status: RoomStatus;
  note: string;
}

export interface Inquiry {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  interest: string;
  callback: string;
  message: string;
  status: InquiryStatus;
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  text: string;
}

export interface SiteContent {
  heroHeadline: string;
  heroSubline: string;
  announcement: string;
  phone: string;
  mobile: string;
  email: string;
}

export interface AppState {
  version: 1;
  rooms: Room[];
  inquiries: Inquiry[];
  news: NewsItem[];
  content: SiteContent;
  adminPassword: string;
}

export const STORAGE_KEY = "alltagsengel:v1";
export const DEFAULT_PASSWORD = "alltagsengel2027";

const ROOM_SEED: Array<[number, RoomStatus, string]> = [
  [18, "frei", "Blick in den Innenhof"],
  [20, "reserviert", "Für Paare geeignet"],
  [17, "frei", "Morgensonne"],
  [19, "frei", "Nahe am Gemeinschaftsraum"],
  [20, "frei", "Für Paare geeignet"],
  [16, "frei", "Ruhige Lage zum Garten"],
  [18, "reserviert", "Blick zur Klosterkirche"],
  [19, "frei", "Direkt am Aufzug"],
  [17, "frei", "Abendsonne"],
  [20, "frei", "Zugang zur Terrasse"],
];

export const SEED: AppState = {
  version: 1,
  rooms: ROOM_SEED.map(([size, status, note], i) => ({
    id: i + 1,
    name: `Zimmer ${i + 1}`,
    size,
    status,
    note,
  })),
  inquiries: [],
  news: [
    {
      id: "news-3",
      date: "2026-12-01",
      title: "Zimmer ab sofort reservierbar",
      text: "Die zehn Zimmer im Klosterhof können ab sofort angefragt werden. Wir beraten Sie gern persönlich zu Kosten und Kostenübernahme.",
    },
    {
      id: "news-2",
      date: "2026-10-15",
      title: "Info-Nachmittage im Klosterhof",
      text: "Lernen Sie das Konzept, das Haus und unser Team kennen. Termine vereinbaren wir individuell – rufen Sie uns einfach an.",
    },
    {
      id: "news-1",
      date: "2026-07-01",
      title: "Barrierefreier Umbau gestartet",
      text: "Seit Mitte 2026 wird der Klosterhof barrierefrei umgebaut: stufenlose Zugänge, breite Türen, Aufzug und bodengleiche Duschen.",
    },
  ],
  content: {
    heroHeadline: "Gemeinsam statt einsam – Ihr neues Zuhause im Klosterhof.",
    heroSubline:
      "Im Klosterhof Lilienthal finden Anfang 2027 ältere Menschen ein Zuhause, das Ruhe, Geborgenheit und Gemeinschaft auf besondere Weise verbindet.",
    announcement: "Freie Zimmer ab 01.02.2027",
    phone: "04298 – 2769 788",
    mobile: "0170 99 06 466",
    email: "diealltagsengel@web.de",
  },
  adminPassword: DEFAULT_PASSWORD,
};

let cache: AppState | null = null;
const listeners = new Set<() => void>();

function isState(value: unknown): value is AppState {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Partial<AppState>;
  return (
    v.version === 1 &&
    Array.isArray(v.rooms) &&
    Array.isArray(v.inquiries) &&
    Array.isArray(v.news) &&
    typeof v.content === "object" &&
    v.content !== null
  );
}

function persist(state: AppState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage may be unavailable (private mode); the session still works in memory.
  }
}

export function getState(): AppState {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (isState(parsed)) {
        cache = {
          ...SEED,
          ...parsed,
          content: { ...SEED.content, ...parsed.content },
          adminPassword: parsed.adminPassword || DEFAULT_PASSWORD,
        };
        return cache;
      }
    }
  } catch {
    // fall through to the seed
  }
  cache = SEED;
  persist(cache);
  return cache;
}

function setState(update: (state: AppState) => AppState) {
  cache = update(getState());
  persist(cache);
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Live app state; renders the seed on the server and during hydration. */
export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getState, () => SEED);
}

export function countRooms(rooms: Room[]): Record<RoomStatus, number> {
  const counts: Record<RoomStatus, number> = { frei: 0, reserviert: 0, belegt: 0 };
  for (const room of rooms) counts[room.status] += 1;
  return counts;
}

export function formatDate(iso: string): string {
  const date = new Date(iso.length === 10 ? `${iso}T12:00:00Z` : iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Berlin",
  }).format(date);
}

export const actions = {
  updateRoom(id: number, patch: Partial<Omit<Room, "id">>) {
    setState((s) => ({
      ...s,
      rooms: s.rooms.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    }));
  },
  addInquiry(data: Omit<Inquiry, "id" | "createdAt" | "status">) {
    const inquiry: Inquiry = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      status: "neu",
    };
    setState((s) => ({ ...s, inquiries: [inquiry, ...s.inquiries] }));
  },
  setInquiryStatus(id: string, status: InquiryStatus) {
    setState((s) => ({
      ...s,
      inquiries: s.inquiries.map((i) => (i.id === id ? { ...i, status } : i)),
    }));
  },
  deleteInquiry(id: string) {
    setState((s) => ({ ...s, inquiries: s.inquiries.filter((i) => i.id !== id) }));
  },
  updateContent(patch: Partial<SiteContent>) {
    setState((s) => ({ ...s, content: { ...s.content, ...patch } }));
  },
  saveNews(item: Omit<NewsItem, "id"> & { id?: string }) {
    setState((s) => {
      const existing = item.id;
      if (existing && s.news.some((n) => n.id === existing)) {
        return {
          ...s,
          news: s.news.map((n) => (n.id === existing ? { ...n, ...item, id: existing } : n)),
        };
      }
      const created: NewsItem = { ...item, id: crypto.randomUUID() };
      return { ...s, news: [created, ...s.news] };
    });
  },
  deleteNews(id: string) {
    setState((s) => ({ ...s, news: s.news.filter((n) => n.id !== id) }));
  },
  setPassword(password: string) {
    setState((s) => ({ ...s, adminPassword: password }));
  },
  resetAll() {
    setState(() => SEED);
  },
};

export function inquiriesToCsv(inquiries: Inquiry[]): string {
  const head = [
    "Datum",
    "Name",
    "Telefon",
    "E-Mail",
    "Interesse",
    "Rückruf",
    "Nachricht",
    "Status",
  ];
  const cell = (value: string) => `"${value.replace(/"/g, '""')}"`;
  const rows = inquiries.map((i) =>
    [i.createdAt, i.name, i.phone, i.email, i.interest, i.callback, i.message, i.status]
      .map(cell)
      .join(";"),
  );
  return [head.map(cell).join(";"), ...rows].join("\r\n");
}
