import React from 'react';

function ArticleTypes() {
  return (
    <div className="bg-white text-gray-800 py-10 md:py-10 lg:py-2 px-4 md:px-2 lg:px-20 ">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-semibold mb-8">
          Article types
        </h1>

        <div className="space-y-6">
          <p className="leading-relaxed max-w-3xl">
            We offer a range of article types to optimally support our various academic communities in<br /> 
            communicating their results and research advances.
          </p>

          <p className="font-normal">
            A-Type Articles: <span className="font-normal">Original Research, Methods, Review, Hypothesis and Theory, Technology and<br /> 
            Code</span>
          </p>

          <p className="font-normal">
            B-Type Articles: <span className="font-normal">Mini Review, Perspective, Brief Research Report</span>
          </p>

          <p className="font-normal">
            C-Type Articles: <span className="font-normal">Data Report, Opinion</span>
          </p>

          <p className="font-normal">
            D-Type Articles: <span className="font-normal">Correction, Editorial.</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ArticleTypes;