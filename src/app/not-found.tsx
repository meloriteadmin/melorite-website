import { PageTransition } from "@/components/animation/PageTransition";
import { Btn, Backdrop } from "@/components/ui/kit";

export const metadata = { robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <PageTransition>
      <section className="p-3 pt-0">
        <Backdrop scene="horizon" className="[--l1:80%] [--l2:8%] grid min-h-[640px] place-items-center rounded-[24px] p-6 text-center">
          <div><p className="tag a-rise">Error 404</p><h1 className="t-display mt-5">This page can’t be found</h1><p className="mt-5">The page you’re looking for doesn’t exist or has moved.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><Btn href="/" tone="accent" arrow>Back to home</Btn><Btn href="/products" tone="glass">View products</Btn><Btn href="/contact" tone="glass">Contact</Btn></div></div>
        </Backdrop>
      </section>
    </PageTransition>
  );
}
