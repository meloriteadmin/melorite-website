/* Original abstract artwork for the four product tiles. Decorative, drawn in SVG so it stays sharp and weighs almost nothing. */
const frame = { viewBox: "0 0 300 200", preserveAspectRatio: "xMidYMid slice", className: "h-full w-full", "aria-hidden": true } as const;

/** CRM: a funnel of floating discs. */
function Funnel() {
  const discs = [0, 1, 2, 3, 4];
  return (
    <svg {...frame}>
      <defs>
        <linearGradient id="h1-bg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#1b2a78" /><stop offset=".55" stopColor="#3f6cf0" /><stop offset="1" stopColor="#7be3f2" /></linearGradient>
        <linearGradient id="h1-top" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffffff" /><stop offset=".45" stopColor="#a9ecff" /><stop offset="1" stopColor="#5b8cff" /></linearGradient>
        <linearGradient id="h1-side" x1="0" x2="1"><stop stopColor="#8fd8ff" /><stop offset=".3" stopColor="#4f7ff5" /><stop offset=".75" stopColor="#1d2f8f" /><stop offset="1" stopColor="#4a78ee" /></linearGradient>
      </defs>
      <rect width="300" height="200" fill="url(#h1-bg)" />
      <ellipse cx="156" cy="186" rx="84" ry="11" fill="#0d1a55" opacity=".35" />
      {discs.toReversed().map((k) => {
        const rx = 94 - k * 18, ry = rx * 0.27, y = 46 + k * 29;
        return (
          <g key={k} className="art-bob" style={{ animationDelay: `${k * -0.45}s` }}>
            <path d={`M${150 - rx} ${y}v13a${rx} ${ry} 0 0 0 ${rx * 2} 0v-13z`} fill="url(#h1-side)" />
            <ellipse cx="150" cy={y} rx={rx} ry={ry} fill="url(#h1-top)" />
            <ellipse cx="150" cy={y} rx={rx * 0.62} ry={ry * 0.62} fill="#2442ad" opacity=".28" />
          </g>
        );
      })}
    </svg>
  );
}

/** MeloCare: a soft, thick cross. */
function Cross() {
  const d = "M-20-62h40a14 14 0 0 1 14 14v14h14a14 14 0 0 1 14 14v40a14 14 0 0 1-14 14h-14v14a14 14 0 0 1-14 14h-40a14 14 0 0 1-14-14v-14h-14a14 14 0 0 1-14-14v-40a14 14 0 0 1 14-14h14v-14a14 14 0 0 1 14-14z";
  return (
    <svg {...frame}>
      <defs>
        <linearGradient id="h2-bg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d9fff3" /><stop offset=".5" stopColor="#58dcc6" /><stop offset="1" stopColor="#128f93" /></linearGradient>
        <linearGradient id="h2-face" x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#ffffff" /><stop offset=".6" stopColor="#dcfff7" /><stop offset="1" stopColor="#8fe9da" /></linearGradient>
      </defs>
      <rect width="300" height="200" fill="url(#h2-bg)" />
      <circle cx="150" cy="100" r="116" fill="none" stroke="#fff" strokeOpacity=".35" />
      <circle cx="150" cy="100" r="86" fill="#fff" opacity=".16" />
      <ellipse cx="166" cy="184" rx="66" ry="9" fill="#06555c" opacity=".3" />
      <g transform="translate(146 94) rotate(-14) scale(1.06)">
        <g className="art-sway">
          {Array.from({ length: 16 }, (_, i) => <path key={i} d={d} transform={`translate(${16 - i} ${16 - i})`} fill={`hsl(${178 - i * 0.6} 68% ${30 + i * 1.3}%)`} />)}
          <path d={d} fill="url(#h2-face)" />
        </g>
      </g>
    </svg>
  );
}

/** AI Calling: a voice wave made of glowing tubes. */
function Voice() {
  const bars = [30, 58, 92, 66, 122, 150, 108, 134, 80, 104, 52, 28];
  return (
    <svg {...frame}>
      <defs>
        <radialGradient id="h3-bg" cx=".5" cy=".55" r=".8"><stop stopColor="#4b2aa8" /><stop offset=".55" stopColor="#1d1250" /><stop offset="1" stopColor="#0c0824" /></radialGradient>
        <linearGradient id="h3-bar" x1="0" x2="1"><stop stopColor="#5b34e0" /><stop offset=".3" stopColor="#ff9fe0" /><stop offset=".55" stopColor="#c46bff" /><stop offset="1" stopColor="#3a1fa6" /></linearGradient>
      </defs>
      <rect width="300" height="200" fill="url(#h3-bg)" />
      {bars.map((h, i) => <rect key={i} className="art-wave" style={{ animationDelay: `${((i * 53) % 10) / -6}s` }} x={27 + i * 21} y={100 - h / 2} width="15" height={h} rx="7.5" fill="url(#h3-bar)" />)}
    </svg>
  );
}

/** Orbit: a planet with tilted rings. */
function Planet() {
  const half = (rx: number, ry: number, sweep: 0 | 1) => `M${-rx} 0A${rx} ${ry} 0 0 ${sweep} ${rx} 0`;
  const rings = [[92, 24, "#fff", 2], [114, 32, "#ffe3c9", 7], [138, 41, "#fff", 1.5]] as const;
  return (
    <svg {...frame}>
      <defs>
        <linearGradient id="h4-bg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffe0bd" /><stop offset=".5" stopColor="#ff9478" /><stop offset="1" stopColor="#c44d9c" /></linearGradient>
        <radialGradient id="h4-ball" cx=".32" cy=".26" r=".85"><stop stopColor="#fff6e6" /><stop offset=".3" stopColor="#ffb27a" /><stop offset=".65" stopColor="#ee4f83" /><stop offset="1" stopColor="#6d1f86" /></radialGradient>
      </defs>
      <rect width="300" height="200" fill="url(#h4-bg)" />
      <g transform="translate(150 100) rotate(-18)">
        {rings.map(([rx, ry, c, w]) => <path key={rx} d={half(rx, ry, 1)} fill="none" stroke={c} strokeWidth={w} opacity=".55" />)}
        <circle r="62" fill="url(#h4-ball)" />
        {rings.map(([rx, ry, c, w]) => <path key={rx} d={half(rx, ry, 0)} fill="none" stroke={c} strokeWidth={w} />)}
        <g transform="scale(1 .297)"><g className="art-orbit"><ellipse cx="138" rx="8" ry="27" fill="#fff" /></g></g>
      </g>
    </svg>
  );
}

export const heroArt = { crm: Funnel, clinic: Cross, "ai-calling": Voice, orbit: Planet };
export type HeroArtName = keyof typeof heroArt;
