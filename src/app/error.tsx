"use client";

import { PageTransition } from "@/components/animation/PageTransition";
import { Btn } from "@/components/ui/kit";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <PageTransition>
      <section className="p-3 pt-0"><div className="grid min-h-[600px] place-items-center rounded-[24px] bg-tray p-6 text-center"><div><p className="tag">Something went wrong</p><h1 className="t-h1 mt-5">We couldn’t load this page</h1><p className="t-body mt-5">Please try again. You can also explore our products or contact the Melorite team.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><button type="button" onClick={reset} className="btn">Try again</button><Btn href="/products" tone="light">View products</Btn><Btn href="/contact" tone="light">Contact</Btn></div></div></div></section>
    </PageTransition>
  );
}
