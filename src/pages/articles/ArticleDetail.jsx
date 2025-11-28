import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ARTICLES } from '../../data/articles';
import ArticleCard from '../../features/articles/ArticleCard'; // Fixed import
import {
  Download, Info, ChevronRight, ChevronDown, User, Facebook, Linkedin, Twitter, FileText, Copy, Check, Globe,
} from 'lucide-react';

function AuthorList({ authors = [], affiliations = [] }) {
  return (
    <div>
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        {authors.map((author, idx) => {
          const name = typeof author === 'string' ? author : author.name;
          const avatar = typeof author === 'object' ? author.avatar : null;
          return (
            <div key={idx} className="flex items-center gap-1.5 text-gray-700">
              {avatar ? <img src={avatar} alt={name} className="w-6 h-6 rounded-full" /> : <User className="w-5 h-5 text-gray-400" />}
              <span className="font-medium">{name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TableOfContents({ toc = [] }) {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="border-b border-gray-200 pb-4 mb-4">
      <button className="flex justify-between items-center w-full mb-3" onClick={() => setIsOpen(!isOpen)}>
        <h3 className="text-lg font-semibold">Table of contents</h3>
        <ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? '' : '-rotate-90'}`} />
      </button>
      {isOpen && (
        <ul className="space-y-2 list-none pl-0">
          {toc.map((item) => (
            <li key={item.id}><a href={`#${item.id}`} className="block text-gray-600 hover:text-blue-600 hover:underline">{item.label}</a></li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PeopleList({ title, people = [] }) {
  return (
    <div className="border-b border-gray-200 pb-4 mb-4">
      <h3 className="text-lg font-semibold mb-3">{title}</h3>
      <ul className="space-y-3 list-none pl-0">
        {people.map((person, i) => (
          <li key={i} className="flex items-center gap-2">
            <img src={person.avatar} alt={person.name} className="w-8 h-8 rounded-full" />
            <a href={person.url} className="text-gray-700 hover:text-blue-600 hover:underline">{person.name}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ArticleDetail() {
  const { id } = useParams();
  const article = ARTICLES.find((x) => String(x.id) === String(id));
  const [didCopy, setDidCopy] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  if (!article) return <div className="p-10">Article not found</div>;

  const a = article;

  return (
    <div className="bg-white">
      <div className="bg-blue-50 border-b border-blue-200 py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <Info className="w-6 h-6 text-blue-600" />
          <p className="text-blue-800">Your new experience awaits.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-12">
          <main className="lg:col-span-8">
            <header className="mb-8">
               <div className="text-sm font-semibold text-blue-600 uppercase">{a.kind}</div>
               <div className="text-sm text-gray-500 mt-1">{a.journal} | {a.published}</div>
               <h1 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900 leading-tight">{a.title}</h1>
               <div className="mt-6"><AuthorList authors={a.authors} affiliations={a.affiliations} /></div>
            </header>
            {a.abstract && (
              <section className="p-6 bg-gray-50 rounded-lg mb-8">
                <h2 className="text-xl font-semibold mb-4">Abstract</h2>
                <div className="space-y-3 text-gray-700">{a.abstract.background}</div>
              </section>
            )}
            {a.body && <article className="prose prose-slate lg:prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: a.body }} />}
          </main>
          
          <aside className="lg:col-span-4 mt-12 lg:mt-0">
             <div className="sticky top-28 space-y-6">
                <button className="bg-green-600 text-white w-full flex items-center justify-center gap-2 py-3 rounded-full font-semibold">
                  <Download className="w-5 h-5" /><span>Download</span>
                </button>
                <PeopleList title="Edited by" people={a.editors || []} />
                <TableOfContents toc={a.toc} />
             </div>
          </aside>
        </div>
      </div>
    </div>
  );
}