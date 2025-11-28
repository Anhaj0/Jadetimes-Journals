import React from "react";
import PublishingFees from "../../features/publishing/PublishingFees";
import ArticleTypes from "../../features/publishing/ArticleTypes";
import PartnershipsProgram from "../../features/publishing/PartnershipsProgram";

const PublishingFeesPage = () => {
  return (
    <div className="bg-white pt-16">
      <PublishingFees />
      <div className="pb-10">
        <ArticleTypes />
      </div>
      <PartnershipsProgram />
    </div>
  );
};

export default PublishingFeesPage;