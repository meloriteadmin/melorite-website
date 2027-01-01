/* Product graphics for the four hero tiles: one lifelike device each on a plain studio backdrop, with a single idea on its screen.
   Decorative sample content. Tiles crop the sides on small screens, so the devices stay between x = 58 and x = 242. */
import type { ReactNode } from "react";

/** Plain backdrop lit from the top left, with a slightly darker floor. */
function Studio({ id, light, tone, children }: { id: string; light: string; tone: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id={`${id}-bg`} cx=".28" cy=".1" r="1.15"><stop stopColor={light} /><stop offset="1" stopColor={tone} /></radialGradient>
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fafbfc" /><stop offset=".22" stopColor="#a9adb5" /><stop offset=".5" stopColor="#e4e6ea" /><stop offset=".78" stopColor="#868a93" /><stop offset="1" stopColor="#c9ccd2" /></linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2=".7" y2="1"><stop stopColor="#fff" stopOpacity=".3" /><stop offset=".38" stopColor="#fff" stopOpacity=".05" /><stop offset=".39" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width="300" height="200" fill={`url(#${id}-bg)`} />
      {children}
    </svg>
  );
}

/** Soft shadow built from stacked outlines, which is much cheaper to draw than a blur. */
function Shadow({ x, y, w, h, r, spread = 20, tint }: { x: number; y: number; w: number; h: number; r: number; spread?: number; tint: string }) {
  const n = 22;
  return <g fill={tint}>{Array.from({ length: n }, (_, i) => { const g = spread * (1 - i / (n - 1)) - 4; return <rect key={i} x={(x - g).toFixed(1)} y={(y - g).toFixed(1)} width={(w + 2 * g).toFixed(1)} height={(h + 2 * g).toFixed(1)} rx={(r + g).toFixed(1)} opacity={(0.006 + i * 0.0014).toFixed(3)} />; })}</g>;
}

function Phone({ id, tint, screen, children }: { id: string; tint: string; screen: string; children: ReactNode }) {
  return (
    <>
      <Shadow x={102} y={44} w={108} h={220} r={22} spread={26} tint={tint} />
      <g transform="translate(96 26)">
        <rect x="-1.6" y="46" width="3" height="17" rx="1.2" fill="#8d9199" /><rect x="-1.6" y="68" width="3" height="17" rx="1.2" fill="#8d9199" /><rect x="106.6" y="56" width="3" height="27" rx="1.2" fill="#7b7f88" />
        <rect width="108" height="226" rx="21" fill={`url(#${id}-metal)`} />
        <rect x="1.6" y="1.6" width="104.8" height="222.8" rx="19.5" fill="#08090c" />
        <rect x="4.6" y="4.6" width="98.8" height="216.8" rx="16.6" fill={screen} />
        <rect x="39" y="9.5" width="30" height="8.6" rx="4.3" fill="#08090c" /><circle cx="63.5" cy="13.8" r="1.9" fill="#1b2338" /><circle cx="63" cy="13.3" r=".6" fill="#6f86c4" />
        {children}
        <rect x="4.6" y="4.6" width="98.8" height="216.8" rx="16.6" fill={`url(#${id}-glass)`} />
      </g>
    </>
  );
}

/** CRM: a tablet with one rising sales curve. */
function SalesCurve() {
  const line = "M69 128C88 128 94 108 112 108S136 120 153 110S178 72 196 72S217 66 231 58";
  return (
    <Studio id="h1" light="#eef3ff" tone="#9fb8ee">
      <g transform="translate(15 10) scale(.9)">
      <Shadow x={66} y={54} w={176} h={118} r={12} spread={26} tint="#14275f" />
      <defs>
        <linearGradient id="h1-area" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#3b62c6" stopOpacity=".26" /><stop offset="1" stopColor="#3b62c6" stopOpacity="0" /></linearGradient>
        <clipPath id="h1-clip"><rect x="67.5" y="44.5" width="165" height="111" rx="6.5" /></clipPath>
      </defs>
      <rect x="60" y="37" width="180" height="126" rx="13.5" fill="url(#h1-metal)" />
      <rect x="61.3" y="38.3" width="177.4" height="123.4" rx="12.3" fill="#08090c" />
      <circle cx="150" cy="41.5" r="1" fill="#2b3550" />
      <rect x="67.5" y="44.5" width="165" height="111" rx="6.5" fill="#fff" />
      <g clipPath="url(#h1-clip)">
        <path d={`${line}L240 55V160H60V128Z`} fill="url(#h1-area)" />
        <path d={`${line}L240 55M60 128H69`} fill="none" stroke="#3b62c6" strokeWidth="3" strokeLinecap="round" />
        <circle cx="196" cy="72" r="9" fill="#3b62c6" opacity=".16" /><circle cx="196" cy="72" r="4.6" fill="#3b62c6" stroke="#fff" strokeWidth="2" />
      </g>
      <rect x="67.5" y="44.5" width="165" height="111" rx="6.5" fill="url(#h1-glass)" />
      </g>
    </Studio>
  );
}

/** MeloCare: a phone showing the next visit. */
function NextVisit() {
  return (
    <Studio id="h2" light="#effaf7" tone="#93cfc6">
      <Phone id="h2" tint="#0a4644" screen="#fff">
        <text x="54" y="62" fontSize="11" textAnchor="middle" fill="#6d7a7c">Next visit</text>
        <text x="54" y="94" fontSize="30" fontWeight="600" letterSpacing="-1" textAnchor="middle" fill="#131313">10:30</text>
        <circle cx="54" cy="130" r="17" fill="#16897f" />
        <path d="M46.500 130.500l5.200 5.200 10-10.600" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </Phone>
    </Studio>
  );
}

/** AI Calling: a phone on a call, showing only the voice. */
function VoiceCall() {
  const bars = [12, 24, 40, 28, 54, 34, 44, 22, 12];
  return (
    <>
    <Studio id="h3" light="#f3f0ff" tone="#ab9fe2">
      <Phone id="h3" tint="#22165c" screen="#12131a">
        <circle cx="54" cy="136" r="17" fill="#fff" fillOpacity=".14" />
        <g transform="translate(44.500 126.500) scale(.8)"><path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></g>
      </Phone>
    </Studio>
    {/* The moving wave has its own layer, so the device underneath is drawn only once. */}
    <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full will-change-transform" aria-hidden>
      <g transform="translate(96 26)">
        {bars.map((h, i) => <rect key={i} className="art-wave" style={{ animationDelay: `${(((i * 53) % 10) / -6).toFixed(2)}s` }} x={18.5 + i * 8.3} y={76 - h / 2} width="4.6" height={h} rx="2.3" fill="#fff" />)}
      </g>
    </svg>
    </>
  );
}

/** Orbit: a laptop with a simple weekly plan. */
function WeekPlan() {
  const blocks = [[0, 0, 2, "#e3a58f"], [2, 1, 2, "#3b62c6"], [1, 2, 1, "#e9e4df"], [3, 2, 1, "#e3a58f"]] as const;
  return (
    <Studio id="h4" light="#fff5ee" tone="#e6b6a2">
      <Shadow x={64} y={60} w={176} h={104} r={10} spread={24} tint="#6a2f1e" />
      <rect x="66" y="34" width="168" height="112" rx="9" fill="url(#h4-metal)" />
      <rect x="67.2" y="35.2" width="165.6" height="112" rx="7.9" fill="#08090c" />
      <circle cx="150" cy="38.6" r="1" fill="#2b3550" />
      <rect x="71.5" y="42" width="157" height="99" rx="3" fill="#fff" />
      {[0, 1, 2, 3].map((c) => <path key={c} d={`M${84 + c * 30.5} 56h7`} stroke="#b9bcc4" strokeWidth="2.4" strokeLinecap="round" />)}
      {blocks.map(([c, r, span, fill], i) => <rect key={i} x={84 + c * 30.5} y={66 + r * 22} width={span * 30.5 - 5} height="16.5" rx="5" fill={fill} />)}
      <rect x="71.5" y="42" width="157" height="99" rx="3" fill="url(#h4-glass)" />
      <path d="M52 146h196v3.500a7 7 0 0 1-7 7H59a7 7 0 0 1-7-7z" fill="url(#h4-metal)" /><path d="M52 146h196v1.500H52z" fill="#fff" opacity=".6" /><path d="M134 146h32a4 4 0 0 1-4 3.500h-24a4 4 0 0 1-4-3.500z" fill="#8b8f98" />
    </Studio>
  );
}

export const heroArt = { crm: SalesCurve, clinic: NextVisit, "ai-calling": VoiceCall, orbit: WeekPlan };
export type HeroArtName = keyof typeof heroArt;
