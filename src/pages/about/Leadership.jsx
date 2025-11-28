import React from "react";
import AboutSidebar from "../../features/about/AboutSidebar";
import { LeadershipList, BoardOfDirectors } from "../../features/about/LeadershipComponents";

export default function Leadership() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
         <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Content */}
            <main className="flex-1">
               <LeadershipList />
               <div className="border-t border-gray-200 my-16" />
               <BoardOfDirectors />
            </main>
            
            {/* Sidebar */}
            <div className="lg:col-span-4 lg:col-start-9">
                <AboutSidebar />
            </div>
         </div>
      </div>
    </div>
  );
}