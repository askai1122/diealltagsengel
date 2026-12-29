import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <path
        d="M6.5 22.5 24 8l17.5 14.5V40a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 40V22.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M24 36s-7.5-4.6-7.5-9.8c0-2.4 1.9-4.3 4.1-4.3 1.4 0 2.7.8 3.4 1.9.7-1.1 2-1.9 3.4-1.9 2.2 0 4.1 1.9 4.1 4.3C31.5 31.4 24 36 24 36Z"
        className="fill-clay"
      />
    </svg>
  );
}

export function Logo({
  tone = "forest",
  className,
}: {
  tone?: "forest" | "ivory";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "flex items-center gap-3 transition-colors duration-500",
        tone === "ivory" ? "text-ivory" : "text-forest",
        className,
      )}
    >
      <LogoMark className="size-10 shrink-0" />
      <span className="leading-none">
        <span className="block font-display text-[1.3rem] tracking-tight">Die Alltagsengel</span>
        <span className="eyebrow mt-1.5 block text-[0.52rem] opacity-75">
          Ambulanter Betreuungsdienst
        </span>
      </span>
    </span>
  );
}
