import React from "react";
import timelineImage from "../../assets/images/card_peer_review.png";
import {
  PeerReviewUniqueSection,
  SafeHandsSection,
  EditorsReviewersSection,
  TestimonialCard,
  WhatToReadNext
} from "../../features/publishing/PublishingComponents";

const PeerReviewPage = () => {
  return (
    <div className="min-h-screen bg-white text-gray-800 p-8 md:p-12 lg:p-16">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row">
        <main className="lg:w-3/4 pr-0 lg:pr-16 xl:pr-24">
          <h1 className="text-4xl font-semibold text-gray-900 mb-8">Peer review</h1>
          <img src={timelineImage} alt="Timeline" className="w-full h-auto my-8" />
          
          <PeerReviewUniqueSection />
          <SafeHandsSection />
          <EditorsReviewersSection />
          <TestimonialCard />
          <WhatToReadNext />
        </main>
      </div>
    </div>
  );
};
export default PeerReviewPage;