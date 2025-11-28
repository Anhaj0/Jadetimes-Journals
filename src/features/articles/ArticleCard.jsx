import React from "react";
import { Link } from "react-router-dom";

export default function ArticleCard({ a }) {
  return (
    <article className="relative bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full group">
      
      {/* Thumbnail Image */}
      {a.thumbnail && (
        <div className="w-full h-40 bg-slate-50 overflow-hidden">
          <img 
            src={a.thumbnail} 
            alt="" 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
          />
        </div>
      )}

      <div className="p-5 flex flex-col flex-1">
        {/* kind + date */}
        <div className="text-[10px] tracking-wide uppercase font-semibold text-slate-500">
          {a.kind}
        </div>
        <div className="text-xs text-slate-500 mt-0.5">
          Published on {a.published}
        </div>

        {/* title */}
        <h3 className="mt-3 text-lg leading-snug font-semibold">
          <Link
            to={`/articles/${a.id}`}
            className="relative z-10 text-slate-800 group-hover:text-blue-600 transition-colors"
          >
            <span className="absolute inset-0" aria-hidden="true"></span>
            {a.title}
          </Link>
        </h3>

        {/* authors */}
        <div className="mt-3 text-slate-600">
          <p className="text-sm leading-relaxed">
            {(a.authors || [])
              .map((author) => (typeof author === 'string' ? author : author.name))
              .join(" · ")}
          </p>
        </div>

        {/* footer */}
        <div className="mt-auto pt-4 text-xs text-slate-600">
          <div className="font-medium text-slate-700">{a.journal}</div>
          <div className="text-slate-500 truncate">{a.doi}</div>
        </div>
      </div>
    </article>
  );
}