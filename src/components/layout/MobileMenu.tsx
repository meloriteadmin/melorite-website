"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type CSSProperties } from "react";
import { secondaryMenus } from "./MegaMenu";
import { mainNav } from "@/data/navigation";
import { menuProducts, productHref } from "@/data/products";
import { demoHrefForPath } from "@/lib/links";
import { Logo } from "@/components/shared/Logo";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** Mobile/tablet navigation drawer (Radix Sheet: focus trap, Escape, scroll lock). */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  const close = () => setOpen(false);
  const groups = mainNav.map((n) => ({
    ...n,
    links: n.menu === "products"
      ? [...menuProducts.map((p) => [p.menuLabel ?? p.short, productHref(p.slug)]), ["All products", "/products"], ["Melorite platform", "/platform"]]
      : n.menu ? secondaryMenus[n.menu].map(([label, href]) => [label, href]) : null,
  }));

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild><button type="button" aria-label="Open menu" className="burger lg:hidden" /></SheetTrigger>
      <SheetContent side="right" className="menu-sheet !max-w-none gap-0 border-0 bg-white p-0 sm:!max-w-[460px]" data-lenis-prevent>
        <SheetHeader className="h-[var(--nav)] justify-center px-[var(--gutter)]">
          <SheetTitle asChild><span><Logo className="h-[23px] md:h-[25px]" /><span className="sr-only">Menu</span></span></SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <nav className="faq no-scrollbar flex-1 content-start overflow-y-auto !gap-2 px-3 pb-4" aria-label="Mobile">
          {groups.map((group, i) => group.links ? (
            <details key={group.href} className="menu-step" style={step(i)} open={group.menu === "products"}>
              <summary className="!text-[22px]"><span>{group.label}</span><i aria-hidden /></summary>
              <ul className="grid gap-1 px-2 pb-2">{group.links.map(([label, href]) => <li key={href}><Link href={href} onClick={close} className="block rounded-xl bg-white px-4 py-3 text-[17px]">{label}</Link></li>)}</ul>
            </details>
          ) : <Link key={group.href} href={group.href} onClick={close} style={step(i)} className="menu-step flex min-h-[72px] items-center rounded-2xl bg-tray px-5 text-[22px] font-medium tracking-[-.03em]">{group.label}</Link>)}
        </nav>
        <div className="menu-step p-3" style={step(groups.length)}><Link href={demoHrefForPath(pathname)} onClick={close} className="btn btn-accent min-h-14 w-full">Book a demo</Link></div>
      </SheetContent>
    </Sheet>
  );
}
