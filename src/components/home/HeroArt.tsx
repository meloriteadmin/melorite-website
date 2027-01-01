/* Product graphics for the four hero tiles: app screens, phones and smooth graphs in one style. Decorative; every label and bar is sample content.
   Tiles crop the sides on small screens, so the important parts stay between x = 58 and x = 242. */
import type { ReactNode } from "react";

const INK = "#131313", MUTE = "#8b90a0", TRAY = "#f1f3f8";

/** A smooth curve through evenly sampled points. */
function wave(y: (t: number) => number, from = -10, to = 310, steps = 18) {
  const dx = (to - from) / steps;
  const p = Array.from({ length: steps + 1 }, (_, i) => [from + i * dx, y(i / steps)]);
  return p.reduce((d, [x, v], i) => {
    if (!i) return `M${x.toFixed(0)} ${v.toFixed(1)}`;
    const slope = (k: number) => ((p[Math.min(k + 1, steps)][1] - p[Math.max(k - 1, 0)][1]) / 2);
    return `${d}C${(x - dx * 0.667).toFixed(1)} ${(p[i - 1][1] + slope(i - 1) / 3).toFixed(1)} ${(x - dx / 3).toFixed(1)} ${(v - slope(i) / 3).toFixed(1)} ${x.toFixed(1)} ${v.toFixed(1)}`;
  }, "");
}

/** Shared backdrop: a deep colour with two soft glows and a family of harmonic lines. */
function Scene({ id, base, glowA, glowB, lines = 9, mid = 100, children }: { id: string; base: string; glowA: string; glowB: string; lines?: number; mid?: number; children: ReactNode }) {
  return (
    <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id={`${id}-a`} cx=".12" cy=".08" r=".85"><stop stopColor={glowA} /><stop offset="1" stopColor={glowA} stopOpacity="0" /></radialGradient>
        <radialGradient id={`${id}-b`} cx=".95" cy="1" r=".8"><stop stopColor={glowB} /><stop offset="1" stopColor={glowB} stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}-l`} x1="0" x2="1"><stop stopColor="#fff" stopOpacity="0" /><stop offset=".25" stopColor="#fff" stopOpacity=".75" /><stop offset=".75" stopColor="#fff" stopOpacity=".75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width="300" height="200" fill={base} /><rect width="300" height="200" fill={`url(#${id}-a)`} /><rect width="300" height="200" fill={`url(#${id}-b)`} />
      <g className="art-hum" fill="none" stroke={`url(#${id}-l)`} strokeWidth=".9">
        {Array.from({ length: lines }, (_, k) => {
          const amp = 62 * (1 - (k / lines) * 1.75);
          return <path key={k} d={wave((t) => mid + amp * Math.sin(Math.PI * t) ** 1.5 * Math.sin(t * Math.PI * 5 + 0.4))} opacity={0.25 + 0.5 * Math.abs(amp / 62)} />;
        })}
      </g>
      {children}
    </svg>
  );
}

function Phone({ dark, children }: { dark?: boolean; children: ReactNode }) {
  return (
    <g transform="translate(86 18)">
      <rect x="4" y="8" width="128" height="230" rx="23" fill="#060a1c" opacity=".28" />
      <rect width="128" height="230" rx="22" fill="#0c0f1a" /><rect x=".75" y=".75" width="126.5" height="228.5" rx="21.3" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="1.5" />
      <rect x="5" y="5" width="118" height="220" rx="17.5" fill={dark ? "#151a33" : "#fff"} />
      <rect x="46" y="10" width="36" height="9" rx="4.5" fill="#0c0f1a" />
      {children}
    </g>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return <g transform="translate(18 12) scale(.88)"><rect x="60" y="33" width="188" height="150" rx="16" fill="#060a1c" opacity=".25" /><rect x="56" y="26" width="188" height="148" rx="15" fill="#fff" />{children}</g>;
}

/** CRM: a sales graph in an app panel. */
function SalesGraph() {
  const won = (t: number) => 128 - 46 * t - 15 * Math.sin(t * Math.PI * 3.1);
  const leads = (t: number) => 140 - 26 * t + 11 * Math.sin(t * Math.PI * 3.4 + 0.6);
  const line = wave(won, 56, 244, 16);
  return (
    <Scene id="h1" base="#2f55c9" glowA="#9fc4ff" glowB="#1b2a86">
      <Panel>
        <defs>
          <linearGradient id="h1-area" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#3b62c6" stopOpacity=".42" /><stop offset="1" stopColor="#3b62c6" stopOpacity="0" /></linearGradient>
          <clipPath id="h1-clip"><rect x="56" y="26" width="188" height="148" rx="15" /></clipPath>
        </defs>
        <text x="70" y="50" fontSize="14" fontWeight="700" fill={INK}>Sales</text>
        <circle cx="157" cy="45.5" r="3.5" fill="#3b62c6" /><text x="164" y="49.5" fontSize="11" fill="#5b6070">Won</text>
        <circle cx="195" cy="45.5" r="3.5" fill="#4ec9c0" /><text x="202" y="49.5" fontSize="11" fill="#5b6070">Leads</text>
        <g clipPath="url(#h1-clip)">
          {[78, 104, 130].map((y) => <path key={y} d={`M70 ${y}h160`} stroke="#e6e9f2" strokeDasharray="2 4" />)}
          <path d={`${line}V174H56Z`} fill="url(#h1-area)" />
          <path d={wave(leads, 56, 244, 16)} fill="none" stroke="#4ec9c0" strokeWidth="2.5" />
          <path d={line} fill="none" stroke="#3b62c6" strokeWidth="3.5" />
        </g>
        <path d={`M185 ${won(129 / 188).toFixed(1)}V158`} stroke="#3b62c6" strokeDasharray="2 3" />
        <circle cx="185" cy={won(129 / 188).toFixed(1)} r="6" fill="#fff" stroke="#3b62c6" strokeWidth="3.5" />
        {["Mon", "Wed", "Fri"].map((d, i) => <text key={d} x={72 + i * 66} y="166" fontSize="10" fill={MUTE}>{d}</text>)}
      </Panel>
    </Scene>
  );
}

/** MeloCare: today's appointments on a phone. */
function Appointments() {
  return (
    <Scene id="h2" base="#1fa49d" glowA="#b9f5e6" glowB="#0b5f78">
      <Phone>
        <text x="15" y="40" fontSize="14" fontWeight="700" fill={INK}>Today</text>
        {["M", "T", "W", "T", "F"].map((d, i) => <g key={i}><rect x={14 + i * 20.6} y="49" width="17.5" height="21" rx="6" fill={i === 2 ? "#14857f" : TRAY} /><text x={22.7 + i * 20.6} y="63.5" fontSize="10" fontWeight="600" textAnchor="middle" fill={i === 2 ? "#fff" : "#5b6070"}>{d}</text></g>)}
        {[["9:30", "Check-up", "#dff6f1"], ["10:30", "Follow-up", "#14857f"], ["11:15", "New visit", "#dff6f1"]].map(([time, name, fill], i) => {
          const on = i === 1;
          return <g key={time} transform={`translate(14 ${78 + i * 36})`}><rect width="100" height="31" rx="9" fill={fill} /><rect x="7" y="7" width="3" height="17" rx="1.5" fill={on ? "#fff" : "#14857f"} /><text x="16" y="13.5" fontSize="10.5" fontWeight="600" fill={on ? "#fff" : INK}>{name}</text><text x="16" y="25" fontSize="9.5" fill={on ? "#e3fffa" : "#4d6a6b"}>{time}</text></g>;
        })}
      </Phone>
    </Scene>
  );
}

/** AI Calling: a live call, with the voice wave running through the phone. */
function LiveCall() {
  const bars = [14, 26, 40, 24, 50, 34, 56, 30, 44, 22, 32, 14];
  return (
    <Scene id="h3" base="#5138c4" glowA="#b9a2ff" glowB="#1c1466" lines={13} mid={104}>
      <Phone dark>
        <defs><linearGradient id="h3-bar" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#c9b8ff" /><stop offset="1" stopColor="#7fd6ff" /></linearGradient></defs>
        <text x="64" y="42" fontSize="13" fontWeight="700" textAnchor="middle" fill="#fff">AI Calling</text>
        <text x="64" y="56" fontSize="10.5" textAnchor="middle" fill="#c3c8ea">Listening</text>
        {bars.map((h, i) => <rect key={i} className="art-wave" style={{ animationDelay: `${(((i * 53) % 10) / -6).toFixed(2)}s` }} x={16.5 + i * 8.1} y={95 - h / 2} width="5" height={h} rx="2.5" fill="url(#h3-bar)" />)}
        <rect x="14" y="134" width="100" height="40" rx="11" fill="#fff" fillOpacity=".13" />
        <text x="23" y="151" fontSize="10.5" fill="#fff">Shall I book it</text><text x="23" y="165" fontSize="10.5" fill="#fff">for 10:30?</text>
      </Phone>
    </Scene>
  );
}

/** Orbit: a content plan in an app panel. */
function ContentPlan() {
  const cells: Record<number, [string, number]> = { 1: ["#6d5be0", 2], 5: ["#f29a7c", 1], 8: ["#3b62c6", 2], 11: ["#4ec9c0", 1], 12: ["#f29a7c", 1], 15: ["#6d5be0", 2] };
  return (
    <Scene id="h4" base="#e58a78" glowA="#ffdcc0" glowB="#8b3f9e">
      <Panel>
        <text x="70" y="50" fontSize="14" fontWeight="700" fill={INK}>Content plan</text>
        <rect x="186" y="37" width="46" height="18" rx="9" fill="#e9e5ff" /><text x="209" y="49.5" fontSize="10" fontWeight="600" textAnchor="middle" fill="#4f3fc0">Week</text>
        {Array.from({ length: 20 }, (_, i) => <rect key={i} x={68 + (i % 5) * 33.4} y={64 + Math.floor(i / 5) * 26} width="30" height="22.5" rx="6" fill={TRAY} />)}
        {Object.entries(cells).map(([k, [fill, span]]) => { const i = +k, x = 68 + (i % 5) * 33.4, y = 64 + Math.floor(i / 5) * 26; return <g key={k}><rect x={x} y={y} width={span * 33.4 - 3.4} height="22.5" rx="6" fill={fill} /><rect x={x + 6} y={y + 9.5} width={span * 33.4 - 20} height="3.5" rx="1.7" fill="#fff" fillOpacity=".9" /></g>; })}
      </Panel>
    </Scene>
  );
}

export const heroArt = { crm: SalesGraph, clinic: Appointments, "ai-calling": LiveCall, orbit: ContentPlan };
export type HeroArtName = keyof typeof heroArt;
