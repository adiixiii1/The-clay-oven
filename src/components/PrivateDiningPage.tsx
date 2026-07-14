/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Sparkles, Calendar, Users, GlassWater, Landmark, Check } from "lucide-react";

export default function PrivateDiningPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [salon, setSalon] = useState("The Maharaja Salon");
  const [guests, setGuests] = useState("20 Guests");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const salons = [
    {
      name: "The Maharaja Salon",
      capacity: "10 - 25 Guests",
      description: "An opulent chamber styled with Indian royal gold leaf detailing, vintage Mewar painting frames, and a magnificent hand-crafted dark mango teak banqueting table.",
      image: "https://images.unsplash.com/photo-1544016768-60f7ac81209e?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "The Silk Road Gallery",
      capacity: "25 - 45 Guests",
      description: "A gorgeous light-filled dining salon featuring floor-to-ceiling brass panels, intricate oriental lattice work, and specialized ambient dimming ideal for private corporate banquets.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "The Tandoori Hearth Chamber",
      capacity: "45 - 75 Guests",
      description: "A theatrical dining area framing our glass-walled clay oven tandoors. Complete with a private cocktail lounge bar, copper lighting arrays, and live sitar acoustic backings.",
      image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const packages = [
    {
      title: "Imperial Shahi Feast",
      price: "₹3,500 + taxes per guest",
      highlights: ["Welcome Saffron Thandai", "6 Traditional clay oven starters", "Royal Awadhi dum curries & hand-baked naans", "Terracotta clay Phirni pots dessert bar"]
    },
    {
      title: "The Silk Road Fusion",
      price: "₹3,800 + taxes per guest",
      highlights: ["Assorted Dim Sum baskets", "Chilli paneer grills & hot garlic prawns", "Wok tossed Szechuan curries & jasmine rice", "Authentic Darsaan & ice cream split dessert"]
    }
  ];

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date) return;
    setSuccess(true);
  };

  return (
    <div className="w-full min-h-screen bg-neutral-950 text-neutral-100 select-none pb-20 animate-fadeIn" id="events-view">
      
      {/* Immersive Dark Banner Cover */}
      <section
        id="events-banner"
        className="w-full relative h-[380px] flex flex-col items-center justify-center text-center overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.9)), url("https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=80")`
        }}
      >
        <div className="absolute inset-8 border border-amber-500/10 pointer-events-none rounded hidden sm:block" />
        <div className="relative max-w-3xl px-6 flex flex-col items-center z-10">
          <Sparkles className="w-8 h-8 text-amber-400 mb-4 animate-spin-slow" />
          <h1 className="font-serif text-3xl sm:text-4xl text-amber-100 tracking-[0.25em] uppercase font-light leading-tight">
            Private Dining &amp; Salons
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 font-sans tracking-widest mt-3 uppercase max-w-lg leading-relaxed">
            CELEBRATE YOUR MILESTONES WITH SPLENDID CULINARY EXPERIENCES AT THE CLAY OVEN.
          </p>
        </div>
      </section>

      {/* Main Grid: Salons and Packages */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12" id="events-grid">
        
        {/* Left 2 Columns: Salon Portfolio and Menu Packages */}
        <div className="lg:col-span-2 space-y-16">
          
          {/* Salon rooms cards */}
          <div className="space-y-8" id="salons-container">
            <h2 className="font-serif text-xl text-amber-200 tracking-widest uppercase border-b border-neutral-800 pb-3">
              1. Exclusive Banqueting Venues
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="rooms-subgrid">
              {salons.map((sal, index) => (
                <div
                  key={sal.name}
                  id={`room-card-${index}`}
                  className="bg-neutral-900 border border-neutral-800/80 rounded-xl overflow-hidden shadow-lg hover:border-amber-500/20 transition-all flex flex-col justify-between"
                >
                  <div className="h-44 overflow-hidden relative">
                    <img
                      src={sal.image}
                      alt={sal.name}
                      className="w-full h-full object-cover transform hover:scale-105 duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm border border-amber-500/20 text-amber-400 font-sans text-[9px] font-bold tracking-widest px-2.5 py-1 rounded-full uppercase flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      {sal.capacity}
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-base font-bold text-neutral-100 tracking-wide mb-2">
                        {sal.name}
                      </h3>
                      <p className="text-neutral-400 text-xs leading-relaxed font-sans">
                        {sal.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Luxury menu package structures */}
          <div className="space-y-8" id="packages-container">
            <h2 className="font-serif text-xl text-amber-200 tracking-widest uppercase border-b border-neutral-800 pb-3">
              2. Curated Event Dinner Menus
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="menus-subgrid">
              {packages.map((pkg, idx) => (
                <div
                  key={pkg.title}
                  id={`package-card-${idx}`}
                  className="bg-neutral-900/60 p-6 border border-[#2E2820] rounded-xl hover:bg-neutral-900 transition-colors"
                >
                  <h3 className="font-serif text-base font-bold text-amber-300 tracking-wide">
                    {pkg.title}
                  </h3>
                  <div className="text-xs text-neutral-400 font-mono font-bold mt-1 mb-4">
                    {pkg.price}
                  </div>
                  <ul className="space-y-3" id="package-bullets">
                    {pkg.highlights.map((hlt) => (
                      <li key={hlt} className="flex gap-2.5 items-start text-xs text-neutral-300 font-sans leading-normal">
                        <Check className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                        <span>{hlt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right 1 Column: Reservation Inquiry Intake Form */}
        <div id="events-inquiry-sidebar" className="h-fit bg-neutral-900 p-6 sm:p-8 border border-amber-500/10 rounded-xl shadow-xl flex flex-col gap-6">
          <div>
            <h3 className="font-serif text-lg text-amber-300 tracking-wider uppercase">
              Reservation Request
            </h3>
            <p className="text-[11px] text-neutral-400 uppercase tracking-widest mt-1">
              Submit venue date &amp; budget inquiry
            </p>
          </div>

          {success ? (
            <div id="events-success" className="p-5 bg-amber-500/10 border border-amber-500/20 rounded-lg text-center space-y-3 animate-fadeIn">
              <span className="text-4xl text-amber-400">✨</span>
              <h4 className="font-serif text-sm font-bold text-amber-300 uppercase tracking-widest">Inquiry Received</h4>
              <p className="text-[11px] text-neutral-300 leading-relaxed font-sans">
                Our Banquet Culinary Consultant will telephone you within 2 hours to walk through table setup, menus, and customizable musical arrays.
              </p>
              <button
                id="reset-events"
                onClick={() => {
                  setSuccess(false);
                  setName("");
                  setPhone("");
                  setDate("");
                  setMessage("");
                }}
                className="w-full mt-3 py-2 bg-neutral-800 hover:bg-neutral-750 text-white font-sans text-[10px] font-bold tracking-widest uppercase rounded transition"
              >
                Submit New Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleInquiry} className="space-y-4" id="events-form">
              <div>
                <input
                  id="event-name"
                  type="text"
                  placeholder="Your Name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-neutral-950 text-neutral-100 placeholder-neutral-500 text-xs px-3.5 py-3 rounded border border-neutral-800 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <input
                  id="event-phone"
                  type="tel"
                  placeholder="Indian Telephone Contact"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-neutral-950 text-neutral-100 placeholder-neutral-500 text-xs px-3.5 py-3 rounded border border-neutral-800 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold tracking-wider text-neutral-400 uppercase mb-1.5 block">Select Salon Venue</label>
                <select
                  id="event-salon-select"
                  value={salon}
                  onChange={(e) => setSalon(e.target.value)}
                  className="w-full bg-neutral-950 text-neutral-100 placeholder-neutral-500 text-xs px-3.5 py-3 rounded border border-neutral-800 focus:outline-none focus:border-amber-400"
                >
                  <option>The Maharaja Salon</option>
                  <option>The Silk Road Gallery</option>
                  <option>The Tandoori Hearth Chamber</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold tracking-wider text-neutral-400 uppercase mb-1.5 block">Guests</label>
                  <select
                    id="event-guests-select"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-neutral-950 text-neutral-100 placeholder-neutral-500 text-xs px-3 py-2.5 rounded border border-neutral-800 focus:outline-none focus:border-amber-400"
                  >
                    <option>10 - 20 Guests</option>
                    <option>20 - 45 Guests</option>
                    <option>45 - 80 Guests</option>
                    <option>80+ Banquet</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-bold tracking-wider text-neutral-400 uppercase mb-1.5 block">Date select</label>
                  <input
                    id="event-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-neutral-950 text-neutral-100 text-xs px-3 py-2.5 rounded border border-neutral-800 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <textarea
                  id="event-message"
                  rows={3}
                  placeholder="Tell us about the banquet occasion, cake requests, acoustic set preferences..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-neutral-950 text-neutral-100 placeholder-neutral-500 text-xs p-3 rounded border border-neutral-800 focus:outline-none focus:border-amber-400 resize-none"
                />
              </div>

              <button
                id="event-submit"
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-neutral-950 font-serif text-[11px] font-extrabold tracking-[0.2em] uppercase rounded shadow-lg transition active:scale-98"
              >
                SUBMIT RESERVATION REQUEST
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
}
