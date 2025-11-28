import React, { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { JOURNALS } from "../../data/journals";
import editorAvatar from "../../assets/images/thul-DE1C653C-3AE8-40EE-B6569274C2EF87CB.png";

const RightToc = ({ items }) => (
  <aside className="hidden lg:block lg:w-80">
    <div className="lg:sticky lg:top-24">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">About this journal</h3>
      <span className="block w-16 h-[3px] bg-gray-300 mb-5" />
      <ul className="space-y-3 text-gray-700">
        {items.map((t) => (
          <li key={t.id}><a href={`#${t.id}`} className="hover:text-black">{t.label}</a></li>
        ))}
      </ul>
    </div>
  </aside>
);

const EditorCard = ({ name, role, org, city }) => (
  <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm flex gap-4 items-center">
    <img src={editorAvatar} alt={name} className="w-16 h-16 rounded-full object-cover" />
    <div className="min-w-0">
      <h4 className="font-semibold text-gray-900">{name}</h4>
      <p className="text-sm text-gray-600 truncate">{org}</p>
      <p className="text-sm text-gray-600">{city}</p>
      <p className="mt-3 text-xs text-gray-500">{role}</p>
    </div>
  </div>
);

export default function JournalAbout() {
  const { id } = useParams();
  const journal = useMemo(() => JOURNALS?.find((j) => j.id === id) || { title: "Journal" }, [id]);

  const toc = [
    { id: "field-chief-editor", label: "Field chief editor" },
    { id: "mission-scope", label: "Mission & scope" },
    { id: "facts", label: "Facts" },
  ];

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="mb-6 text-sm text-gray-600">
          <Link to="/" className="hover:underline">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/journals" className="hover:underline">Journals</Link>
          <span className="mx-2">/</span>
          <Link to={`/journals/${id}`} className="hover:underline">{journal.title}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium">About</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6">
          {journal.title}
        </h1>

        <div className="flex flex-col lg:flex-row gap-10">
          <main className="flex-1 min-w-0">
            <section id="field-chief-editor" className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-5">Field chief editor</h2>
              <EditorCard
                name={journal.fieldEditor || "Editor Name"}
                role={`Field Chief Editor – ${journal.title}`}
                org={journal.org || "University"}
                city="City, Country"
              />
            </section>
            <section id="mission-scope" className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 mb-5">Mission &amp; scope</h2>
              <p className="text-gray-700 leading-relaxed mb-4">{journal.blurb}</p>
            </section>
          </main>
          <RightToc items={toc} />
        </div>
      </div>
    </div>
  );
}