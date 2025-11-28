import React from 'react';
import { Link } from 'react-router-dom';

function PublishingFees() {
  return (
    <div className="min-h-screen bg-white text-gray-800 p-8 md:p-16 lg:p-20">
      <div className="max-w-8xl mx-auto flex flex-col lg:flex-row">

        {/* --- Main Content Area (Left) --- */}
        <div className="lg:w-3/4 pr-0 lg:pr-24">
          <h1 className="text-4xl font-semibold mb-6">
            Publishing fees
          </h1>
          <p className="mb-12 leading-relaxed max-w-4xl">
            Open Access provides free and immediate online access to the scholarly literature for anyone in<br /> 
            the world to read, distribute and reuse. Frontiers, as a Gold Open Access publisher, offsets all the<br /> 
            costs associated with our high-quality publishing service through Article Processing Charges<br /> 
            (APCs): articles that are accepted for publication by our external editors following rigorous peer<br /> 
            review incur a publishing fee charged to authors, institutions, or funders.
          </p>

          {/* --- Article Processing Charges Table --- */}
          <div className="border border-gray-200 rounded-lg shadow-sm max-w-3xl">
            <div className="p-6 flex justify-between items-center border-b border-gray-200">
              <h2 className="text-xl font-semibold">Article processing charges</h2>
              <svg className="h-6 w-6 text-gray-500 cursor-pointer" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-white text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                  <tr>
                    <th scope="col" className="px-6 py-3 w-1/5">Journal</th>
                    <th scope="col" className="px-6 py-3 text-center">A Type Articles</th>
                    <th scope="col" className="px-6 py-3 text-center">B Type Articles</th>
                    <th scope="col" className="px-6 py-3 text-center">C Type Articles</th>
                    <th scope="col" className="px-6 py-3 text-center">D Type Articles</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200 text-sm">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap ">Frontiers in <br />Acoustics</td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">CHF 1,950</td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">CHF 900</td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">CHF 450</td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">0</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

       {/* Right Sidebar */}
       <div className="hidden md:block md:w-1/4 fixed top-20 right-10">
          <h3 className="text-md font-semibold text-gray-900 mb-4 border-b-2 border-black-300 pb-1 inline-block">
            For authors
          </h3>
          <ul className="space-y-6 text-sm font-semibold text-gray-600">
            <li><Link to="/publishing/why-submit" className="hover:text-black">Why submit?</Link></li>
            <li><Link to="/publishing/fee-policy" className="hover:text-black">Article types</Link></li>
            <li><Link to="/publishing/author-guidelines" className="hover:text-black">Author guidelines</Link></li>
            <li><Link to="/publishing/editor-guidelines" className="hover:text-black">Editor guidelines</Link></li>
            <li><Link to="/publishing/fee-policy" className="hover:text-black">Publishing fees</Link></li>
            <li><Link to="/publishing/submission-checklist" className="hover:text-black">Submission checklist</Link></li>
            <li><Link to="/contact" className="hover:text-black">Contact editorial office</Link></li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default PublishingFees;