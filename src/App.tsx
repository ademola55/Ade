import { useState } from "react";
import Header from "./components/Header.js";
import ChatAssistant from "./components/ChatAssistant.js";
import MarketGarden from "./components/MarketGarden.js";
import ButchersBlock from "./components/ButchersBlock.js";
import GlobalPantry from "./components/GlobalPantry.js";

import { Leaf, Award, Compass, Sparkles, MapPin, Car } from "lucide-react";

export default function App() {
  // Tabs for the Superstore Explorer
  const [activeTab, setActiveTab] = useState<"produce" | "butcher" | "pantry">("produce");

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-12 font-sans" id="app-viewport">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* Universal Store Header Widget */}
        <Header />

        {/* Master Double-Split Layout (Chat + Interactive Supermarket Panels) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start my-6">
          
          {/* LEFT SIDEBAR: Persistent AI Shopping Assistant Counter */}
          <div className="lg:col-span-4 lg:sticky lg:top-6 space-y-4">
            <div className="bg-emerald-800 text-white rounded-2xl p-5 border border-emerald-700/80 shadow-md flex items-start gap-3 relative overflow-hidden">
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-emerald-700/30 rounded-full blur-xl pointer-events-none"></div>
              <Sparkles className="w-5 h-5 text-lime-300 shrink-0 mt-0.5 relative z-10" id="ai-greetings-stars" />
              <div className="relative z-10">
                <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-emerald-200">Talk to Manchester Locals</h3>
                <p className="text-[11.5px] text-emerald-50 mt-1 leading-relaxed font-semibold">
                  Have query lists? Chat in real-time about halal marinades, customized butcher cuts, stock availability or Sunday parking!
                </p>
              </div>
            </div>

            <ChatAssistant />
          </div>

          {/* RIGHT PANELS: Interactive Superstore Explorer Bins */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Bento-style Tab Select Bar */}
            <div className="flex bg-white p-2.5 rounded-2xl border border-slate-200/60 shadow-xs justify-between gap-1 select-none flex-wrap">
              <button
                type="button"
                onClick={() => setActiveTab("produce")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "produce"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-950 hover:bg-slate-50"
                }`}
                id="tab-btn-produce"
              >
                <Leaf className="w-4 h-4" />
                <span>Market Produce</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("butcher")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "butcher"
                    ? "bg-red-700 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-950 hover:bg-slate-50"
                }`}
                id="tab-btn-butcher"
              >
                <Award className="w-4 h-4" />
                <span>Butcher Counter</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("pantry")}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "pantry"
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-950 hover:bg-slate-50"
                }`}
                id="tab-btn-pantry"
              >
                <Compass className="w-4 h-4" />
                <span>Global Pantry</span>
              </button>
            </div>

            {/* Display active tab panel content */}
            <div className="transition-all duration-300 animate-fadeIn" id="explorer-active-view">
              {activeTab === "produce" && <MarketGarden />}
              {activeTab === "butcher" && <ButchersBlock />}
              {activeTab === "pantry" && <GlobalPantry />}
            </div>

          </div>

        </div>

        {/* Polished Location, Map, and Travelling Visitor Information */}
        <footer className="mt-12 bg-white rounded-3xl border border-slate-200/80 p-6 md:p-8 shadow-xs text-xs space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* Driving Directions Details */}
            <div className="space-y-4">
              <h3 className="text-sm font-sans font-extrabold text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-600" />
                <span>Finding Us in Hulme, Manchester</span>
              </h3>
              <p className="text-slate-600 leading-relaxed font-normal">
                Global Bazaar Manchester is situated conveniently on <strong>88-94 Stretford Road, Hulme, M15 6DD</strong>. We are a short drive from the Manchester city center, Manchester Metropolitan University, and the University of Manchester. 
              </p>
              
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-base">🚗</span>
                  <span className="text-slate-700"><strong>Driving:</strong> Take Princess Road (A5103) north and turn onto Stretford Road.</span>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <span className="text-base">🚌</span>
                  <span className="text-slate-700"><strong>Bus Access:</strong> Stop closely on Stretford Road via Bus lines 85 or 86.</span>
                </div>
              </div>
            </div>

            {/* Parking and Facilities Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-sans font-extrabold text-slate-900 flex items-center gap-2">
                <Car className="w-5 h-5 text-emerald-600" />
                <span>Parking & Store Facilities</span>
              </h3>
              <p className="text-slate-600 leading-relaxed font-normal">
                Unlike city center groceries, we maintain a <strong>fully dedicated on-site customer parking lot</strong> that's completely <strong>FREE OF CHARGE</strong> for all our shoppers. Large trollies are available inside to easily transport 10kg bags of Elephant Atta flour or whole boxes of mangoes!
              </p>

              <div className="flex gap-4">
                <div className="bg-emerald-50 text-emerald-950 p-3 rounded-xl border border-emerald-100 flex-1">
                  <strong className="block text-xs text-emerald-800">☎️ Butcher Counter</strong>
                  <span className="font-mono text-[11px] text-emerald-900 font-semibold">0161 226 8484 (ext. Counter)</span>
                </div>
                <div className="bg-slate-50 text-slate-950 p-3 rounded-xl border border-slate-150 flex-1">
                  <strong className="block text-xs text-slate-800">🌐 Web Enquiries</strong>
                  <span className="font-mono text-[11px] text-slate-500 font-semibold font-medium">contact@globalbazaarmcr.co.uk</span>
                </div>
              </div>
            </div>

          </div>

          <div className="border-t border-slate-150/80 pt-5 text-center text-slate-500 text-[10.5px]">
            <p className="font-medium animate-fadeIn">Global Bazaar Manchester Superstore © 2026. Handcrafted with care for Manchester's vibrant diverse communities.</p>
          </div>
        </footer>

      </div>
    </div>
  );
}
