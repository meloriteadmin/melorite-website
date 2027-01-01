"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/data/navigation";
import { demoHrefForPath } from "@/lib/links";
import { NavLogo } from "@/components/shared/NavLogo";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { ProductsMenu, SimpleMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";

/** Sits at the top of the page and scrolls away with it. The geometry is the same on every page, so the logo never moves between them. */
export function Navbar() {
  const pathname = usePathname();
  const [last, setLast] = useState(pathname);
  const [turn, setTurn] = useState(0);
  if (pathname !== last) {
    setLast(pathname);
    setTurn(1 - turn);
  }

  return (
    <header className="nav" data-turn={turn} data-tone={pathname === "/" ? "gradient" : "plain"}>
      <div className="nav-in">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
        <div className="wrap">
          <div className="nav-row">
            <Link href="/" aria-label="Melorite home" className="nav-item justify-self-start rounded-md py-2" style={{ "--d": ".56s" } as CSSProperties}><NavLogo className="block h-[23px] w-auto md:h-[25px]" /></Link>
            <NavigationMenu aria-label="Main" className="hidden lg:flex" viewport>
              <NavigationMenuList className="gap-0">
                {mainNav.map((item, i) => {
                  const active = pathname.startsWith(item.href) || undefined;
                  return (
                    <NavigationMenuItem key={item.href} className="nav-item" style={{ "--d": `${(Math.abs(i - (mainNav.length - 1) / 2) - 0.5) * 0.23 + 0.1}s` } as CSSProperties}>
                      {item.menu ? (
                        <>
                          <NavigationMenuTrigger data-active={active} className="nav-link"><span>{item.label}</span></NavigationMenuTrigger>
                          <NavigationMenuContent>{item.menu === "products" ? <ProductsMenu /> : <SimpleMenu type={item.menu} />}</NavigationMenuContent>
                        </>
                      ) : (
                        <NavigationMenuLink asChild active={active}><Link href={item.href} data-active={active} aria-current={active ? "page" : undefined} className="nav-link"><span>{item.label}</span></Link></NavigationMenuLink>
                      )}
                    </NavigationMenuItem>
                  );
                })}
              </NavigationMenuList>
            </NavigationMenu>
            <div className="col-start-3 flex items-center gap-2 justify-self-end">
              <Link href={demoHrefForPath(pathname)} style={{ "--d": ".56s" } as CSSProperties} className="nav-item btn btn-accent hidden sm:inline-flex">Book a demo</Link>
              <MobileMenu />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
