import React from "react";
import publisherImage from "../../assets/images/optical.png";

const HowWePublishPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-semibold text-gray-800 tracking-tight mb-4">How we publish</h1>
        <div className="w-full max-w-2xl overflow-hidden mb-8">
          <img src={publisherImage} alt="Researchers" className="w-full h-auto object-cover" />
        </div>
        <p className="text-base text-gray-700 leading-relaxed mb-8">
           Jadetimes Journals' approach to publishing is driven by the principle of placing publishing back into the hands of researchers.
        </p>
      </div>
    </div>
  );
};
export default HowWePublishPage;