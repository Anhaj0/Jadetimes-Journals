import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import heroImage from "../assets/images/WebsiteWebP_XL-Lausanne HQ_7.webp";
import meetingImage from "../assets/images/WebsiteWebP_XL-Lausanne HQ_3.webp";

// Sidebar data
const sidebarLinks = [
  { label: "Jadetimes Journals Planet Prize", to: "#" },
  { label: "Press office", to: "#" },
  { label: "Career opportunities", to: "#" },
  { label: "Contact us", to: "/contact" },
];

function InfoCard({ title, children }) {
  return (
    <div className="border border-gray-200 rounded-xl shadow-sm overflow-hidden mb-12">
      <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200">
        <h2 className="text-2xl font-semibold">{title}</h2>
      </div>
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
}

export default function Contact() {
  const { pathname } = useLocation();

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
        
        {/* Main Content */}
        <div className="lg:col-span-2">
          <h1 className="text-4xl lg:text-5xl font-bold mb-8">Contact us</h1>
          
          {/* Make sure these images exist in src/assets/images/ or the app will crash again */}
          <img src={heroImage} alt="Office" className="w-full h-auto object-cover rounded-lg mb-12" />

          <InfoCard title="Our offices">
            <div className="p-6 text-gray-700">
               <p className="font-bold">Switzerland</p>
               <p>Jadetimes Journals Media SA, Lausanne</p>
               <br />
               <p className="font-bold">United Kingdom</p>
               <p>Jadetimes Journals Media Limited, London</p>
            </div>
          </InfoCard>

          <img src={meetingImage} alt="Meeting" className="w-full h-auto object-cover rounded-lg mb-12" />

          <InfoCard title="Our departments">
             <div className="p-6 text-gray-700">
                <p><strong>Accounting:</strong> accounting@jadetimes.org</p>
                <p className="mt-2"><strong>Support:</strong> support@jadetimes.org</p>
             </div>
          </InfoCard>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-1 lg:sticky lg:top-28 h-fit">
          <h2 className="text-lg font-semibold mb-4 pb-2 border-b border-gray-200">More from Jadetimes Journals</h2>
          <ul className="space-y-3">
            {sidebarLinks.map((link) => (
              <li key={link.label}>
                <NavLink 
                  to={link.to} 
                  className={({isActive}) => isActive ? "block font-semibold text-blue-600" : "block text-gray-600 hover:text-blue-600"}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </aside>

      </div>
    </div>
  );
}