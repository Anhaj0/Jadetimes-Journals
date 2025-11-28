import React from "react";
// Import from our new Unified Feature file
import { 
  HarvardReferenceTable, 
  VancouverReferenceGuidelines, 
  VancouverReferenceTable, 
  CitationGuidelines 
} from "../../features/publishing/PublishingComponents";

function Sidebar() {
  return (
    <aside className="hidden lg:block lg:w-64 lg:shrink-0 sticky top-24 h-fit">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b">Author guidelines</h3>
      <ul className="space-y-4 text-sm text-gray-700">
        <li>Authorship</li>
        <li>Writing and formatting</li>
      </ul>
    </aside>
  );
}

function MainContent() {
  return (
    <article className="w-full max-w-3xl mx-auto lg:mx-0 text-gray-900 leading-relaxed">
      <h1 className="text-4xl font-semibold mb-10">Author guidelines</h1>
      <h2 className="text-3xl font-semibold mb-6">Writing and formatting</h2>
      <p className="text-gray-700 mb-6">The title should be concise...</p>
      
      {/* Used components */}
      <HarvardReferenceTable />
      <VancouverReferenceGuidelines />
      <VancouverReferenceTable />
      <CitationGuidelines />
    </article>
  );
}

export default function AuthorGuidelines() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6 lg:flex lg:gap-12">
        <MainContent />
        <Sidebar />
      </div>
    </div>
  );
}