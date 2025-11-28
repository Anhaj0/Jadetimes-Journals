import React from "react";
import imgPartners from "../../assets/images/collab_institutional_partnerships.png";

const data = [
  { country: "Australia", institutions: [{ name: "Western Sydney University", logoUrl: imgPartners }] },
  { country: "Austria", institutions: [{ name: "Danube University Krems", logoUrl: imgPartners }, { name: "Graz University of Technology", logoUrl: imgPartners }] },
];

const Card = ({ name, logoUrl }) => (
  <div className="bg-white border border-gray-100 rounded-xl p-6 flex items-center shadow hover:shadow-md transition">
    <div className="w-24 h-24 flex items-center justify-center bg-gray-50 rounded-lg p-2 mr-6">
      <img src={logoUrl} alt={`${name} logo`} className="max-h-full max-w-full object-contain" />
    </div>
    <p className="text-md font-medium text-gray-700">{name}</p>
  </div>
);

export default function InstitutionalPartners() {
  return (
    <div className="font-sans bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid md:grid-cols-12 gap-10 lg:gap-16">
          <main className="md:col-span-8">
            <section className="mb-10">
              <h1 className="text-4xl font-semibold mb-6 text-gray-900">Our institutional partners</h1>
              <p className="text-md text-gray-700 leading-relaxed">
                We work with institutions, libraries, consortia, and funders to streamline open access financial support.
              </p>
            </section>
            <section className="mb-6">
              <div className="flex items-center border border-gray-300 rounded-xl p-4 w-full bg-white shadow-sm">
                <input type="text" placeholder="Search for institutions" className="flex-grow focus:outline-none text-gray-700 placeholder-gray-500 bg-transparent text-lg" />
              </div>
            </section>
            {data.map((group) => (
              <div key={group.country} className="mb-10">
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">{group.country}</h3>
                <div className="grid gap-6">
                  {group.institutions.map((i) => <Card key={i.name} name={i.name} logoUrl={i.logoUrl} />)}
                </div>
              </div>
            ))}
          </main>
          <aside className="hidden md:block md:col-span-4">
            <div className="md:sticky md:top-20">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b-2 border-black-300 pb-1 inline-block">Resources for consortia</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="hover:text-black cursor-pointer">Librarians</li>
                <li className="hover:text-black cursor-pointer">Funders</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}