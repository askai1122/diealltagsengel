import { countRooms, useAppState, type RoomStatus } from "@/lib/store";
import { cn } from "@/lib/utils";

export const STATUS_STYLE: Record<RoomStatus, { chip: string; dot: string }> = {
  frei: { chip: "bg-sage/30 text-forest", dot: "bg-forest" },
  reserviert: { chip: "bg-gold/35 text-ink", dot: "bg-gold" },
  belegt: { chip: "bg-clay/20 text-clay-deep", dot: "bg-clay-deep" },
};

export function StatusBadge({ status }: { status: RoomStatus }) {
  const style = STATUS_STYLE[status];
  return (
    <span
      className={cn(
        "eyebrow inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.62rem]",
        style.chip,
      )}
    >
      <span className={cn("size-1.5 rounded-full", style.dot)} aria-hidden />
      {status}
    </span>
  );
}

/** Live availability board, rendered from the browser's saved data. */
export function RoomBoard() {
  const { rooms } = useAppState();
  const counts = countRooms(rooms);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <p className="font-display text-6xl leading-none md:text-7xl" aria-live="polite">
          <span data-testid="rooms-free">{counts.frei}</span>
          <span className="ml-3 text-2xl italic opacity-70 md:text-3xl">
            von {rooms.length} Zimmern frei
          </span>
        </p>
        <ul className="flex flex-wrap gap-3">
          {(["frei", "reserviert", "belegt"] as const).map((status) => (
            <li key={status} className="flex items-center gap-2">
              <StatusBadge status={status} />
              <span className="text-sm tabular-nums opacity-70">{counts[status]}</span>
            </li>
          ))}
        </ul>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
        {rooms.map((room) => (
          <li
            key={room.id}
            data-testid={`room-${room.id}`}
            className={cn(
              "arch flex flex-col items-center border border-border bg-paper px-4 pb-6 pt-14 text-center text-ink transition-shadow duration-500 hover:shadow-soft",
              room.status === "belegt" && "opacity-60",
            )}
          >
            <span className="eyebrow text-muted-foreground">{room.name}</span>
            <p className="mt-3 font-display text-4xl leading-none">
              {room.size}
              <span className="ml-1 text-base">m²</span>
            </p>
            <p className="mt-3 min-h-11 text-[0.82rem] leading-snug text-muted-foreground">
              {room.note}
            </p>
            <div className="mt-3">
              <StatusBadge status={room.status} />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm opacity-70">
        Alle Zimmer mit eigenem, barrierefreiem Bad · abschließbar · Paare willkommen
      </p>
    </div>
  );
}
