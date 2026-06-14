import { useState } from "react";
import { PRODUCTS, Product } from "../data/products.js";
import { Search, Tag, Check, ShoppingCart, Landmark, ArrowRight } from "lucide-react";

export default function GlobalPantry() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeBrandFilter, setActiveBrandFilter] = useState("All");
  
  // Shopping list selection state
  const [shoppingCart, setShoppingCart] = useState<string[]>([]);

  const filteredItems = PRODUCTS.filter(p => {
    // Only show grocery and homeware here, as butchery and market garden have specialized panels
    if (p.category !== "grocery" && p.category !== "homeware_toiletries") return false;
    
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeBrandFilter === "All") return matchesSearch;
    if (activeBrandFilter === "Grace Foods") return matchesSearch && p.brand === "Grace Foods";
    if (activeBrandFilter === "Elephant Atta") return matchesSearch && p.brand === "Elephant Atta";
    if (activeBrandFilter === "Homeware") return matchesSearch && p.category === "homeware_toiletries" && p.brand === "Bazaar Homeware";
    if (activeBrandFilter === "Toiletries") return matchesSearch && (p.brand === "Dettol" || p.brand === "Glow & Lovely");
    
    return matchesSearch;
  });

  const toggleCartItem = (id: string) => {
    setShoppingCart(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const getFullCartDetails = () => {
    return PRODUCTS.filter(p => shoppingCart.includes(p.id));
  };

  return (
    <div className="space-y-6" id="global-pantry-panel">
      
      {/* Search Header Banner */}
      <div className="bg-slate-800 text-white rounded-2xl p-6 shadow-md relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#475569_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-20 pointer-events-none"></div>
        <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center relative z-10">
          <div className="space-y-1.5">
            <span className="bg-slate-900/40 text-slate-200 text-[10px] font-mono font-bold tracking-widest px-2.5 py-0.5 rounded-full uppercase border border-slate-705">
              4,000+ Live Lines In Stock
            </span>
            <h2 className="text-xl font-sans font-extrabold text-white">
              International Groceries & Homeware
            </h2>
            <p className="text-xs text-slate-200 max-w-xl">
              Tastes of home including premium basmati rices, chapati flours, hot pickles, spices, heavy-duty woks, and luxury imported toiletries. Click checking checkboxes to draft your digital shopping list!
            </p>
          </div>

          {/* Real-time search input bar */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search flour, ackee, Karahi, Dettol..."
              className="w-full text-xs text-slate-950 font-medium pl-9 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-inner transition-all"
            />
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
          </div>
        </div>

        {/* Quick Brands Tab Selection */}
        <div className="flex gap-2 overflow-x-auto mt-6 border-t border-slate-800 pt-4 scrollbar-none">
          {["All", "Grace Foods", "Elephant Atta", "Homeware", "Toiletries"].map((brand) => (
            <button
              key={brand}
              onClick={() => setActiveBrandFilter(brand)}
              type="button"
              className={`text-xs px-3.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer shrink-0 ${
                activeBrandFilter === brand
                  ? "bg-slate-700 text-slate-50 border border-slate-600"
                  : "bg-slate-900/40 text-slate-400 hover:text-slate-200"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Products Grid */}
        <div className="lg:col-span-8">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-100">
              <span className="text-3xl">📦</span>
              <p className="font-sans font-bold text-slate-900 text-xs mt-3">No matching pantry items found</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1 leading-relaxed">
                Try searching for 'Elephant', 'Grace', or select another filter tab. You can also ask our AI Assistant in the sidebar chat!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredItems.map((product) => {
                const isSelectedInCart = shoppingCart.includes(product.id);
                return (
                  <div
                    key={product.id}
                    onClick={() => toggleCartItem(product.id)}
                    className={`rounded-xl p-4 bg-white border cursor-pointer select-none transition-all flex flex-col justify-between h-[170px] hover:shadow-xs group ${
                      isSelectedInCart
                        ? "border-slate-800 bg-slate-50/40 ring-2 ring-slate-800/10"
                        : "border-slate-100 hover:border-slate-250"
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="text-[10px] bg-slate-100 text-slate-800 font-mono font-extrabold uppercase px-2 py-0.5 rounded-md">
                          {product.brand}
                        </span>
                        <h4 className="font-sans font-bold text-gray-900 text-xs mt-1.5 leading-snug">
                          {product.name}
                        </h4>
                      </div>

                      {/* Tick check indicator */}
                      <div className={`w-5 h-5 rounded-lg flex items-center justify-center border transition-all ${
                        isSelectedInCart
                          ? "bg-slate-900 border-slate-900 text-white"
                          : "border-gray-200 text-transparent group-hover:border-slate-400"
                      }`}>
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    <p className="text-[10.5px] text-gray-500 line-clamp-2 leading-relaxed mt-2">
                      {product.description}
                    </p>

                    <div className="mt-2.5 pt-2.5 border-t border-slate-50 flex items-center justify-between text-xs font-semibold">
                      <div>
                        <span className="text-[10px] text-gray-400 block font-mono">Retail Price</span>
                        <span className="font-extrabold text-slate-950 text-xs">{product.price}</span>
                      </div>
                      <span className="text-[10px] bg-slate-50 text-slate-500 font-mono font-medium border border-slate-150 rounded-md px-1.5 py-0.5">
                        {product.weightOrSize}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Dynamic Interactive Shopping List Counter Panel */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-2xl border border-slate-150 p-5 shadow-xs h-[450px] flex flex-col justify-between overflow-hidden">
            <div className="overflow-y-auto space-y-4 max-h-[350px] scrollbar-thin">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100 shrink-0">
                <ShoppingCart className="w-4 h-4 text-slate-900" />
                <h3 className="font-sans font-extrabold text-slate-950 text-xs uppercase tracking-wider">Hulme Store Shopping List</h3>
              </div>

              {shoppingCart.length === 0 ? (
                <div className="text-center py-10 space-y-2">
                  <span className="text-4xl text-slate-300 block">📝</span>
                  <p className="text-xs text-slate-500 font-medium">Your shopping list is currently empty.</p>
                  <p className="text-[11px] text-slate-400 max-w-xs mx-auto font-normal leading-relaxed">
                    Click on the checkmark square of Elephant Atta flour bags, Rubicon mango canisters, or Grace canned ackees to draft a visiting check-off list!
                  </p>
                </div>
              ) : (
                <div className="space-y-2 animate-fadeIn">
                  <p className="text-[10.5px] text-slate-600 font-medium mb-3">
                    You have selected <strong className="text-slate-900">{shoppingCart.length} item(s)</strong> of our authentic products:
                  </p>
                  
                  {getFullCartDetails().map((item) => (
                    <div key={item.id} className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100 text-xs">
                      <div className="space-y-0.5 max-w-[70%]">
                        <span className="text-[9px] text-slate-400 font-mono font-bold block">{item.brand}</span>
                        <p className="font-bold text-slate-900 truncate">{item.name}</p>
                      </div>
                      <div className="text-right">
                        <span className="font-extrabold text-slate-950">{item.price}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCartItem(item.id);
                          }}
                          className="text-[10px] text-red-600 block hover:underline text-right font-medium mt-0.5 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Visit Details Box */}
            <div className="mt-4 pt-4 border-t border-slate-100 space-y-3 shrink-0">
              <div className="text-[11px] text-slate-500 leading-normal flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <Landmark className="w-4 h-4 text-slate-800 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-950 block">Pick Up in Manchester</p>
                  <p className="text-[10px] text-slate-400">88-94 Stretford Road, Hulme, Manchester, M15 6DD</p>
                </div>
              </div>

              {shoppingCart.length > 0 && (
                <div className="flex items-center justify-between text-xs bg-slate-900 text-slate-100 p-2.5 rounded-xl border border-slate-750">
                  <div className="text-left">
                    <span className="text-[10px] text-slate-400 block font-medium">Estimated list cost</span>
                    <span className="font-extrabold">
                      £{getFullCartDetails().reduce((acc, curr) => {
                        // Extract numeric floating point from price string
                        const matched = curr.price.replace(/[^\d.]/g, '');
                        const val = matched ? parseFloat(matched) : 0;
                        return acc + val;
                      }, 0).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 bg-slate-800 border-slate-700 hover:bg-slate-700/80 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer text-white">
                    <span>Directions</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
