"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type CSSProperties } from "react";
import { Dialog } from "radix-ui";
import { secondaryMenus } from "./MegaMenu";
import { mainNav } from "@/data/navigation";
import { menuProducts, productHref } from "@/data/products";
import { demoHrefForPath } from "@/lib/links";

/** Phone and tablet menu. The panel drops down from under the top menu, and the button turns into a cross that closes it. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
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
    <Dialog.Root open={open} onOpenChange={setOpen} modal={false}>
      <Dialog.Trigger ref={button} aria-label={open ? "Close menu" : "Open menu"} className="nav-item burger lg:hidden" style={{ "--d": ".56s" } as CSSProperties} />
      <div className="menu-clip lg:hidden">
        <Dialog.Content aria-describedby={undefined} data-lenis-prevent onInteractOutside={(event) => { if (button.current?.contains(event.target as Node)) event.preventDefault(); }} className="menu-drop no-scrollbar max-h-[calc(100svh-var(--nav)-12px)] overflow-y-auto overscroll-contain rounded-[24px] bg-white p-3 text-ink shadow-[0_18px_40px_-20px_rgb(19_19_19/.3)]">
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <nav className="faq !gap-2" aria-label="Mobile">
            {groups.map((group) => group.links ? (
              <details key={group.href} name="mobile-menu">
                <summary className="!text-[20px]"><span>{group.label}</span><i aria-hidden /></summary>
                <ul className="grid gap-1 px-2 pb-2">{group.links.map(([label, href]) => <li key={href}><Link href={href} onClick={close} className="block rounded-xl bg-white px-4 py-3 text-[17px]">{label}</Link></li>)}</ul>
              </details>
            ) : <Link key={group.href} href={group.href} onClick={close} className="flex min-h-[72px] items-center rounded-2xl bg-tray px-5 text-[20px] font-medium tracking-[-.03em]">{group.label}</Link>)}
          </nav>
          <Link href={demoHrefForPath(pathname)} onClick={close} className="btn btn-accent mt-2 min-h-14 w-full">Book a demo</Link>
        </Dialog.Content>
      </div>
    </Dialog.Root>
  );
}
