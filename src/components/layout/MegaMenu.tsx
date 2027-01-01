import Link from "next/link";
import { ArrowUpRight, Headset, Orbit, Stethoscope, Users, type LucideIcon } from "lucide-react";
import { menuProducts, productHref } from "@/data/products";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";

export const productIcons: Record<string, LucideIcon> = { Users, Stethoscope, Headset, Orbit };

const item = "group/item flex flex-row items-start gap-3 rounded-xl bg-white p-4 text-ink opacity-85 transition-opacity duration-200 hover:opacity-100 focus:opacity-100";

export function ProductsMenu() {
  return (
    <div className="w-[min(680px,92vw)]">
      <ul className="grid gap-2 sm:grid-cols-2">
        {menuProducts.map((p) => {
          const Icon = productIcons[p.icon];
          return (
            <li key={p.slug} className="flex">
              <NavigationMenuLink asChild>
                <Link href={productHref(p.slug)} className={`${item} w-full`}>
                  <span className="tile"><Icon className="text-white" /></span>
                  <span><span className="block text-[17px] font-medium leading-6 tracking-[-.04em]">{p.menuLabel ?? p.short}</span><span className="mt-1 block text-[14px] leading-5 text-mute">{p.summary}</span></span>
                </Link>
              </NavigationMenuLink>
            </li>
          );
        })}
      </ul>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {[["All products", "/products"], ["Melorite platform", "/platform"]].map(([label, href]) => <NavigationMenuLink asChild key={href}><Link href={href} className="flex flex-row items-center justify-between rounded-xl bg-ink px-4 py-3 text-[15px] text-white transition-colors hover:bg-brand hover:text-white focus:bg-brand focus:text-white">{label}<ArrowUpRight className="size-4 text-white" /></Link></NavigationMenuLink>)}
      </div>
    </div>
  );
}

export const secondaryMenus = {
  resources: [
    ["Blog", "/resources/blog", "Practical ideas for everyday business operations."],
    ["Guides", "/resources/guides", "Work through a complete business process."],
    ["Case Studies", "/resources/case-studies", "Illustrative workflows, explained step by step."],
  ],
  company: [
    ["About Melorite", "/company", "What we build, why we exist and how we work."],
    ["Contact", "/contact", "Talk to our team about a product or your workflow."],
  ],
} as const;

export function SimpleMenu({ type }: { type: keyof typeof secondaryMenus }) {
  return (
    <ul className="grid w-[min(380px,90vw)] gap-2">
      {secondaryMenus[type].map(([label, href, description]) => (
        <li key={href}>
          <NavigationMenuLink asChild>
            <Link href={href} className={`${item} !block`}><span className="block text-[17px] font-medium leading-6 tracking-[-.04em]">{label}</span><span className="mt-1 block text-[14px] leading-5 text-mute">{description}</span></Link>
          </NavigationMenuLink>
        </li>
      ))}
    </ul>
  );
}
