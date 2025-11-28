import React from "react";
import { Link } from "react-router-dom";
import collabPublishing from "../../assets/images/collab_publishing_partnerships.png";
import collabInstitutions from "../../assets/images/collab_institutional_partnerships.png";
import collabPolicy from "../../assets/images/collab_policy_labs.png";
import collabPress from "../../assets/images/collab_press_office.png";

const cards = [
  { title: "Publishing partnerships", img: collabPublishing, to: "/services/institutional-partnerships", desc: "Partner programs that scale high-quality open science." },
  { title: "Institutional partnerships", img: collabInstitutions, to: "/services/institutional-partnerships", desc: "Check if your institution has a payment plan." },
  { title: "Policy labs", img: collabPolicy, to: "#", desc: "Bridging robust research with informed policymaking." },
  { title: "Press office", img: collabPress, to: "#", desc: "Media resources, story pitches, and expert commentary." },
];

export default function Collaborators() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-screen">
      <h1 className="text-4xl font-semibold mb-3">Collaborators</h1>
      <p className="text-gray-700 mb-10">
        Work with JadeTimes to accelerate open science — from institutional agreements to policy and media.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link key={c.title} to={c.to} className="group rounded-xl overflow-hidden bg-white border border-gray-200 hover:shadow-lg transition">
            <div className="aspect-[16/10] bg-gray-50">
              <img src={c.img} alt={c.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg group-hover:text-blue-600">{c.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{c.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}