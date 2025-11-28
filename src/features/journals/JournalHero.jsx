import React from "react";
import { ArrowRightIcon } from "../../components/ui/Icons";

export default function JournalHero({ title, image, citations = 0, onSubmit }) {
  return (
    <section className="relative w-full h-[320px] md:h-[420px] overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 h-full flex items-center">
        <h1 className="text-white text-4xl md:text-5xl font-semibold drop-shadow">{title}</h1>
      </div>
      <div className="absolute bottom-0 right-0 flex">
        <div className="hidden sm:flex items-center gap-1 px-8 py-6 text-white bg-gradient-to-r from-slate-700 to-slate-600/90">
          <div className="text-3xl font-semibold leading-none">{citations}</div>
          <div className="ml-3 leading-tight">
            <div className="uppercase text-xs tracking-wider opacity-90">Citations</div>
          </div>
        </div>
        <button
          onClick={onSubmit}
          className="px-8 py-6 bg-green-600 hover:bg-green-700 text-white font-semibold flex items-center gap-2"
        >
          Submit <ArrowRightIcon />
        </button>
      </div>
    </section>
  );
}