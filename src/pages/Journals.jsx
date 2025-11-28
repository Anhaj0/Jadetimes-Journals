import React, { useMemo, useState } from "react";
import JournalCard from "../features/journals/JournalCard";
import { SearchBar, CategoryTabs, SortSelect, RightRail } from "../features/journals/JournalListControls";
import { JOURNALS, MOST_VIEWED } from "../data/journals";

export default function Journals() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("letter");

  const filtered = useMemo(() => {
    let list = JOURNALS.filter(
      (j) =>
        (cat === "All" || j.category === cat) &&
        (q.trim() === "" ||
          j.title.toLowerCase().includes(q.toLowerCase()) ||
          j.blurb.toLowerCase().includes(q.toLowerCase()))
    );

    switch (sort) {
      case "impact-desc":
        list.sort((a, b) => b.impact - a.impact);
        break;
      case "articles-desc":
        list.sort((a, b) => b.articles - a.articles);
        break;
      default:
        list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [q, cat, sort]);

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchBar value={q} onChange={setQ} />

        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
          <CategoryTabs active={cat} setActive={setCat} />
          <div className="sm:ml-auto">
            <SortSelect sort={sort} setSort={setSort} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
          <section>
            <h1 className="text-3xl font-semibold mb-3">
              {filtered.length} journal{filtered.length !== 1 ? "s" : ""}
            </h1>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {filtered.length === 0 ? (
                <div className="py-10 text-slate-500">
                  No journals found in this category.
                </div>
              ) : (
                filtered.map((j) => <JournalCard key={j.id} j={j} />)
              )}
            </div>
          </section>

          <RightRail items={MOST_VIEWED} />
        </div>
      </div>
    </div>
  );
}