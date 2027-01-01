"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { Btn, Backdrop } from "@/components/ui/kit";

const scenarios = [
  { label: "Appointments", title: "A calmer front desk", body: "Help a caller find an appointment and give your team a clear next step.", lines: ["Hello, thank you for calling. How can I help you today?", "I’d like to book an appointment for tomorrow.", "Of course. What time would work best for you?"] },
  { label: "Real estate", title: "Every enquiry gets a response", body: "Understand what a buyer is looking for and help arrange a site visit.", lines: ["Hello! Are you looking for a home or an investment property?", "A two-bedroom home. Can I arrange a site visit?", "Certainly. Let me take your preferred day and share it with our team."] },
  { label: "Orders", title: "Keep customers in the loop", body: "Confirm order details and capture changes for the people handling fulfilment.", lines: ["Hello, I’m calling to confirm your order details.", "Thank you. Can I update the delivery address?", "I can take the updated address and pass it to our fulfilment team."] },
  { label: "Follow-ups", title: "Pick up where you left off", body: "Continue the conversation with context and record the customer’s next step.", lines: ["Hello! I’m following up on your recent enquiry. Is now a good time?", "Yes, I’d like to know more before deciding.", "Happy to help. What would you like our team to walk you through?"] },
];

export function VoiceDemo() {
  const [active, setActive] = useState(0);
  const current = scenarios[active];
  return (
    <section id="voice-preview" className="section">
      <div className="wrap">
        <div className="intro"><div data-reveal="up"><p className="tag">Example conversations</p></div><h2 className="t-h2 mt-5" data-reveal="up">Hear how a call could go</h2>
          <div className="mt-7 flex flex-wrap justify-center gap-2" role="group" aria-label="Choose a conversation example">{scenarios.map((s, i) => <button key={s.label} type="button" aria-pressed={active === i} onClick={() => setActive(i)} className={`min-h-11 rounded-full px-5 text-[15px] transition-colors duration-300 ${active === i ? "bg-ink text-white" : "bg-tray hover:bg-[#e4e4e4]"}`}>{s.label}</button>)}</div>
        </div>
        <div className="tray lg:grid-cols-2" data-reveal="card">
          <div className="panel panel-ink flex min-h-[420px] flex-col md:!p-8">
            <div className="flex items-center gap-4"><span className="relative grid size-14 place-items-center rounded-full bg-brand"><Phone className="size-6" /><i className="absolute inset-0 rounded-full border border-brand" style={{ animation: "ring-out 2.4s ease-out infinite" }} aria-hidden /></span><div><p className="font-medium">Melorite AI Calling</p><p className="text-[14px] text-white/70">Example conversation</p></div></div>
            <div className="my-10 flex h-24 items-center gap-1" aria-hidden>{Array.from({ length: 48 }, (_, i) => <i key={i} className="h-full flex-1 rounded-full bg-white" style={{ animation: `bar-bounce ${0.9 + ((i * 37) % 7) / 10}s ease-in-out ${-((i * 53) % 10) / 10}s infinite` }} />)}</div>
            <h3 className="t-title mt-auto">{current.title}</h3><p className="mt-3 max-w-[46ch] text-white/80">{current.body}</p>
            <Btn href="/book-demo?product=ai-calling" tone="accent" className="mt-7 w-fit hover:!bg-white hover:!text-ink">Hear it in a demo</Btn>
          </div>
          <Backdrop scene="glacier" className="flex min-h-[420px] flex-col justify-center gap-3 rounded-xl p-5 md:p-8">
            <div key={active} className="grid gap-3" aria-live="polite">{current.lines.map((line, i) => <p key={line} className={`a-rise max-w-[88%] rounded-2xl p-4 shadow-lg ${i % 2 ? "ml-auto rounded-br-sm bg-brand text-white" : "rounded-bl-sm bg-white"}`} style={{ "--d": `${i * 0.35}s` } as React.CSSProperties}><span className={`mb-1 block text-[13px] ${i % 2 ? "text-white/85" : "text-mute"}`}>{i % 2 ? "Caller" : "Assistant"}</span>{line}</p>)}</div>
          </Backdrop>
        </div>
      </div>
    </section>
  );
}
