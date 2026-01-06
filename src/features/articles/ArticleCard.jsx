
// Basic ArticleCard component if missing
import React from 'react';
import { Link } from 'react-router-dom';

export default function ArticleCard({ article }) {
  if (!article) return null;
  return (
    <Link to={`/articles/${article.id}`} className="block border border-slate-200 rounded p-4 hover:shadow-md transition-shadow">
      <h3 className="font-bold text-lg mb-2">{article.title}</h3>
      <div className="text-sm text-slate-500 flex justify-between">
        <span>{article.journal}</span>
        <span>{article.published || article.date}</span>
      </div>
    </Link>
  );
}