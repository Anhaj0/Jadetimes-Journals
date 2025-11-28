import React from 'react';
import ResearchTopicsList from '../../features/research/ResearchTopicsList';
import { ResearchBenefits, HowResearchTopicsWork, BeATopicEditor } from '../../features/research/ResearchComponents';

const ResearchLanding = () => {
  return (
    <div>
      <ResearchTopicsList />
      <ResearchBenefits />
      <HowResearchTopicsWork />
      <BeATopicEditor />
    </div>
  );
};

export default ResearchLanding;