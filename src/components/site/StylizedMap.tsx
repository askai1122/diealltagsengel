/** Hand-drawn style map of the Klosterhof surroundings. Not to scale. */
export function StylizedMap({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <svg
        viewBox="0 0 640 440"
        role="img"
        aria-label="Stilisierte Karte: Klosterhof an der Klosterstraße 12, neben der Klosterkirche St. Marien und dem Amtsgarten im Ortskern von Lilienthal"
        className="h-auto w-full border border-border bg-sand"
      >
        <path
          d="M-10 60C90 90 120 170 90 250S60 380 140 460"
          className="fill-none stroke-sage/50"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M360 150c60-40 170-30 220 30s40 150-30 190-190 20-230-50-20-130 40-170Z"
          className="fill-sage/45"
        />
        <g className="fill-forest/30">
          <circle cx="430" cy="230" r="14" />
          <circle cx="480" cy="270" r="18" />
          <circle cx="520" cy="215" r="12" />
          <circle cx="455" cy="320" r="13" />
          <circle cx="545" cy="300" r="15" />
          <circle cx="400" cy="290" r="10" />
        </g>
        <g className="fill-none stroke-paper" strokeLinecap="round">
          <path d="M-10 330C120 300 260 310 400 380S600 420 660 400" strokeWidth="16" />
          <path d="M170 -10C180 90 210 190 250 316" strokeWidth="13" />
          <path d="M214 200C280 170 330 150 380 96S470 20 500 -10" strokeWidth="10" />
          <path d="M40 150C100 160 160 180 214 200" strokeWidth="8" />
        </g>
        <g className="fill-ink/12">
          <rect x="60" y="180" width="46" height="30" rx="2" />
          <rect x="116" y="196" width="34" height="26" rx="2" />
          <rect x="70" y="240" width="60" height="28" rx="2" />
          <rect x="150" y="250" width="40" height="34" rx="2" />
          <rect x="270" y="330" width="52" height="26" rx="2" transform="rotate(8 296 343)" />
          <rect x="196" y="60" width="30" height="42" rx="2" />
          <rect x="246" y="80" width="44" height="30" rx="2" />
          <rect x="90" y="352" width="56" height="30" rx="2" />
          <rect x="172" y="354" width="40" height="28" rx="2" />
        </g>

        {/* Klosterkirche St. Marien */}
        <g transform="translate(322 178)">
          <rect x="-22" y="-8" width="44" height="26" rx="2" className="fill-clay/70" />
          <path d="M-34 -8h18v26h-18z" className="fill-clay-deep" />
          <path d="M-36 -8l11-24 11 24z" className="fill-clay-deep" />
          <path d="M-25 -44v12M-30 -39h10" className="stroke-clay-deep" strokeWidth="2" />
        </g>

        {/* Klosterhof pin */}
        <g transform="translate(262 232)">
          <circle r="26" className="fill-clay/20" />
          <circle r="13" className="fill-clay-deep" />
          <path
            d="M-6 1.5 0-4l6 5.5V7H-6Z"
            className="fill-none stroke-ivory"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </g>

        <g
          className="fill-forest"
          fontFamily="Outfit, sans-serif"
          fontSize="11"
          letterSpacing="2.4"
        >
          <text x="424" y="196">
            AMTSGARTEN
          </text>
          <text x="342" y="150" className="fill-clay-deep">
            ST. MARIEN
          </text>
          <text x="424" y="414" className="fill-ink/60">
            HAUPTSTRASSE
          </text>
          <text x="20" y="100" className="fill-forest/60">
            WÖRPE
          </text>
        </g>
        <g fontFamily="Fraunces, serif" className="fill-forest">
          <text x="150" y="292" fontSize="22" fontStyle="italic">
            Klosterhof
          </text>
          <text
            x="150"
            y="310"
            fontSize="12"
            fontFamily="Outfit, sans-serif"
            className="fill-ink/70"
          >
            Klosterstraße 12
          </text>
        </g>
      </svg>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        Stilisierte Darstellung, nicht maßstabsgetreu.
      </figcaption>
    </figure>
  );
}
