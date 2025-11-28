import React from "react";
import JournalSubmissionInfo from "../../features/publishing/JournalSubmissionInfo";
import JournalSubmissionBenefits from "../../features/publishing/JournalSubmissionBenefits";
import JournalSubmissionPromotion from "../../features/publishing/JournalSubmissionPromotion";

const WhySubmitPage = () => {
  return (
    <div className="bg-white pt-16">
      <JournalSubmissionInfo />
      <div className="-mt-20"><JournalSubmissionBenefits /></div>
      <div className="-mt-20"><JournalSubmissionPromotion /></div>
    </div>
  );
};
export default WhySubmitPage;