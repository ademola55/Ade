import { useState } from "react";
import { PRODUCTS, Product } from "../data/products.js";
import { Sparkles, Soup, CheckCircle, HelpCircle } from "lucide-react";

export default function MarketGarden() {
  const freshProduce = PRODUCTS.filter(p => p.category === "fruit_veg");
  
  // Recipe popup card state
  const [selectedTip, setSelectedTip] = useState<string | null>("okra");
  
  const getRecipeTip = (key: string) => {
    switch (key) {
      case "okra":
        return {
          title: "Traditional Hulme Okra Soup / Bhindi Masala",
          ingredients: "Fresh Okra (£3.99/kg), Amina chilli pastes, red onions, birds eye chillies.",
          tip: "To reduce sliminess when cooking okra soup, ensure the pods are completely dry after washing before slicing. Lightly stir-frying them with red onions and bird's eye chillies before adding spices locks in the firmness!"
        };
      case "plantain_sweet":
        return {
          title: "Sweet Caramelized Golden Dodo",
          ingredients: "Fresh Yellow Plantains (£1.99/kg), frying oil, pinch of salt.",
          tip: "Cut sweet yellow plantains diagonally into thick slides. Fry in medium-hot vegetable oil until deep golden brown on both sides. Serve hot as the perfect side dish for rice and peas or curried goat!"
        };
      case "plantain_green":
        return {
          title: "Crisp Green Plantain Chips",
          ingredients: "Green Cooking Plantain (£1.89/kg), paprika, sea salt, frying oil.",
          tip: "Since unripe plantains are firm, score the skin lengthwise to peel easily. Slice very thin on a mandoline, soak in salt water for 5 minutes, dry thoroughly, and deep fry at 180°C for exceptional crunch."
        };
      case "karela":
        return {
          title: "Savory Pan-Fried Karela (Bitter Melon)",
          ingredients: "Bitter Melon (£4.29/kg), turmeric, Ahmed pickles, cumin seeds.",
          tip: "To tone down bitter melon's intense sharpness, rub the sliced karela pieces with sea salt and let rest for 30 minutes, then rinse and squeeze dry. Sauté thoroughly with onions, cumin, and turmeric until browned."
        };
      case "taro":
        return {
          title: "Boiled Taro Root (Cocoa Yam) & Stew",
          ingredients: "Taro Root (£4.49/kg), scotch bonnet, canned Grace callaloo.",
          tip: "Always peel taro root skin deeply. Boil in salted water for 25-30 minutes until a fork slides in smoothly. Serve hot paired with savory callaloo stew or rich beef sauce."
        };
      default:
        return null;
    }
  };

  const activeTip = selectedTip ? getRecipeTip(selectedTip) : null;

  return (
    <div className="space-y-6" id="market-garden-panel">
      
      {/* Wooden Divider Introduction Header */}
      <div className="bg-emerald-800 text-white rounded-2xl p-6 shadow-md relative overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-1/3 bg-emerald-700/30 rounded-l-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <span className="bg-emerald-900/40 text-emerald-200 text-[10px] font-mono font-bold tracking-widest px-2.5 py-0.5 rounded-full uppercase border border-emerald-600/30">
              Farm-to-Basket Freshness
            </span>
            <h2 className="text-xl font-sans font-extrabold text-white">
              Vibrant Market Produce Baskets
            </h2>
            <p className="text-xs text-emerald-100 max-w-xl">
              Modelled after carefully balanced marketplace woven crates. We stock okra, coco yams, yellow plantains, birds eye spikes, and taro root directly from family farms twice a week.
            </p>
          </div>
          <div className="bg-emerald-900/50 border border-emerald-600/50 font-bold text-xs px-3.5 py-1.5 rounded-xl block">
            🍎 Fresh Arrivals Tuesdays & Fridays
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Beautiful Vegetable Crate Grid (Modeling the rustic compartmental boxes in Image 3) */}
        <div className="lg:col-span-8">
          <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-4">
            Select an item from the vegetable crates to view cooking secrets
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {freshProduce.map((product) => {
              // Map product key to tip key
              let tipKey = "okra";
              if (product.id === "f1") tipKey = "plantain_sweet";
              if (product.id === "f2") tipKey = "plantain_green";
              if (product.id === "f3") tipKey = "okra";
              if (product.id === "f4") tipKey = "taro";
              if (product.id === "f5") tipKey = "karela";
              if (product.id === "f6") tipKey = "okra"; // default

              const isCurrentTip = selectedTip === tipKey;

              return (
                <div
                  key={product.id}
                  onClick={() => setSelectedTip(tipKey)}
                  className={`relative group rounded-xl p-4 bg-amber-50/20 border border-amber-900/10 hover:border-amber-900/30 cursor-pointer transition-all flex flex-col justify-between h-[190px] shadow-xs select-none ${
                    isCurrentTip 
                      ? "bg-amber-100/30 border-amber-800/70 ring-1 ring-amber-800/20" 
                      : ""
                  }`}
                >
                  {/* Crate Visual Header */}
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] bg-amber-900/10 text-amber-950 font-bold px-2 py-0.5 rounded-md font-mono">
                      {product.brand}
                    </span>
                    <span className="text-base group-hover:scale-110 transition-transform">
                      {product.id === "f1" || product.id === "f2" ? "🍌" : product.id === "f3" ? "🥬" : product.id === "f4" ? "🥔" : product.id === "f5" ? "🥒" : "🌶️"}
                    </span>
                  </div>

                  {/* Main Product labels */}
                  <div className="mt-4">
                    <h4 className="font-sans font-extrabold text-sm text-amber-950 leading-tight">
                      {product.name}
                    </h4>
                    <p className="text-[10.5px] text-amber-900/70 line-clamp-2 mt-1.5 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Weight and price bottom sheet */}
                  <div className="mt-3 pt-2.5 border-t border-amber-900/5 flex justify-between items-center text-xs">
                    <div>
                      <span className="text-[9px] text-amber-800/60 block uppercase font-mono tracking-tight">Price</span>
                      <span className="font-bold text-amber-950">{product.price}</span>
                    </div>
                    <span className="text-[10px] text-amber-900/70 font-medium font-mono">{product.weightOrSize}</span>
                  </div>

                  {/* Tiny floating help bubble indicating recipe details inside */}
                  <span className="absolute right-2.5 bottom-2.5 bg-amber-100/80 p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                    <Soup className="w-3 h-3 text-amber-800" />
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live culinary and prep tips */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-2xl border border-emerald-100 p-5 shadow-xs h-full flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-emerald-50">
                <Soup className="w-4 h-4 text-emerald-800" />
                <h3 className="font-sans font-extrabold text-emerald-950 text-xs uppercase tracking-wider">Cooking Secrets & Tips</h3>
              </div>

              {activeTip ? (
                <div className="space-y-4 animate-fadeIn">
                  <div>
                    <span className="bg-emerald-50 text-emerald-800 text-[9px] uppercase font-mono font-bold px-2.5 py-1 rounded-full inline-block border border-emerald-150">
                      Featured Recipe Idea
                    </span>
                    <h4 className="font-extrabold text-gray-900 text-sm mt-1.5 leading-snug">
                      {activeTip.title}
                    </h4>
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 space-y-0.5 text-[11px]">
                    <span className="text-[9px] text-gray-400 font-mono block">SUGGESTED PAIRING INGREDIENTS</span>
                    <p className="font-medium text-slate-800">{activeTip.ingredients}</p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[9px] text-emerald-700 font-mono uppercase font-bold flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-emerald-600" /> Master Prep Hint:
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {activeTip.tip}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 space-y-2">
                  <HelpCircle className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="text-xs text-slate-500 font-medium">Click on any exotic vegetable crate on the left to see traditional cooking secrets, tips, and pairings!</p>
                </div>
              )}
            </div>

            {/* Parking & Hours encouragement footer */}
            <div className="mt-6 pt-4 border-t border-emerald-50 bg-emerald-50/40 p-3 rounded-xl border border-emerald-100/40 text-left">
              <p className="font-sans text-[11.5px] text-emerald-950 font-bold mb-1">
                🅿️ Drop by 88-94 Stretford Road
              </p>
              <p className="text-[10px] text-slate-500 leading-relaxed">
                Take advantage of our <strong>free customer parking</strong> and grab these fresh exotic ingredients and halal lamb chops while we are open!
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
