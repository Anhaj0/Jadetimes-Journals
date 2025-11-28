import React, { useState, useMemo } from "react";
import { SearchBar } from "../features/journals/JournalListControls"; // Reusing the search bar!
import ArticleCard from "../features/articles/ArticleCard";
import { ARTICLES } from "../data/articles";

const TABS = ["Most recent", "Most viewed", "Most cited"];
const FILTERS = ["Domains", "Journals", "Sections", "Type", "Date", "Part of Research Topics"];

export default function Articles() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("Most recent");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return ARTICLES.filter(
      (a) =>
        query === "" ||
        a.title.toLowerCase().includes(query) ||
        (a.authors || []).some(auth => (typeof auth === 'string' ? auth : auth.name).toLowerCase().includes(query)) ||
        a.journal.toLowerCase().includes(query)
    );
  }, [q, tab]);

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchBar value={q} onChange={setQ} />
        <h1 className="text-4xl font-semibold mt-4">
          {filtered.length.toLocaleString()} article{filtered.length !== 1 ? "s" : ""}
        </h1>

        <div className="mt-6 flex items-center gap-8 border-b border-slate-200 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`pb-3 -mb-px text-lg whitespace-nowrap ${
                t === tab ? "text-slate-900 font-semibold border-b-2 border-slate-900" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          {FILTERS.map((f) => (
            <button key={f} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm shadow-sm hover:border-slate-300">
              {f}
              <svg width="16" height="16" viewBox="0 0 24 24" className="text-slate-500">
                <path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <ArticleCard key={a.id} a={a} />
          ))}
        </div>
      </div>
    </div>
  );
}