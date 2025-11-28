import React from "react";
import Hero from "../features/home/Hero"; // Reusing the main Hero
import FeaturedNews from "../features/news/FeaturedNews";
import LatestHealth from "../features/news/LatestHealth";
import NewsletterSignup from "../features/marketing/NewsletterSignup";
import {
  NeuroscienceSection,
  EnvironmentSection,
  PsychologySection,
  SpaceAstronomySection
} from "../features/news/TopicSections";

export default function ScienceNews() {
  return (
    <div className="bg-white">
      <Hero 
        heroHeight="50vh" 
        minHeroHeight="400px"
        statsBottom="-100px" // Hide stats for news page if desired
      />
      <div className="py-10"></div>
      <FeaturedNews />
      <LatestHealth />
      <NeuroscienceSection />
      <EnvironmentSection />
      <PsychologySection />
      <SpaceAstronomySection />
      <NewsletterSignup />
    </div>
  );
}