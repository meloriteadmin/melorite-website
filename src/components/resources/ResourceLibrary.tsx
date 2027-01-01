"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import type { Resource } from "@/data/resources";
import { ArticleCards } from "./ResourceCards";

/** Topic filter and search over a collection. */
export function ResourceLibrary({ items }: { items: Resource[] }) {
  const [topic, setTopic] = useState("All");
  const [query, setQuery] = useState("");
  const topics = ["All", ...new Set(items.map((item) => item.category))];
  const needle = query.toLowerCase().trim();
  const filtered = items.filter((item) => (topic === "All" || item.category === topic) && `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(needle));
  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter resources by topic" className="flex flex-wrap gap-2">{topics.map((label) => <button type="button" key={label} aria-pressed={topic === label} onClick={() => setTopic(label)} className={`min-h-11 rounded-full px-4 text-[15px] transition-colors duration-300 ${topic === label ? "bg-ink text-white" : "bg-tray hover:bg-[#e4e4e4]"}`}>{label}</button>)}</div>
        <div className="relative w-full shrink-0 lg:w-[280px]"><Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-mute" /><input aria-label="Search resources" placeholder="Search" value={query} onChange={(event) => setQuery(event.target.value)} className="field !min-h-12 !py-2.5 !pl-11 !pr-12" />{query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")} className="absolute right-0.5 top-0.5 grid size-11 place-items-center"><X className="size-4" /></button>}</div>
      </div>
      <p role="status" aria-live="polite" className="sr-only">{filtered.length} resources found</p>
      {filtered.length ? <ArticleCards items={filtered} /> : <div className="panel-grey py-16 text-center"><h3 className="t-h3">No resources found</h3><p className="t-body mt-2">Try another topic or search term.</p><button type="button" onClick={() => { setQuery(""); setTopic("All"); }} className="btn mt-6">Reset filters</button></div>}
    </div>
  );
}
