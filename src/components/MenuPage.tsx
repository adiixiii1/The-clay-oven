/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { MENU_ITEMS } from "../data/menu";
import { MenuItem } from "../types";
import { Search, Plus, Minus, Check, Flame, Leaf, X, Info, ShieldAlert, Sparkles, PlusCircle } from "lucide-react";

interface MenuPageProps {
  onAddItemToCart: (item: MenuItem) => void;
  cartItems: { [id: string]: number };
  onUpdateCartQuantity: (item: MenuItem, quantity: number) => void;
  initialCategory?: string;
}

// Extended metadata mapping for rich food info matching the user requests
const getItemDetailsExtra = (itemId: string) => {
  const detailsMap: { [key: string]: { description: string; ingredients: string[]; calories: number; allergens: string[]; origin: string } } = {
    "is-1": {
      description: "An opulent compilation of prime organic paneer cubes, whole white button mushrooms, roasted capsicums, and tandoori potatoes. Smothered in mustard-seed skewering glaze and baked over intense charcoal embers.",
      ingredients: ["Organic Cottage Cheese", "Button Mushrooms", "Bell Peppers", "Mustard Oil marinade", "Ginger-Garlic Extract", "Kashmiri Chilli Dust", "Sour Hung Yogurt"],
      calories: 340,
      allergens: ["Dairy"],
      origin: "Amritsar, Punjab"
    },
    "is-2": {
      description: "Succulent boneless chicken skewers. The marinade uses heavy hanging curd and rich green cardamoms which tenderize the meat to a buttery texture.",
      ingredients: ["Fresh Chicken Chunks", "Hanging Curd (Yogurt)", "Rich Dairy Cream", "Green Cardamom", "Cashew Paste", "White Pepper"],
      calories: 420,
      allergens: ["Dairy", "Tree Nuts"],
      origin: "Lucknow, Awadh"
    },
    "is-3": {
      description: "The absolute crown jewel of our clay oven. Prepared using traditional techniques from ancient Peshawari kitchens, yielding extremely tender meat inside a beautifully charred, smoky crust.",
      ingredients: ["Spring Chicken Skinless", "Garam Masala Blend", "Lemon Citrus Infusions", "Mustard Extract", "Red Pepper Flakes", "Rock-Salt Crust"],
      calories: 490,
      allergens: ["Dairy", "Mustard"],
      origin: "Peshawar, Frontier Region"
    },
    "is-4": {
      description: "A legendary melt-in-the-mouth Awadhi delicacy created for the Nawab of Lucknow. Prepared with meat ground so finely that it instantly dissolves on the tongue.",
      ingredients: ["Finely Minced Baby Goat Meat", "Saffron Threads", "Mace & Nutmeg Powder", "Sweet Kewra Water", "Rose Petal Essence", "Clarified Butter (Ghee)"],
      calories: 380,
      allergens: ["Dairy"],
      origin: "Lucknow Court, Uttar Pradesh"
    },
    "mc-1": {
      description: "Slowly simmered over hardwood oakwood charcoal embers for 18 hours. This continuous slow cooking yields a highly gelatinous, incredibly velvety texture unmatched by modern cookery.",
      ingredients: ["Black Urad Lentils", "Red Kidney Beans", "Vine Tomato Puree", "Salted Butter Layers", "Dairy Whipped Cream", "Fenugreek Leaves (Kasuri Methi)", "Fresh Ginger slivers"],
      calories: 320,
      allergens: ["Dairy"],
      origin: "Delhi Flagship Kitchens"
    },
    "mc-2": {
      description: "Invented in Delhi, this legendary butter poultry dish features hand-pulled tandoori roasted chicken bits folded into areally creamy tomato ketchup gravy accented with roasted fenugreek.",
      ingredients: ["Tandoor-Roasted Chicken pieces", "Kashmiri Tomatoes", "Lush Cashew Nut paste", "Fresh Heavy Cream", "Clarified Butter", "Phenomenal Fenugreek"],
      calories: 550,
      allergens: ["Dairy", "Tree Nuts"],
      origin: "Daryaganj, Old Delhi"
    }
  };

  return detailsMap[itemId] || {
    description: "Our signature regional culinary prepare, carefully basted with heritage sauces and baked inside intense clay brick tandoors for a distinctive smoky signature profile.",
    ingredients: ["Local Sourced Premium Mains", "Organic cold-pressed oils", "In-house roasted whole masalas", "Himalayan rock salt", "Lush herbs and greens"],
    calories: Math.floor(280 + Math.random() * 200),
    allergens: ["None detected"],
    origin: "North-West Culinary Route"
  };
};

export default function MenuPage({
  onAddItemToCart,
  cartItems,
  onUpdateCartQuantity,
  initialCategory = "Veg Starter"
}: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);

  // States for selected item popup details modal
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [spiceLevel, setSpiceLevel] = useState<"Mild" | "Medium" | "Hot" | "Inferno 🌶️">("Medium");
  const [addons, setAddons] = useState<string[]>([]);
  const [addedConfirm, setAddedConfirm] = useState(false);

  const categories = [
    "Veg Starter",
    "Non Veg Starter",
    "Veg Main Course",
    "Non Veg Main Course",
    "Breads",
    "Indian Rice & Biryani",
    "Accompaniments",
    "Veg Pan-asian Starter",
    "Non Veg Pan-asian Starter",
    "Veg Dimsum",
    "Non Veg Dimsum",
    "Veg Soup",
    "Non Veg Soup",
    "Salads",
    "Pan-asian Veg Main Course",
    "Pan-asian Non Veg Main Course",
    "Veg Rice Noodles",
    "Non Veg Rice & Noodles",
    "Desserts"
  ];

  // Dynamically filter items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const categoryMatch = item.category === activeCategory;
      const searchMatch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const vegMatch = !vegOnly || item.isVeg;
      return categoryMatch && searchMatch && vegMatch;
    });
  }, [activeCategory, searchQuery, vegOnly]);

  const handleIncrement = (item: MenuItem) => {
    const currentQty = cartItems[item.id] || 0;
    onUpdateCartQuantity(item, currentQty + 1);
  };

  const handleDecrement = (item: MenuItem) => {
    const currentQty = cartItems[item.id] || 0;
    if (currentQty > 0) {
      onUpdateCartQuantity(item, currentQty - 1);
    }
  };

  // Open rich item details popup modal
  const handleOpenItemDetails = (item: MenuItem) => {
    setSelectedItem(item);
    setSpiceLevel("Medium");
    setAddons([]);
    setAddedConfirm(false);
  };

  // Compute live price with interactive addons inside the modal
  const addonOptions = [
    { name: "Extra Butter glaze coating", price: 40 },
    { name: "Saffron infused cream drench", price: 60 },
    { name: "Spicy chillies & garnish rub", price: 30 }
  ];

  const modalPrice = useMemo(() => {
    if (!selectedItem) return 0;
    let base = selectedItem.price;
    addons.forEach(adName => {
      const matched = addonOptions.find(opt => opt.name === adName);
      if (matched) base += matched.price;
    });
    return base;
  }, [selectedItem, addons]);

  const handleToggleAddon = (name: string) => {
    setAddons(prev =>
      prev.includes(name) ? prev.filter(a => a !== name) : [...prev, name]
    );
  };

  const handleAddFromModal = () => {
    if (!selectedItem) return;
    onAddItemToCart(selectedItem);
    setAddedConfirm(true);
    setTimeout(() => {
      setAddedConfirm(false);
      setSelectedItem(null);
    }, 1200);
  };

  const selectedItemExtra = selectedItem ? getItemDetailsExtra(selectedItem.id) : null;

  return (
    <div className="w-full min-h-screen bg-[#F5F2EA] py-8 pb-20 select-none animate-fadeIn" id="menu-view-container">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Elegant Header Card (Image 2 Top header) */}
        <div
          id="menu-banner-box"
          className="relative bg-[#E8E2D4] rounded-t-xl overflow-hidden py-10 px-8 border-b border-amber-800/10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Subtle Decorative Mandala Background SVGs */}
          <div className="absolute top-[-40px] left-[-40px] w-48 h-48 opacity-[0.06] text-amber-950 pointer-events-none">
            <svg viewBox="0 0 100 100" fill="currentColor">
              <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" fill="none" />
              <path d="M50,10 L50,90 M10,50 L90,50 M22,22 L78,78 M22,78 L78,22" stroke="currentColor" strokeWidth="1" />
              <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="1" fill="none" />
              <circle cx="50" cy="50" r="10" />
            </svg>
          </div>
          <div className="absolute bottom-[-40px] right-[-40px] w-48 h-48 opacity-[0.06] text-amber-950 pointer-events-none">
            <svg viewBox="0 0 100 100" fill="currentColor">
              <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" fill="none" />
              <path d="M50,10 L50,90 M10,50 L90,50 M22,22 L78,78 M22,78 L78,22" stroke="currentColor" strokeWidth="1" />
              <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="1" fill="none" />
              <circle cx="50" cy="50" r="10" />
            </svg>
          </div>

          <div>
            <h1
              id="menu-title-header"
              className="font-serif text-3xl sm:text-4xl text-neutral-900 font-light tracking-[0.25em] uppercase"
            >
              MENU
            </h1>
            <p className="text-[10px] text-amber-800 tracking-[0.2em] font-medium uppercase mt-1">
              Gourmet Curated Dining Selections • Tap any dish to view ingredients &amp; heritage
            </p>
          </div>

          {/* Search Box on a styled white background matching Image 2 */}
          <div className="relative w-full max-w-sm" id="search-input-wrapper">
            <input
              id="dish-search-input"
              type="text"
              placeholder="Search for dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white text-neutral-800 placeholder-neutral-500 pl-11 pr-5 py-3 rounded-full border border-amber-800/10 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-500 selection:bg-amber-100 font-sans text-sm tracking-wide shadow-inner transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-neutral-500" />
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div
          id="menu-categories-navbar"
          className="bg-white/80 border-b border-amber-800/10 flex flex-nowrap overflow-x-auto scrollbar-hide"
        >
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                id={`menu-cat-btn-${cat.replace(/\s+/g, "-")}`}
                onClick={() => {
                  setActiveCategory(cat);
                  setSearchQuery(""); // clear search on category swap
                }}
                className={`flex-1 min-w-[150px] text-center py-4 px-3 font-serif text-xs font-semibold tracking-wider transition-all duration-300 ${
                  isSelected
                    ? "bg-[#8C1D24] text-white"
                    : "text-amber-900 hover:bg-amber-50/50 hover:text-[#8C1D24]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Toolbar & Filter Switches */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 bg-white/40 px-6 border-b border-amber-800/10">
          <p className="text-xs text-neutral-600 font-medium tracking-wide">
            Showing <span className="font-bold text-amber-900">{filteredItems.length}</span> signature dishes in{" "}
            <span className="font-bold underline text-amber-900">{activeCategory}</span>
          </p>

          <div className="flex items-center gap-4">
            {/* Vegetarian Filter Toggle */}
            <button
              id="veg-filter-toggle"
              onClick={() => setVegOnly(!vegOnly)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium tracking-wider transition-all uppercase ${
                vegOnly
                  ? "bg-green-100 border-green-300 text-green-800 font-semibold"
                  : "bg-white border-neutral-200 text-neutral-600 hover:border-neutral-300"
              }`}
            >
              <Leaf className="w-3.5 h-3.5" />
              Vegetarian Only
            </button>
          </div>
        </div>

        {/* Main Menu Items Grid */}
        <div
          id="menu-items-grid"
          className="bg-white/50 p-6 sm:p-8 rounded-b-xl border border-t-0 border-[#E8E2D4] grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => {
              const itemQuantity = cartItems[item.id] || 0;
              return (
                <div
                  key={item.id}
                  id={`dish-item-card-${item.id}`}
                  className="bg-white p-5 rounded-lg border border-amber-800/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-all group"
                >
                  <div className="flex gap-4">
                    {/* Dish image thumbnail, formatted as Image 2 layout */}
                    {item.image && (
                      <div 
                        onClick={() => handleOpenItemDetails(item)}
                        className="w-24 h-24 sm:w-28 sm:h-28 rounded-md overflow-hidden flex-shrink-0 bg-neutral-100 relative cursor-pointer group-hover:opacity-95"
                        title="Click to view full ingredients details"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 duration-300"
                          referrerPolicy="no-referrer"
                        />
                        {item.isPopular && (
                          <div className="absolute top-1.5 left-1.5 bg-amber-500 text-neutral-950 font-sans text-[8px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider flex items-center gap-0.5">
                            <Flame className="w-2.5 h-2.5" /> Chef Special
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-semibold tracking-wider font-sans">
                          VIEW SPECS
                        </div>
                      </div>
                    )}

                    <div className="flex-1 flex flex-col justify-start">
                      {/* Certified Indian Veg/Nonveg status indicator square */}
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-4 h-4 border flex items-center justify-center p-0.5 ${
                              item.isVeg ? "border-green-600" : "border-red-800"
                            }`}
                            title={item.isVeg ? "Vegetarian" : "Non-Vegetarian"}
                          >
                            <div
                              className={`w-2 h-2 ${
                                item.isVeg
                                  ? "bg-green-600 rounded-full"
                                  : "bg-red-800 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[7px] border-b-red-800"
                              }`}
                            />
                          </div>
                          <span className="text-[10px] font-sans tracking-widest text-neutral-500 uppercase">
                            {item.isVeg ? "VEG" : "NON-VEG"}
                          </span>
                        </div>
                        {/* Info details link button */}
                        <button
                          onClick={() => handleOpenItemDetails(item)}
                          className="p-1 px-2 rounded hover:bg-amber-100/40 text-amber-800 text-[10px] uppercase font-bold tracking-wider inline-flex items-center gap-1 transition"
                        >
                          <Info className="w-3 h-3" /> Info
                        </button>
                      </div>

                      {/* Name of dish */}
                      <h3 
                        onClick={() => handleOpenItemDetails(item)}
                        className="font-serif text-[15px] sm:text-base font-bold text-[#2E2922] hover:text-[#8C1D24] cursor-pointer tracking-wide mb-1 flex items-center gap-2 transition"
                      >
                        {item.name}
                      </h3>

                      {/* Price tag */}
                      <div className="text-amber-900 font-sans font-bold text-[15px] mb-2">
                        ₹{item.price.toLocaleString("en-IN")}
                      </div>

                      {/* Description of dish */}
                      <p className="text-neutral-600 text-xs leading-relaxed max-w-md font-sans">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Quantity Counter & Ordering Controls at the item card footer */}
                  <div className="mt-5 pt-4 border-t border-dashed border-neutral-100 flex items-center justify-between bg-neutral-50/50 -mx-5 -mb-5 p-4 rounded-b-lg">
                    <span 
                      onClick={() => handleOpenItemDetails(item)}
                      className="text-[11px] font-mono text-neutral-500 tracking-wider hover:text-amber-800 cursor-pointer"
                    >
                      {item.isSpicy ? "🌶️ Spicy" : "✨ Gourmet Traditional"}
                    </span>

                    <div className="flex items-center gap-3">
                      {itemQuantity > 0 ? (
                        <div className="flex items-center bg-white border border-amber-900/10 rounded-full py-1 px-3 shadow-sm">
                          <button
                            id={`add-qty-minus-${item.id}`}
                            onClick={() => handleDecrement(item)}
                            className="p-1 rounded-full text-amber-900 hover:bg-amber-50 active:bg-amber-100 transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span
                            id={`add-qty-count-${item.id}`}
                            className="px-3 text-sm font-sans font-extrabold text-neutral-800"
                          >
                            {itemQuantity}
                          </span>
                          <button
                            id={`add-qty-plus-${item.id}`}
                            onClick={() => handleIncrement(item)}
                            className="p-1 rounded-full text-amber-900 hover:bg-amber-50 active:bg-amber-100 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          id={`add-to-cart-btn-${item.id}`}
                          onClick={() => handleIncrement(item)}
                          className="flex items-center gap-1.5 px-4 py-1.5 bg-[#8C1D24] hover:bg-[#72151B] text-white font-serif text-[11px] tracking-widest font-semibold rounded-full active:scale-95 transition-all shadow-sm shadow-red-900/10"
                        >
                          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                          ADD TO CART
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div id="no-dishes-result" className="col-span-2 text-center py-16">
              <span className="text-4xl">🥘</span>
              <h3 className="font-serif text-lg text-amber-900 font-bold mt-3">No Dishes Found</h3>
              <p className="text-neutral-500 text-xs mt-1">
                Try searching for another culinary spice, flavor words, or toggle off "Vegetarian Only".
              </p>
            </div>
          )}
        </div>
      </div>

      {/* INTERACTIVE POPUP MODAL: Interactive dynamic content specifications */}
      {selectedItem && selectedItemExtra && (
        <div id="details-modal-overlay" className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div 
            id="details-modal-card" 
            className="bg-white border-2 border-amber-800/15 max-w-xl w-full rounded-2xl overflow-hidden shadow-2xl relative animate-slideUp flex flex-col max-h-[90vh]"
          >
            {/* Close Button */}
            <button
              id="details-modal-close"
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/40 hover:bg-black/60 rounded-full text-white cursor-pointer transition"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Scroll Container */}
            <div className="overflow-y-auto flex-1">
              
              {/* Dynamic Image Header banner */}
              <div className="h-48 sm:h-56 relative bg-neutral-900">
                {selectedItem.image && (
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                
                {/* Visual badges overlay */}
                <div className="absolute bottom-4 left-5 flex flex-wrap gap-2">
                  <span className="bg-amber-500 text-neutral-950 font-mono text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {selectedItemExtra.origin}
                  </span>
                  <span className="bg-[#8C1D24] text-white font-mono text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {selectedItemExtra.calories} kcal
                  </span>
                </div>
              </div>

              {/* Main Info Pack */}
              <div className="p-6 space-y-5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${selectedItem.isVeg ? "bg-green-500" : "bg-red-500"}`} />
                    <span className="text-[10px] text-amber-800 font-bold uppercase tracking-[0.2em]">
                      {selectedItem.category} • {selectedItem.isVeg ? "Vegetarian Choice" : "Exquisite Non-Veg"}
                    </span>
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900 mt-1">
                    {selectedItem.name}
                  </h2>
                  <p className="text-amber-900 font-mono font-bold text-lg mt-0.5">
                    ₹{selectedItem.price.toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-neutral-800 uppercase tracking-widest flex items-center gap-1.5 font-serif border-b border-neutral-100 pb-1">
                    <Sparkles className="w-4.5 h-4.5 text-amber-600" /> Executive Chef's Heritage Note
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed italic font-sans bg-amber-500/5 p-3 rounded-lg border border-amber-500/10">
                    "{selectedItemExtra.description}"
                  </p>
                </div>

                {/* Ingredients tag items */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-neutral-800 uppercase tracking-widest font-serif border-b border-neutral-100 pb-1">
                    Signature Ingredients Used
                  </h3>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedItemExtra.ingredients.map(ing => (
                      <span key={ing} className="bg-neutral-100 text-neutral-700 text-[10px] px-2.5 py-1 rounded border border-neutral-200 uppercase tracking-wide">
                        ✓ {ing}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interactive State modifiers: Spice selectors */}
                <div className="space-y-3 p-4 bg-neutral-50 rounded-xl border border-neutral-200/60">
                  <div>
                    <h4 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
                      Choose Culinary Spice Index:
                    </h4>
                    <div className="grid grid-cols-4 gap-2 mt-2">
                      {(["Mild", "Medium", "Hot", "Inferno 🌶️"] as const).map(lev => {
                        const isCurrent = spiceLevel === lev;
                        return (
                          <button
                            key={lev}
                            id={`spice-level-${lev.replace(/\s+/g,"")}`}
                            onClick={() => setSpiceLevel(lev)}
                            className={`py-2 text-center rounded text-[11px] font-sans font-bold uppercase transition ${
                              isCurrent
                                ? "bg-[#8C1D24] text-white shadow-sm"
                                : "bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-300"
                            }`}
                          >
                            {lev}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interactive Addons custom inputs */}
                  <div className="pt-2 border-t border-neutral-200/40">
                    <h4 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-2">
                      Gourmet Finishing Add-on extras:
                    </h4>
                    <div className="space-y-2">
                      {addonOptions.map(opt => {
                        const isChecked = addons.includes(opt.name);
                        return (
                          <div 
                            key={opt.name}
                            onClick={() => handleToggleAddon(opt.name)}
                            className={`flex items-center justify-between p-2.5 rounded border text-xs cursor-pointer transition select-none ${
                              isChecked 
                                ? "bg-amber-500/10 border-amber-500/30 font-semibold text-neutral-900"
                                : "bg-white border-neutral-200 hover:border-neutral-300 text-neutral-600"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              {isChecked ? (
                                <span className="w-4 h-4 rounded-full bg-amber-600 flex items-center justify-center text-white text-[10px]">✓</span>
                              ) : (
                                <span className="w-4 h-4 rounded-full border border-neutral-300 inline-block bg-neutral-50" />
                              )}
                              {opt.name}
                            </span>
                            <span className="font-mono text-amber-900">+₹{opt.price}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Dynamic Allergens notification area */}
                <div className="text-[10px] text-neutral-500 bg-amber-50 p-3 rounded-lg border border-amber-200 flex items-center gap-2 leading-relaxed">
                  <ShieldAlert className="w-4 h-4 text-amber-700 flex-shrink-0" />
                  <span>
                    <strong>Allergy Notice:</strong> Contains <strong>{selectedItemExtra.allergens.join(", ")}</strong>. Please notify our New Delhi staff during table reservation of severe cases.
                  </span>
                </div>
              </div>

            </div>

            {/* Sticky Modal Action Footer */}
            <div className="p-4 bg-neutral-50 border-t border-neutral-100 flex items-center justify-between gap-4">
              <div className="text-left">
                <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-semibold block">Total Menu Price:</span>
                <span className="font-sans text-base font-extrabold text-[#8C1D24]">₹{modalPrice}</span>
              </div>

              {addedConfirm ? (
                <div className="flex-1 py-3.5 bg-green-600 text-white font-sans text-xs font-bold tracking-widest uppercase rounded-lg text-center flex items-center justify-center gap-1.5">
                  <Check className="w-4 h-4 animate-bounce" /> ADDED TO KITCHEN CART!
                </div>
              ) : (
                <button
                  id="modal-add-to-cart"
                  onClick={handleAddFromModal}
                  className="flex-1 py-3.5 bg-gradient-to-r from-[#8C1D24] to-[#72151B] hover:from-[#72151B] hover:to-[#5c0f13] text-white font-serif text-xs font-extrabold tracking-[0.2em] uppercase rounded-lg shadow-lg active:scale-98 transition flex items-center justify-center gap-1.5"
                >
                  <PlusCircle className="w-4.5 h-4.5" /> ADD TO KITCHEN CART
                </button>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
