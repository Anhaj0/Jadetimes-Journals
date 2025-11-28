import React from "react";
import hero from "../../assets/images/hero.jpg";

export default function OpenAccessPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-4xl font-semibold text-gray-800 mb-10">Open access</h1>
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="space-y-6 text-lg text-gray-700 leading-relaxed mb-8">
          <p>We’re a gold open access publisher.</p>
          <div className="w-full max-w-2xl overflow-hidden">
            <img src={hero} alt="Open research" className="w-full h-auto object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}