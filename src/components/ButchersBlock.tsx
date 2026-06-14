import { useState } from "react";
import { Product, PRODUCTS } from "../data/products.js";
import { Scissors, ShoppingBag, Check, Utensils, Award, CornerDownRight, Plus, Minus } from "lucide-react";

export default function ButchersBlock() {
  const meatFishItems = PRODUCTS.filter(p => p.category === "meat_fish");
  
  // Custom Butchery interactive ticket state
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [prepStyle, setPrepStyle] = useState("Diced on the bone (Perfect for curries)");
  const [weight, setWeight] = useState(1); // in kg
  const [ticketCreated, setTicketCreated] = useState(false);
  const [ticketCode, setTicketCode] = useState("");

  const handleCreateTicket = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setTicketCode(`GB-BUTCHER-${randomNum}`);
    setTicketCreated(true);
  };

  const getPrepStyles = (product: Product) => {
    if (product.name.toLowerCase().includes("chicken")) {
      return [
        "Whole (Fully Cleaned)",
        "Quartered (4 bone-in portions)",
        "Skinless & Diced (Perfect for curries/stews)",
        "Halved (Ideal for roasting)"
      ];
    }
    if (product.name.toLowerCase().includes("fish") || product.name.toLowerCase().includes("snapper") || product.name.toLowerCase().includes("tilapia")) {
      return [
        "Gilled, Scaled & Gutted (Whole)",
        "Sliced into thick Steaks",
        "Cleanly Filleted (Skin On)",
        "Cleanly Filleted (Skin Off)"
      ];
    }
    return [
      "Diced on the bone (Perfect for slow-cooked traditional curry)",
      "Boneless Cubed / Diced (Lean stews)",
      "Cut into thick, prime steaks",
      "Left Whole / Joint (For family roasting)",
      "Finely minced by hand"
    ];
  };

  const calculateEstimate = () => {
    let priceNumeric = 11.99;
    if (selectedProduct.id === "m1") priceNumeric = 11.99; // lamb
    if (selectedProduct.id === "m2") priceNumeric = 12.49; // goat
    if (selectedProduct.id === "m3") priceNumeric = 9.99;  // beef
    if (selectedProduct.id === "m4") priceNumeric = 4.49;  // whole chicken
    if (selectedProduct.id === "m5") priceNumeric = 13.99; // snapper
    if (selectedProduct.id === "m6") priceNumeric = 5.99;  // tilapia
    if (selectedProduct.id === "m7") priceNumeric = 15.49; // kingfish
    if (selectedProduct.id === "m8") priceNumeric = 6.99;  // offal
    return (priceNumeric * weight).toFixed(2);
  };

  return (
    <div className="space-y-8" id="butchers-block-panel">
      
      {/* Introduction Banner & Theme Model */}
      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col md:flex-row gap-5 items-center justify-between shadow-xs">
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <span className="bg-red-700 text-white text-[10px] font-mono font-bold tracking-widest px-2.5 py-0.5 rounded-full uppercase shadow-xs">
              Hulme Fresh Counter
            </span>
            <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-250/60">
              <Award className="w-3 h-3" /> HMC Halal Certified
            </span>
          </div>
          <h2 className="text-xl font-sans font-extrabold text-slate-900">
            Artisanal Butcher & Poultry Station
          </h2>
          <p className="text-xs text-slate-600 max-w-xl leading-relaxed font-normal">
            All livestock is raised locally, grain-fed, and fully certified halal. Our counters feature premium tripe, oxtail, cuts of lamb, goat, beef, and grain-fed chicken. Our fishmongers scale, prepare, and fillet raw catches instantly on demand.
          </p>
        </div>
        
        {/* Artistic Meat display badge */}
        <div className="bg-white border border-slate-200/80 p-3.5 rounded-xl flex items-center gap-3 shadow-xs">
          <div className="text-right">
            <span className="text-[10px] uppercase font-mono text-emerald-800 font-bold block">In-Store Service</span>
            <span className="text-xs text-slate-900 font-bold">Custom Cuts to Order</span>
          </div>
          <span className="text-2xl">🥩</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Visual compartmental displays (Mimicking the clean, stacked tray-style shown in Image 2) */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
            Fresh meat, poultry, and fish trays on display
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {meatFishItems.map((product) => {
              const isSelected = selectedProduct.id === product.id;
              return (
                <div
                  key={product.id}
                  onClick={() => {
                    setSelectedProduct(product);
                    setPrepStyle(getPrepStyles(product)[0]);
                    setTicketCreated(false);
                  }}
                  className={`group rounded-xl p-4 bg-white border cursor-pointer select-none transition-all flex flex-col justify-between h-[180px] shadow-xs relative ${
                    isSelected 
                      ? "border-red-500 ring-2 ring-red-500/10 bg-red-50/10" 
                      : "border-slate-100 hover:border-slate-300"
                  }`}
                >
                  {/* Container tray header / label layout */}
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-[10px] text-red-700/80 font-mono font-extrabold uppercase bg-red-50 group-hover:bg-red-100 px-2 py-0.5 rounded-md">
                        {product.brand}
                      </span>
                      <h4 className="font-bold text-gray-900 text-xs mt-1.5 leading-snug">
                        {product.name}
                      </h4>
                    </div>
                    
                    {/* Tick box visual modeling raw tray styling */}
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border ${
                      isSelected 
                        ? "bg-red-600 border-red-600 text-white" 
                        : "border-gray-200 text-transparent"
                    }`}>
                      <Check className="w-3 h-3" />
                    </div>
                  </div>

                  <p className="text-[11px] text-gray-500 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mt-2 pt-2.5 border-t border-slate-50 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-gray-400 text-[10px] block">Fresh counter price</span>
                      <span className="font-extrabold text-red-950 text-xs">{product.price}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-emerald-700 font-semibold bg-emerald-50 text-[10px] px-2 py-0.5 rounded-full inline-block border border-emerald-150">
                        {product.availability}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Custom Butchering Ticket Simulator Panel */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-red-100 p-5 shadow-xs flex flex-col justify-between h-[450px]">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Scissors className="w-4 h-4 text-red-600" />
              <h3 className="font-sans font-extrabold text-gray-900 text-sm">Butchery Counter Prep</h3>
            </div>
            
            <p className="text-[11px] text-gray-500 leading-relaxed mb-4">
              Select any meat or seafood tray on the left, customize your trimming, portion sizes, and get an estimate.
            </p>

            {/* Selected item details */}
            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 mb-4 text-xs space-y-1">
              <span className="text-[9px] uppercase tracking-wider text-slate-400 block font-mono">SELECTED ITEM</span>
              <p className="font-extrabold text-slate-900">{selectedProduct.name}</p>
              <p className="text-slate-500 font-semibold text-[11px]">{selectedProduct.price}</p>
            </div>

            {/* Custom cut selection */}
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-extrabold text-slate-500 block">Preparation Style</label>
                <select
                  value={prepStyle}
                  onChange={(e) => {
                    setPrepStyle(e.target.value);
                    setTicketCreated(false);
                  }}
                  className="w-full text-xs font-medium text-slate-900 border border-slate-200 rounded-lg p-2 bg-slate-50 outline-none focus:border-red-500 focus:bg-white"
                >
                  {getPrepStyles(selectedProduct).map((style, i) => (
                    <option key={i} value={style}>{style}</option>
                  ))}
                </select>
              </div>

              {/* Weight selection */}
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase font-extrabold text-slate-500 block">Weight Required (kg)</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      if (weight > 1) {
                        setWeight(weight - 1);
                        setTicketCreated(false);
                      }
                    }}
                    type="button"
                    className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200/80 flex items-center justify-center font-bold text-gray-800 text-sm border border-gray-200/50 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-extrabold text-slate-900 text-sm w-8 text-center">{weight} kg</span>
                  <button
                    onClick={() => {
                      setWeight(weight + 1);
                      setTicketCreated(false);
                    }}
                    type="button"
                    className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200/80 flex items-center justify-center font-bold text-gray-800 text-sm border border-gray-200/50 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100">
            {/* Display receipt estimated price */}
            {!ticketCreated ? (
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Estimated Total:</span>
                  <span className="font-extrabold text-red-950 text-base">£{calculateEstimate()}</span>
                </div>
                
                <button
                  type="button"
                  onClick={handleCreateTicket}
                  className="w-full bg-red-700 hover:bg-red-800 text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Generate Counter Ticket</span>
                </button>
              </div>
            ) : (
              <div className="bg-emerald-50 border border-emerald-150 p-3 rounded-xl space-y-1.5 text-center animate-fadeIn">
                <span className="text-emerald-700 bg-emerald-100/50 border border-emerald-200 text-[9px] uppercase font-mono font-extrabold px-2.5 py-0.5 rounded-full inline-block">
                  Butchery Ticket Confirmed
                </span>
                <p className="font-bold text-emerald-900 text-xs">Present this Ticket Code in-store:</p>
                <p className="font-mono font-extrabold text-emerald-950 text-sm select-all tracking-wider">{ticketCode}</p>
                <p className="text-[9.5px] text-emerald-800 bg-white/60 p-1.5 rounded-lg inline-block text-left mt-1.5">
                  ✓ Cut: <strong className="text-emerald-950">{prepStyle}</strong> • Weight: <strong className="text-emerald-950">{weight} kg</strong>
                </p>
                <p className="text-[10px] text-slate-500 italic mt-1 font-medium">No booking payment needed. Our butchers will prepare this fresh when you park!</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
