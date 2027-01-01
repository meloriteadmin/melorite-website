import Image from "next/image";
import { cn } from "@/lib/utils";

const files = { dark: "/brand/melorite-logo.svg", ink: "/brand/melorite-logo-dark-surface.svg" };

/** Melorite wordmark. `dark` for white surfaces, `ink` for near-black panels. */
export function Logo({ tone = "dark", className }: { tone?: keyof typeof files; className?: string }) {
  return <Image src={files[tone]} alt="Melorite" width={1531} height={286} unoptimized loading="eager" className={cn("h-[24px] w-auto", className)} />;
}

/** The "m" from the wordmark, for hubs and small tiles. */
export function LogoMark({ light = false, className }: { light?: boolean; className?: string }) {
  return <Image src={light ? "/brand/melorite-m-light.svg" : "/brand/melorite-m.svg"} alt="" aria-hidden width={355} height={219} unoptimized className={cn("h-auto w-6", className)} />;
}
