import { ArrowUpRight, CalendarCheck, Check, Phone, Plus, TrendingUp, UserRound } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { type SceneName } from "@/components/ui/kit";
import { cn } from "@/lib/utils";

/* Small product cards drawn at 214px. Every figure is sample data and the
   sections that use them say so; none of it describes a real customer. */
export const CARD = 214;

const base = "relative flex h-full w-full flex-col overflow-hidden p-4 text-left text-ink";
const Chip = ({ children }: { children: React.ReactNode }) => <span className="inline-flex items-center rounded-full bg-[#dff3e4] px-1.5 py-0.5 text-[9px] font-medium leading-none text-[#1c6b36]">{children}</span>;

export function PipelineCard() {
  return (
    <div className={cn(base, "bg-white")}>
      <div className="-m-2 mb-3 flex items-center justify-between rounded-xl bg-ink p-3 text-white"><div><p className="text-[12px] leading-tight">Pipeline</p><p className="text-[9px] text-white/60">This week</p></div><TrendingUp className="size-4" /></div>
      <p className="text-[34px] leading-none tracking-[-.04em]">₹6.8L</p><p className="mt-1 text-[10px] text-mute">Open quotations</p>
      <div className="mt-auto flex flex-wrap gap-1.5">{["New", "Proposal", "Won"].map((x) => <span key={x} className="rounded-full bg-tray px-2.5 py-1.5 text-[10px] leading-none">{x}</span>)}</div>
    </div>
  );
}

export function FollowUpCard() {
  return (
    <div className={cn(base, "bg-white")}>
      <p className="text-[11px] text-mute">Follow-ups today</p>
      <p className="mt-1 text-[24px] leading-none tracking-[-.03em]">9 <span className="text-mute">/ 14</span></p>
      <div className="mt-3 h-2 rounded-full bg-tray"><div className="fill h-full w-[64%] rounded-full bg-brand" /></div>
      <div className="mt-auto grid gap-1.5">{[["Meera Joshi", "Quote"], ["Rahul Verma", "Call"], ["Isha Rao", "Visit"]].map(([n, t]) => <div key={n} className="flex items-center gap-2 rounded-lg bg-tray px-2 py-1.5"><span className="grid size-4 place-items-center rounded-full bg-ink text-white"><UserRound className="size-2.5" /></span><span className="flex-1 truncate text-[10px]">{n}</span><span className="text-[9px] text-mute">{t}</span></div>)}</div>
    </div>
  );
}

export function ReportCard() {
  return (
    <div className={cn(base, "bg-white")}>
      <p className="text-[19px] leading-[1.15] tracking-[-.03em]">Every enquiry,<br />accounted for</p>
      <div className="mt-auto flex h-[104px] items-end gap-1.5">{[18, 26, 40, 52, 58, 96, 78].map((h, i) => <div key={i} className={cn("bar flex-1 rounded-[4px]", i === 5 ? "bg-brand" : "bg-[#e4e4e4]")} style={{ height: `${h}%`, "--i": i } as React.CSSProperties} />)}</div>
      <div className="mt-1.5 flex gap-1.5 text-center text-[8px] text-mute">{["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className="flex-1">{d}</span>)}</div>
    </div>
  );
}

export function CallCard() {
  return (
    <div className={cn(base, "bg-ink text-white")}>
      <div className="flex items-center gap-2"><span className="grid size-7 place-items-center rounded-full bg-brand"><Phone className="size-3.5" /></span><div><p className="text-[11px] leading-tight">Incoming call</p><p className="text-[9px] text-white/60">AI Calling</p></div></div>
      <div className="my-auto flex h-10 items-center gap-[3px]">{Array.from({ length: 26 }, (_, i) => <i key={i} className="h-full flex-1 rounded-full bg-white/85" style={{ animation: `bar-bounce ${0.9 + ((i * 37) % 7) / 10}s ease-in-out ${-((i * 53) % 10) / 10}s infinite` }} />)}</div>
      <p className="rounded-xl bg-white/10 p-2.5 text-[11px] leading-snug">Tomorrow, 10:30 am works. Shall I book it?</p>
    </div>
  );
}

export function AppointmentsCard() {
  return (
    <div className={cn(base, "bg-white")}>
      <div className="flex items-center justify-between"><p className="text-[12px]">Appointments</p><CalendarCheck className="size-4 text-brand" /></div>
      <div className="mt-auto grid gap-1.5">{["9:30|Ananya Rao", "10:30|Vikram Das", "11:15|Sana Khan", "12:00|Diya Patel"].map((row, i) => { const [t, n] = row.split("|"); return <div key={n} className={cn("flex items-center gap-2 rounded-lg px-2.5 py-2", i === 1 ? "bg-brand text-white" : "bg-tray")}><span className={cn("w-8 text-[9px]", i === 1 ? "text-white/85" : "text-mute")}>{t}</span><span className="flex-1 truncate text-[10.5px]">{n}</span>{i === 0 && <Check className="size-3 text-[#1c6b36]" />}{i === 1 && <span className="text-[9px]">Next</span>}</div>; })}</div>
    </div>
  );
}

export function StatementCard() {
  return <div className={cn(base, "justify-center bg-ink text-white")}><p className="text-[19px] leading-[1.25] tracking-[-.04em]">People <span className="opacity-55">know the context.</span> Work <span className="opacity-55">has a clear owner.</span> The next step <span className="opacity-55">stays in view.</span></p></div>;
}

export function SceneCard({ scene = "blossom", labels = ["Leads", "Calls"] }: { scene?: SceneName; labels?: [string, string] }) {
  return (
    <div className={cn(base, `g-${scene}`)}>
      <span className="relative ml-2 mt-6 flex w-fit items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-2.5 text-[11px] shadow-lg"><i className="grid size-5 place-items-center rounded-full bg-brand text-white"><UserRound className="size-3" /></i>{labels[0]}<Chip>Live</Chip></span>
      <span className="relative ml-auto mt-7 flex w-fit items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-2.5 text-[11px] shadow-lg"><i className="grid size-5 place-items-center rounded-full bg-ink text-white"><Phone className="size-2.5" /></i>{labels[1]}<Chip>Live</Chip></span>
    </div>
  );
}

export function RecordCard() {
  return (
    <div className={cn(base, "items-center justify-center bg-brand text-center text-white")}>
      <span className="grid size-12 place-items-center rounded-full bg-white text-brand"><Plus className="size-5" /></span>
      <p className="mt-4 text-[19px] leading-tight tracking-[-.03em]">One shared record</p><p className="mt-1 text-[10.5px] text-white/85">Customer, history, next step</p>
    </div>
  );
}

export function TagsCard() {
  const rows = [["Leads", "Quotes", "Visits", "Orders"], ["Approvals", "Content", "Shoots", "Invoices"], ["Reminders", "Reports", "Notes", "Calls"]];
  return (
    <div className={cn(base, "gap-2 bg-[#ececec]")}>
      {rows.map((row, i) => <div key={i} className={cn("marquee -mx-4", i % 2 === 1 && "rev")} style={{ "--gap": "6px", "--dur": "16s" } as React.CSSProperties}>{[0, 1].map((k) => <div key={k}>{row.map((x) => <span key={x} className="whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-[10.5px]">{x}</span>)}</div>)}</div>)}
      <p className="mt-auto text-[19px] leading-[1.15] tracking-[-.03em]">Work moves,<br />nothing is retyped</p>
    </div>
  );
}

export function ApprovalCard() {
  return (
    <div className={cn(base, "bg-white")}>
      <div className="g-ocean -m-2 mb-0 h-[92px] rounded-xl" />
      <p className="mt-5 text-[12px]">Reel 04, second draft</p><p className="text-[10px] text-mute">Shared with the client</p>
      <div className="mt-auto flex gap-1.5"><span className="flex flex-1 items-center justify-center gap-1 rounded-full bg-brand py-2 text-[10px] leading-none text-white"><Check className="size-3" />Approve</span><span className="flex-1 rounded-full bg-tray py-2 text-center text-[10px] leading-none">Revise</span></div>
    </div>
  );
}

export function PrescriptionCard() {
  return (
    <div className={cn(base, "bg-white")}>
      <div className="flex items-center gap-2"><span className="grid size-8 place-items-center rounded-full bg-tray text-[10px]">AR</span><div><p className="text-[11.5px] leading-tight">Ananya Rao</p><p className="text-[9px] text-mute">Follow-up visit</p></div></div>
      <div className="mt-3 grid gap-2 border-t border-line pt-3">{["Last visit|12 Sept", "Notes|3 entries", "Prescription|Ready"].map((row) => { const [a, b] = row.split("|"); return <p key={a} className="flex justify-between text-[10.5px]"><span className="text-mute">{a}</span>{b}</p>; })}</div>
      <span className="mt-auto flex items-center justify-between rounded-xl bg-ink px-3 py-2.5 text-[10.5px] text-white">Open record<ArrowUpRight className="size-3" /></span>
    </div>
  );
}

export function MarkCard() {
  return <div className={cn(base, "items-center justify-center bg-ink")}><Logo tone="ink" className="h-auto w-[150px]" /></div>;
}

const miniCards = { pipeline: PipelineCard, followUp: FollowUpCard, report: ReportCard, call: CallCard, appointments: AppointmentsCard, statement: StatementCard, scene: SceneCard, record: RecordCard, tags: TagsCard, approval: ApprovalCard, prescription: PrescriptionCard, mark: MarkCard } as const;
export type MiniName = keyof typeof miniCards;

/** Draws a mini card at any width by scaling the 214px original. */
export function Mini({ name, width = CARD, className, style }: { name: MiniName; width?: number; className?: string; style?: React.CSSProperties }) {
  const Card = miniCards[name];
  return <div className={cn("shrink-0 overflow-hidden", className)} style={{ width, height: width, borderRadius: (16 * width) / CARD, ...style }} aria-hidden><div style={{ width: CARD, height: CARD, transform: `scale(${width / CARD})`, transformOrigin: "0 0" }}><Card /></div></div>;
}

/** Cards that suit each product, most characteristic first. */
export const productMinis: Record<string, [MiniName, MiniName, MiniName]> = {
  crm: ["pipeline", "followUp", "report"], clinic: ["appointments", "prescription", "followUp"], "ai-calling": ["call", "statement", "record"], orbit: ["approval", "tags", "report"],
  agency: ["approval", "tags", "report"], "real-estate": ["followUp", "record", "pipeline"], commerce: ["tags", "call", "report"],
};

function Floating({ className, delay = 0, children }: { className: string; delay?: number; children: React.ReactNode }) {
  return <div className={cn("absolute", className)}><div data-reveal="card" style={{ "--d": `${delay}s` } as React.CSSProperties}><div className="a-float" style={{ "--d": `${-delay * 20}s` } as React.CSSProperties}>{children}</div></div></div>;
}

/** Two overlapping, slightly rotated cards. */
export function TiltedPair({ back, front, className, width = 200 }: { back: MiniName; front: MiniName; className?: string; width?: number }) {
  return (
    <div className={cn("relative mx-auto max-sm:[zoom:.66]", className)} style={{ width: width * 1.55, height: width * 1.32 }} aria-hidden>
      <Floating className="left-0 top-0 -rotate-6"><Mini name={back} width={width} className="tilt-shadow" /></Floating>
      <Floating className="bottom-0 right-0 rotate-6" delay={0.12}><Mini name={front} width={width} className="tilt-shadow" /></Floating>
    </div>
  );
}
