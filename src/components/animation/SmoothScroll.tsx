"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";

declare global {
  interface Window {
    /** Active Lenis instance (absent on touch devices and for reduced-motion visitors). */
    __lenis?: Lenis;
  }
}

/** Marks `[data-reveal]` elements once they are on screen, including ones added after navigation. */
function useReveals() {
  useEffect(() => {
    const show = (el: Element) => el.setAttribute("data-in", "");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) { show(entry.target); io.unobserve(entry.target); }
      }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    const loops = ".marquee, .ring-stage, .orbit, [data-loop]";
    const idle = new IntersectionObserver((entries) => entries.forEach((entry) => entry.target.toggleAttribute("data-idle", !entry.isIntersecting)), { rootMargin: "120px" });
    const scan = (root: ParentNode) => {
      root.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => io.observe(el));
      root.querySelectorAll(loops).forEach((el) => idle.observe(el));
    };
    scan(document);
    document.documentElement.setAttribute("data-motion", "");
    const mo = new MutationObserver((records) => records.forEach((record) => record.addedNodes.forEach((node) => {
      if (!(node instanceof Element)) return;
      if (node.matches("[data-reveal]:not([data-in])")) io.observe(node);
      scan(node);
    })));
    mo.observe(document.body, { childList: true, subtree: true });
    // The last elements on a page can sit below the reveal line even at full scroll.
    const atEnd = () => { if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) document.querySelectorAll("[data-reveal]:not([data-in])").forEach(show); };
    window.addEventListener("scroll", atEnd, { passive: true });
    return () => { io.disconnect(); idle.disconnect(); mo.disconnect(); window.removeEventListener("scroll", atEnd); };
  }, []);
}

/** Lightly eased wheel scrolling on desktop, close to native. Touch, keyboard and reduced-motion scrolling stay native. */
function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    let cancelled = false;
    let instance: Lenis | undefined;
    void import("lenis").then(({ default: LenisScroll }) => {
      if (cancelled) return;
      instance = new LenisScroll({ autoRaf: true, lerp: 0.3, anchors: { offset: -24 } });
      window.__lenis = instance;
    });
    return () => { cancelled = true; instance?.destroy(); window.__lenis = undefined; };
  }, []);
}

/** Share scroll reveals and smooth scrolling across every route. */
export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prevPath = useRef(pathname);
  useReveals();
  useSmoothScroll();

  // Client-side navigations land at the top (or at the hash target). Skipped on first load.
  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    const hash = window.location.hash;
    const frame = requestAnimationFrame(() => {
      let el: HTMLElement | null = null;
      try {
        el = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      } catch {
        // A malformed URL fragment should not interrupt navigation.
      }
      const lenis = window.__lenis;
      if (el && lenis) lenis.scrollTo(el, { immediate: true, offset: -24 });
      else if (el) el.scrollIntoView({ block: "start" });
      else if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: "auto" });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return children;
}
