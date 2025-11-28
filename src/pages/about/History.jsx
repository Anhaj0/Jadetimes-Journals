import React from "react";
import AboutSidebar from "../../features/about/AboutSidebar";
import { HistoryIntro, Timeline } from "../../features/about/HistoryComponents";

export default function History() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
       <div className="flex flex-col lg:flex-row gap-12">
          <main className="flex-1">
            <HistoryIntro />
            <Timeline />
          </main>
          <AboutSidebar />
       </div>
    </div>
  );
}