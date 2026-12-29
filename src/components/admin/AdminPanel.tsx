import { Link } from "@tanstack/react-router";
import {
  BedDouble,
  Check,
  Download,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  LogOut,
  Mail,
  Newspaper,
  PenLine,
  Pencil,
  RotateCcw,
  Settings,
  Trash2,
} from "lucide-react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { Logo } from "@/components/site/Logo";
import { StatusBadge } from "@/components/site/RoomBoard";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  DEFAULT_PASSWORD,
  actions,
  countRooms,
  formatDate,
  inquiriesToCsv,
  useAppState,
  type AppState,
  type Inquiry,
  type InquiryStatus,
  type NewsItem,
  type RoomStatus,
} from "@/lib/store";
import { cn } from "@/lib/utils";

const SESSION_KEY = "alltagsengel:admin";

const TABS = [
  { id: "uebersicht", label: "Übersicht", icon: LayoutDashboard },
  { id: "zimmer", label: "Zimmer verwalten", icon: BedDouble },
  { id: "anfragen", label: "Anfragen", icon: Inbox },
  { id: "inhalte", label: "Inhalte bearbeiten", icon: PenLine },
  { id: "neuigkeiten", label: "Neuigkeiten", icon: Newspaper },
  { id: "einstellungen", label: "Einstellungen", icon: Settings },
] as const;

const field = "h-12 rounded-none border-input bg-paper text-base shadow-none";
const INQUIRY_CHIP: Record<InquiryStatus, string> = {
  neu: "bg-clay/20 text-clay-deep",
  gelesen: "bg-gold/35 text-ink",
  erledigt: "bg-sage/30 text-forest",
};

function Panel({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div>
      <p className="eyebrow text-clay-deep">Verwaltung</p>
      <h1 className="mt-4 text-4xl md:text-5xl">{title}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{intro}</p>
      <div className="mt-10">{children}</div>
    </div>
  );
}

function Login({ password, onSuccess }: { password: string; onSuccess: () => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (value === password) onSuccess();
    else setError(true);
  };

  return (
    <div className="grid min-h-screen place-items-center bg-forest px-6 py-16">
      <div className="arch w-full max-w-md border border-gold/60 bg-ivory px-8 pb-12 pt-24 text-center md:px-12">
        <Logo className="justify-center text-left" />
        <h1 className="mt-10 text-4xl">
          Willkommen <em className="italic text-clay">zurück</em>
        </h1>
        <p className="mt-3 text-muted-foreground">
          Bitte melden Sie sich an, um die Website zu verwalten.
        </p>
        <form onSubmit={submit} className="mt-8 text-left">
          <Label htmlFor="admin-password" className="eyebrow text-clay-deep">
            Passwort
          </Label>
          <Input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError(false);
            }}
            aria-invalid={error || undefined}
            aria-describedby={error ? "admin-password-error" : undefined}
            className={cn(field, "mt-3")}
          />
          {error ? (
            <p id="admin-password-error" role="alert" className="mt-2 text-sm text-destructive">
              Das Passwort stimmt leider nicht.
            </p>
          ) : null}
          <Button type="submit" variant="forest" size="pill" className="mt-6 w-full">
            Anmelden
          </Button>
        </form>
        {password === DEFAULT_PASSWORD ? (
          <p className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">
            Demo-Zugang:{" "}
            <code className="rounded bg-sand px-2 py-1 text-ink">{DEFAULT_PASSWORD}</code>
          </p>
        ) : null}
        <Link
          to="/"
          className="mt-6 inline-block text-sm text-forest underline decoration-gold underline-offset-4"
        >
          Zurück zur Website
        </Link>
      </div>
    </div>
  );
}

function Overview({ state }: { state: AppState }) {
  const counts = countRooms(state.rooms);
  const fresh = state.inquiries.filter((i) => i.status === "neu").length;
  const stats = [
    { label: "Zimmer frei", value: counts.frei },
    { label: "Reserviert", value: counts.reserviert },
    { label: "Belegt", value: counts.belegt },
    { label: "Neue Anfragen", value: fresh },
    { label: "Anfragen gesamt", value: state.inquiries.length },
  ];
  return (
    <Panel
      title="Übersicht"
      intro="Der aktuelle Stand der Wohngemeinschaft und Ihrer Anfragen auf einen Blick."
    >
      <dl className="grid grid-cols-2 border-l border-t border-border lg:grid-cols-5">
        {stats.map((stat) => (
          <div key={stat.label} className="border-b border-r border-border bg-paper p-6">
            <dd className="font-display text-6xl leading-none text-forest">{stat.value}</dd>
            <dt className="eyebrow mt-4 text-muted-foreground">{stat.label}</dt>
          </div>
        ))}
      </dl>

      <h2 className="mt-14 text-3xl">Letzte Anfragen</h2>
      {state.inquiries.length === 0 ? (
        <p className="mt-4 border border-dashed border-input p-8 text-muted-foreground">
          Noch keine Anfragen. Sobald jemand das Kontaktformular absendet, erscheint die Anfrage
          hier.
        </p>
      ) : (
        <ul className="mt-6 border-b border-border">
          {state.inquiries.slice(0, 5).map((inquiry) => (
            <li
              key={inquiry.id}
              className="grid gap-2 border-t border-border py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
            >
              <div className="min-w-0">
                <p className="truncate font-display text-2xl">{inquiry.name}</p>
                <p className="text-sm text-muted-foreground">
                  {inquiry.interest} · {formatDate(inquiry.createdAt)}
                </p>
              </div>
              <span
                className={cn(
                  "eyebrow w-fit rounded-full px-3 py-1.5 text-[0.62rem]",
                  INQUIRY_CHIP[inquiry.status],
                )}
              >
                {inquiry.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

function Rooms({ state }: { state: AppState }) {
  return (
    <Panel
      title="Zimmer verwalten"
      intro="Änderungen werden sofort gespeichert und erscheinen direkt in der Zimmerübersicht auf der Website."
    >
      <ul className="space-y-4">
        {state.rooms.map((room) => (
          <li
            key={room.id}
            className="grid gap-4 border border-border bg-paper p-5 md:grid-cols-[1.2fr_0.8fr_1fr_2fr_auto] md:items-end"
          >
            <div>
              <Label htmlFor={`room-name-${room.id}`} className="eyebrow text-muted-foreground">
                Name
              </Label>
              <Input
                id={`room-name-${room.id}`}
                value={room.name}
                maxLength={40}
                onChange={(e) => actions.updateRoom(room.id, { name: e.target.value })}
                className={cn(field, "mt-2")}
              />
            </div>
            <div>
              <Label htmlFor={`room-size-${room.id}`} className="eyebrow text-muted-foreground">
                Größe (m²)
              </Label>
              <Input
                id={`room-size-${room.id}`}
                type="number"
                min={1}
                max={99}
                value={room.size}
                onChange={(e) => {
                  const size = Number(e.target.value);
                  if (Number.isFinite(size) && size >= 1 && size <= 99)
                    actions.updateRoom(room.id, { size });
                }}
                className={cn(field, "mt-2")}
              />
            </div>
            <div>
              <Label id={`room-status-label-${room.id}`} className="eyebrow text-muted-foreground">
                Status
              </Label>
              <Select
                value={room.status}
                onValueChange={(v) => actions.updateRoom(room.id, { status: v as RoomStatus })}
              >
                <SelectTrigger
                  aria-label={`Status ${room.name}`}
                  className={cn(field, "mt-2 w-full")}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="frei">frei</SelectItem>
                  <SelectItem value="reserviert">reserviert</SelectItem>
                  <SelectItem value="belegt">belegt</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor={`room-note-${room.id}`} className="eyebrow text-muted-foreground">
                Hinweis
              </Label>
              <Input
                id={`room-note-${room.id}`}
                value={room.note}
                maxLength={80}
                onChange={(e) => actions.updateRoom(room.id, { note: e.target.value })}
                className={cn(field, "mt-2")}
              />
            </div>
            <div className="pb-2.5">
              <StatusBadge status={room.status} />
            </div>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function downloadCsv(inquiries: Inquiry[]) {
  const blob = new Blob([`\uFEFF${inquiriesToCsv(inquiries)}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "anfragen-alltagsengel.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function Inquiries({ state }: { state: AppState }) {
  return (
    <Panel
      title="Anfragen"
      intro="Alle Anfragen aus dem Kontaktformular. Sie werden in diesem Browser gespeichert."
    >
      {state.inquiries.length === 0 ? (
        <p className="border border-dashed border-input p-8 text-muted-foreground">
          Noch keine Anfragen vorhanden.
        </p>
      ) : (
        <ul className="space-y-4">
          {state.inquiries.map((inquiry) => (
            <li
              key={inquiry.id}
              data-testid="inquiry"
              className="border border-border bg-paper p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-display text-3xl">{inquiry.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {formatDate(inquiry.createdAt)} · Interesse: {inquiry.interest} · Rückruf:{" "}
                    {inquiry.callback}
                  </p>
                </div>
                <span
                  className={cn(
                    "eyebrow rounded-full px-3 py-1.5 text-[0.62rem]",
                    INQUIRY_CHIP[inquiry.status],
                  )}
                >
                  {inquiry.status}
                </span>
              </div>
              <p className="mt-4 text-[0.95rem]">
                <a
                  href={`tel:${inquiry.phone.replace(/[^\d+]/g, "")}`}
                  className="underline decoration-gold underline-offset-4"
                >
                  {inquiry.phone}
                </a>
                {inquiry.email ? (
                  <span className="text-muted-foreground"> · {inquiry.email}</span>
                ) : null}
              </p>
              {inquiry.message ? (
                <p className="mt-4 whitespace-pre-line border-l border-gold pl-5 text-muted-foreground">
                  {inquiry.message}
                </p>
              ) : null}
              <div className="mt-6 flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="line"
                  size="pill-sm"
                  disabled={inquiry.status === "gelesen"}
                  onClick={() => actions.setInquiryStatus(inquiry.id, "gelesen")}
                >
                  Als gelesen markieren
                </Button>
                <Button
                  type="button"
                  variant="line"
                  size="pill-sm"
                  disabled={inquiry.status === "erledigt"}
                  onClick={() => actions.setInquiryStatus(inquiry.id, "erledigt")}
                >
                  <Check aria-hidden /> Erledigt
                </Button>
                {inquiry.email ? (
                  <Button asChild variant="forest" size="pill-sm">
                    <a
                      href={`mailto:${inquiry.email}?subject=${encodeURIComponent("Ihre Anfrage bei den Alltagsengeln")}`}
                    >
                      <Mail aria-hidden /> Per E-Mail antworten
                    </a>
                  </Button>
                ) : null}
                <Button
                  type="button"
                  variant="ghost"
                  size="pill-sm"
                  className="rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => {
                    actions.deleteInquiry(inquiry.id);
                    toast.success("Anfrage gelöscht");
                  }}
                >
                  <Trash2 aria-hidden /> Löschen
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}

function ContentEditor({ state }: { state: AppState }) {
  const { content } = state;
  const rows: Array<{
    key: keyof AppState["content"];
    label: string;
    long?: boolean;
    hint?: string;
  }> = [
    {
      key: "announcement",
      label: "Hinweisleiste ganz oben",
      hint: "z. B. „Freie Zimmer ab 01.02.2027“",
    },
    {
      key: "heroHeadline",
      label: "Überschrift Startseite",
      hint: "Der Teil nach „ – “ erscheint als zweite, kleinere Zeile.",
    },
    { key: "heroSubline", label: "Einleitung Startseite", long: true },
    { key: "phone", label: "Telefon" },
    { key: "mobile", label: "Mobil" },
    { key: "email", label: "E-Mail" },
  ];
  return (
    <Panel
      title="Inhalte bearbeiten"
      intro="Texte und Kontaktdaten der Website. Jede Änderung ist sofort auf der Website sichtbar."
    >
      <div className="max-w-2xl space-y-7">
        {rows.map((row) => (
          <div key={row.key}>
            <Label htmlFor={`content-${row.key}`} className="eyebrow text-clay-deep">
              {row.label}
            </Label>
            {row.long ? (
              <Textarea
                id={`content-${row.key}`}
                rows={4}
                maxLength={400}
                value={content[row.key]}
                onChange={(e) => actions.updateContent({ [row.key]: e.target.value })}
                className="mt-3 rounded-none border-input bg-paper text-base shadow-none"
              />
            ) : (
              <Input
                id={`content-${row.key}`}
                maxLength={160}
                value={content[row.key]}
                onChange={(e) => actions.updateContent({ [row.key]: e.target.value })}
                className={cn(field, "mt-3")}
              />
            )}
            {row.hint ? <p className="mt-2 text-sm text-muted-foreground">{row.hint}</p> : null}
          </div>
        ))}
        <Button asChild variant="line" size="pill-sm">
          <Link to="/">
            Website ansehen <ExternalLink aria-hidden />
          </Link>
        </Button>
      </div>
    </Panel>
  );
}

const EMPTY_NEWS = { title: "", date: "", text: "" };

function News({ state }: { state: AppState }) {
  const [draft, setDraft] = useState<{ id?: string; title: string; date: string; text: string }>(
    EMPTY_NEWS,
  );
  const editing = draft.id !== undefined;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const title = draft.title.trim();
    const text = draft.text.trim();
    if (!title || !text || !draft.date) {
      toast.error("Bitte Titel, Datum und Text ausfüllen.");
      return;
    }
    actions.saveNews({ ...(draft.id ? { id: draft.id } : {}), title, text, date: draft.date });
    toast.success(editing ? "Neuigkeit aktualisiert" : "Neuigkeit veröffentlicht");
    setDraft(EMPTY_NEWS);
  };

  const edit = (item: NewsItem) =>
    setDraft({ id: item.id, title: item.title, date: item.date, text: item.text });

  return (
    <Panel title="Neuigkeiten" intro="Meldungen für den Bereich „Neuigkeiten“ auf der Startseite.">
      <div className="grid gap-12 xl:grid-cols-2">
        <form onSubmit={submit} className="space-y-6 border border-border bg-paper p-6 md:p-8">
          <h2 className="text-3xl">{editing ? "Neuigkeit bearbeiten" : "Neue Meldung"}</h2>
          <div>
            <Label htmlFor="news-title" className="eyebrow text-clay-deep">
              Titel
            </Label>
            <Input
              id="news-title"
              maxLength={90}
              value={draft.title}
              onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
              className={cn(field, "mt-3 bg-ivory")}
            />
          </div>
          <div>
            <Label htmlFor="news-date" className="eyebrow text-clay-deep">
              Datum
            </Label>
            <Input
              id="news-date"
              type="date"
              value={draft.date}
              onChange={(e) => setDraft((d) => ({ ...d, date: e.target.value }))}
              className={cn(field, "mt-3 bg-ivory")}
            />
          </div>
          <div>
            <Label htmlFor="news-text" className="eyebrow text-clay-deep">
              Text
            </Label>
            <Textarea
              id="news-text"
              rows={5}
              maxLength={600}
              value={draft.text}
              onChange={(e) => setDraft((d) => ({ ...d, text: e.target.value }))}
              className="mt-3 rounded-none border-input bg-ivory text-base shadow-none"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit" variant="forest" size="pill-sm">
              {editing ? "Änderungen speichern" : "Veröffentlichen"}
            </Button>
            {editing ? (
              <Button
                type="button"
                variant="line"
                size="pill-sm"
                onClick={() => setDraft(EMPTY_NEWS)}
              >
                Abbrechen
              </Button>
            ) : null}
          </div>
        </form>

        <ul className="border-b border-border">
          {state.news.length === 0 ? (
            <li className="border-t border-border py-6 text-muted-foreground">
              Noch keine Meldungen.
            </li>
          ) : null}
          {state.news.map((item) => (
            <li key={item.id} className="border-t border-border py-6">
              <p className="eyebrow text-clay-deep">{formatDate(item.date)}</p>
              <p className="mt-2 font-display text-2xl">{item.title}</p>
              <p className="mt-2 text-[0.95rem] text-muted-foreground">{item.text}</p>
              <div className="mt-4 flex gap-2">
                <Button type="button" variant="line" size="pill-sm" onClick={() => edit(item)}>
                  <Pencil aria-hidden /> Bearbeiten
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="pill-sm"
                  className="rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => {
                    actions.deleteNews(item.id);
                    if (draft.id === item.id) setDraft(EMPTY_NEWS);
                    toast.success("Neuigkeit gelöscht");
                  }}
                >
                  <Trash2 aria-hidden /> Löschen
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}

function SettingsTab({ state }: { state: AppState }) {
  const [next, setNext] = useState("");
  const [repeat, setRepeat] = useState("");

  const changePassword = (event: FormEvent) => {
    event.preventDefault();
    if (next.length < 6) {
      toast.error("Das Passwort braucht mindestens 6 Zeichen.");
      return;
    }
    if (next !== repeat) {
      toast.error("Die beiden Passwörter stimmen nicht überein.");
      return;
    }
    actions.setPassword(next);
    setNext("");
    setRepeat("");
    toast.success("Passwort geändert");
  };

  return (
    <Panel title="Einstellungen" intro="Passwort, Datenexport und Zurücksetzen der Demo-Daten.">
      <div className="grid gap-8 xl:grid-cols-2">
        <form
          onSubmit={changePassword}
          className="space-y-6 border border-border bg-paper p-6 md:p-8"
        >
          <h2 className="text-3xl">Passwort ändern</h2>
          <div>
            <Label htmlFor="pw-new" className="eyebrow text-clay-deep">
              Neues Passwort
            </Label>
            <Input
              id="pw-new"
              type="password"
              autoComplete="new-password"
              value={next}
              onChange={(e) => setNext(e.target.value)}
              className={cn(field, "mt-3 bg-ivory")}
            />
          </div>
          <div>
            <Label htmlFor="pw-repeat" className="eyebrow text-clay-deep">
              Passwort wiederholen
            </Label>
            <Input
              id="pw-repeat"
              type="password"
              autoComplete="new-password"
              value={repeat}
              onChange={(e) => setRepeat(e.target.value)}
              className={cn(field, "mt-3 bg-ivory")}
            />
          </div>
          <Button type="submit" variant="forest" size="pill-sm">
            Passwort speichern
          </Button>
        </form>

        <div className="space-y-8">
          <div className="border border-border bg-paper p-6 md:p-8">
            <h2 className="text-3xl">Anfragen exportieren</h2>
            <p className="mt-3 text-muted-foreground">
              {state.inquiries.length} Anfrage{state.inquiries.length === 1 ? "" : "n"} als
              CSV-Datei für Excel herunterladen.
            </p>
            <Button
              type="button"
              variant="line"
              size="pill-sm"
              className="mt-6"
              disabled={state.inquiries.length === 0}
              onClick={() => downloadCsv(state.inquiries)}
            >
              <Download aria-hidden /> CSV herunterladen
            </Button>
          </div>

          <div className="border border-destructive/40 bg-paper p-6 md:p-8">
            <h2 className="text-3xl">Alles zurücksetzen</h2>
            <p className="mt-3 text-muted-foreground">
              Setzt Zimmer, Inhalte, Neuigkeiten, Anfragen und das Passwort auf den Ausgangszustand
              zurück.
            </p>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="pill-sm"
                  className="mt-6 rounded-full border border-destructive/50 text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  <RotateCcw aria-hidden /> Auf Standard zurücksetzen
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="font-display text-3xl font-normal">
                    Wirklich alles zurücksetzen?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    Alle Anfragen und Änderungen in diesem Browser gehen verloren. Das lässt sich
                    nicht rückgängig machen.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Abbrechen</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => {
                      actions.resetAll();
                      toast.success("Alle Daten wurden zurückgesetzt");
                    }}
                  >
                    Ja, zurücksetzen
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </div>
    </Panel>
  );
}

export function AdminPanel({ tab }: { tab: string }) {
  const state = useAppState();
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    setAuthed(window.sessionStorage.getItem(SESSION_KEY) === "1");
  }, []);

  if (authed === null) return <div className="min-h-screen bg-forest" />;

  if (!authed) {
    return (
      <Login
        password={state.adminPassword}
        onSuccess={() => {
          window.sessionStorage.setItem(SESSION_KEY, "1");
          setAuthed(true);
        }}
      />
    );
  }

  const active = TABS.find((t) => t.id === tab)?.id ?? "uebersicht";
  const fresh = state.inquiries.filter((i) => i.status === "neu").length;

  return (
    <div className="min-h-screen bg-background text-foreground lg:grid lg:grid-cols-[18rem_minmax(0,1fr)]">
      <aside className="bg-forest text-ivory lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="flex items-center justify-between gap-4 px-6 py-6 lg:block lg:px-8 lg:py-10">
          <Link to="/" aria-label="Zur Website">
            <Logo tone="ivory" />
          </Link>
        </div>
        <nav
          aria-label="Verwaltung"
          className="flex gap-1 overflow-x-auto px-4 pb-4 lg:flex-col lg:overflow-visible lg:px-4 lg:pb-0"
        >
          {TABS.map((item) => (
            <Link
              key={item.id}
              to="/admin"
              search={{ tab: item.id }}
              aria-current={active === item.id ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-3 rounded-full px-4 py-3 text-[0.9rem] transition-colors",
                active === item.id
                  ? "bg-ivory text-forest"
                  : "text-ivory/75 hover:bg-forest-deep hover:text-ivory",
              )}
            >
              <item.icon className="size-4 shrink-0" strokeWidth={1.6} aria-hidden />
              <span>{item.label}</span>
              {item.id === "anfragen" && fresh > 0 ? (
                <span className="ml-auto grid min-w-6 place-items-center rounded-full bg-clay px-1.5 text-xs text-ivory">
                  {fresh}
                </span>
              ) : null}
            </Link>
          ))}
        </nav>
        <div className="hidden px-8 py-8 lg:mt-auto lg:block">
          <p className="text-xs text-ivory/50">Demo by zahriontech.com</p>
        </div>
        <button
          type="button"
          onClick={() => {
            window.sessionStorage.removeItem(SESSION_KEY);
            setAuthed(false);
          }}
          className="mx-4 mb-4 flex cursor-pointer items-center gap-3 rounded-full border border-ivory/25 px-4 py-3 text-[0.9rem] text-ivory/85 transition-colors hover:bg-forest-deep lg:mb-8"
        >
          <LogOut className="size-4" aria-hidden /> Abmelden
        </button>
      </aside>

      <main className="min-w-0 px-6 py-10 md:px-12 md:py-14">
        {active === "uebersicht" ? <Overview state={state} /> : null}
        {active === "zimmer" ? <Rooms state={state} /> : null}
        {active === "anfragen" ? <Inquiries state={state} /> : null}
        {active === "inhalte" ? <ContentEditor state={state} /> : null}
        {active === "neuigkeiten" ? <News state={state} /> : null}
        {active === "einstellungen" ? <SettingsTab state={state} /> : null}
      </main>
    </div>
  );
}
