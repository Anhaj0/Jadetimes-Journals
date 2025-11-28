import React from "react";
import AboutSidebar from "../../features/about/AboutSidebar";
import { AwardsTitle, AwardsVideoHero, AwardBlock } from "../../features/about/AwardsComponents";

// Images
import imgLinkedIn from "../../assets/images/awards-linkedin.jpg";
import imgStevie from "../../assets/images/awards-stevie.jpg";
import imgHebdo from "../../assets/images/awards-hebdo.jpg";
import imgAlpsp from "../../assets/images/awards-alpsp.jpg";

export default function Awards() {
  return (
    <div className="bg-[#f6f6f6] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        <AwardsTitle />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-6">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <AwardsVideoHero />

            {/* Text-only block under video */}
            <section className="mt-16">
              <h3 className="text-[30px] md:text-[36px] font-semibold">Special Prize Winner</h3>
              <p className="mt-4 text-lg md:text-xl text-gray-900 leading-8 md:leading-9">
                Recognizing companies for contributions to the image and international reputation
                of the canton of Vaud.
              </p>
              <a href="#" className="inline-block mt-4 text-blue-700 font-semibold hover:underline">
                Read more
              </a>
            </section>

            <AwardBlock title="2021: LinkedIn Talent Awards" img={imgLinkedIn}>
              <h3 className="text-[30px] md:text-[36px] font-semibold">Gold Winner</h3>
              <p>Recognizing successful companies run by women.</p>
            </AwardBlock>

            <AwardBlock title="2016: Stevie Entrepreneur of the Year" img={imgStevie}>
              <h3 className="text-[30px] md:text-[36px] font-semibold">Finalist</h3>
              <p>
                Celebrating entrepreneurs, their achievements and their commitment to their
                businesses and the world around them.
              </p>
            </AwardBlock>

            <AwardBlock title="2016: L’HEBDO Forum 100" img={imgHebdo}>
              <p>Top 100 personalities that “make” French speaking Switzerland. Recognizing top innovators.</p>
            </AwardBlock>

            <AwardBlock title="2014: ALPSP Gold Award for Innovation in Publishing" img={imgAlpsp}>
              <h3 className="text-[30px] md:text-[36px] font-semibold">Gold Winner</h3>
              <p>Acknowledging boldness, innovation and development in the publishing industry.</p>
            </AwardBlock>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 lg:col-start-9">
            <AboutSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}