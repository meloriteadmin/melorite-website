import Link from "next/link";
import { resourceHref, type Resource } from "@/data/resources";
import { Reveal } from "@/components/animation/Reveal";
import { Btn } from "@/components/ui/kit";
import { Cover, readingTime, resourceType } from "./ResourceCards";

/** Featured read: large image left, copy right. */
export function ResourceFeature({ item, label }: { item: Resource; label?: string }) {
  return (
    <Reveal kind="card" className="grid items-center gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
      <Link href={resourceHref(item)} aria-label={item.title} className="zoom block rounded-[24px]"><Cover item={item} width={250} className="block min-h-[340px] rounded-[24px] md:min-h-[460px]" /></Link>
      <div><p className="text-[14px] text-mute">{label ?? item.category} · {resourceType(item)} · {readingTime(item)}</p><h2 className="t-title mt-4 max-w-[22ch]">{item.title}</h2><p className="t-body mt-4 max-w-[52ch]">{item.description}</p><Btn href={resourceHref(item)} arrow className="mt-7">Read more</Btn></div>
    </Reveal>
  );
}
