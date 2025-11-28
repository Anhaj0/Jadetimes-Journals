import React from "react";
import AboutSidebar from "../../features/about/AboutSidebar";
import { TitleIntro, VideoHero, Innovations, Values } from "../../features/about/MissionComponents";

export default function Mission() {
  return (
    <div className="bg-[#f6f6f6] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <TitleIntro />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-6">
          {/* Main Content */}
          <div className="lg:col-span-8 lg:col-start-1">
            <VideoHero />
            <section id="mission" className="mt-16">
              <h2 className="text-[36px] md:text-[44px] leading-tight font-semibold tracking-tight">
                Our mission
              </h2>
              <div className="mt-6 space-y-6 text-lg md:text-xl text-gray-900 leading-8 md:leading-9">
                <p>Our mission is to make science open – so that scientists can collaborate better and innovate faster.</p>
                <p>Research is the foundation of modern society. We want to make science even more powerful by ensuring it is openly available.</p>
              </div>
            </section>
            <Innovations />
            <Values />
          </div>

          {/* Sidebar (Right side on desktop) */}
          <div className="lg:col-span-4 lg:col-start-9">
             <AboutSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}