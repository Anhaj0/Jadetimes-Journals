import React, { useState } from 'react';
import { ApplyForm, ReferForm } from '../features/community/EditorialForms';

const EditorialCommunity = () => {
  const [activeForm, setActiveForm] = useState('refer');

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8 lg:p-16 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          
          {/* LEFT CONTENT */}
          <div className="md:col-span-2 lg:col-span-3">
            <h1 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-6 text-center"> 
              Join our editorial community
            </h1>
            <p className="text-gray-600 mb-8 max-w-5xl text-center mx-auto">
              Shape the future of research in your field. Joining an editorial community enables you to play a
              crucial role in our peer review and to be involved in the strategic direction of our journals.
            </p>

            {/* TOGGLE */}
            <div className="flex justify-center mb-10">
              <div className="flex border border-gray-300 rounded-full overflow-hidden shadow-sm">
                <button
                  onClick={() => setActiveForm('apply')}
                  className={`py-2 px-6 text-sm font-medium transition-colors ${activeForm === 'apply' ? 'bg-gray-800 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                >
                  Apply to join
                </button>
                <button
                  onClick={() => setActiveForm('refer')}
                  className={`py-2 px-6 text-sm font-medium transition-colors ${activeForm === 'refer' ? 'bg-gray-800 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                >
                  Refer a colleague
                </button>
              </div>
            </div>

            {/* FORMS */}
            <div className="flex justify-center">
               {activeForm === 'apply' ? <ApplyForm /> : <ReferForm />}
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="md:col-span-1 lg:col-span-1 pl-4 md:pl-8 border-l border-gray-200">
            <h2 className="text-m font-semibold text-gray-800 mb-4">Why join?</h2>
            <p className="text-sm text-gray-700 mb-4">
              Joining Frontiers' editorial community is an opportunity to be recognized as an expert
              in your field and to contribute to the peer review process of cutting-edge research.
            </p>
            <a href="#" className="text-sm text-blue-600 hover:underline font-medium">
              Learn more about peer review &gt;
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default EditorialCommunity;