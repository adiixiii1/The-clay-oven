/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowRight, Flame, Layers, Clock } from "lucide-react";

interface HeroProps {
  onReserveClick: () => void;
  onOrderClick: () => void;
  onViewMenuHighlight: (category: string) => void;
}

export default function Hero({
  onReserveClick,
  onOrderClick,
  onViewMenuHighlight
}: HeroProps) {
  return (
    <div className="w-full flex flex-col items-center select-none" id="hero-module">
      {/* 1. Dark Theme Luxury Banner Area (Image 1 Top half) */}
      <section
        id="hero-banner"
        className="w-full relative h-[600px] md:h-[650px] flex flex-col items-center justify-center text-center overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.70)), url("https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=1600&q=80")`
        }}
      >
        {/* Fine gold frame accents along the edges of the banner to match screenshot */}
        <div className="absolute inset-x-8 inset-y-8 border border-amber-500/10 pointer-events-none rounded-sm hidden sm:block" />
        
        {/* Animated ambient glow circles */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl px-6 md:px-12 flex flex-col items-center" id="hero-content-bag">
          {/* Subtle crown icon/badge */}
          <div className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-300 text-[10px] tracking-[0.25em] uppercase font-mono animate-pulse">
            <Flame className="w-3 h-3 text-amber-500" />
            Clay Oven Charred Grills
          </div>

          <h1
            id="hero-tagline"
            className="font-serif text-3xl sm:text-4xl md:text-5xl text-amber-100 font-light tracking-[0.08em] leading-snug sm:leading-tight mb-8 drop-shadow-xl"
          >
            WELCOME TO THE CLAY OVEN.
            <span className="block mt-3 text-2xl sm:text-3xl md:text-4xl text-amber-200/90 font-serif font-light tracking-[0.1em]">
              EXPERIENCE AUTHENTIC NORTH INDIAN &amp;
            </span>
            <span className="block mt-3 text-2xl sm:text-3xl md:text-4xl text-amber-200/90 font-serif font-light tracking-[0.1em]">
              PAN-ASIAN CUISINE IN NEW DELHI.
            </span>
          </h1>

          {/* Action buttons inside the banner */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-6 mt-4 w-full max-w-lg">
            {/* Reserve a Table Button */}
            <button
              id="hero-reserve-btn"
              onClick={onReserveClick}
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 font-serif text-xs font-bold tracking-[0.2em] uppercase rounded-sm shadow-lg shadow-amber-950/20 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all outline-none"
            >
              RESERVE A TABLE
            </button>

            {/* Order Online Button */}
            <button
              id="hero-order-btn"
              onClick={onOrderClick}
              className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-amber-400/40 hover:border-amber-400 text-amber-300 hover:text-white font-serif text-xs font-bold tracking-[0.2em] uppercase rounded-sm hover:bg-white/5 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all outline-none"
            >
              ORDER ONLINE
            </button>
          </div>
        </div>

        {/* Scroll helper indicator */}
        <div className="absolute bottom-6 flex flex-col items-center text-amber-400/50 animate-bounce">
          <span className="text-[9px] tracking-[0.3em] uppercase mb-1">Discover Menu</span>
          <ArrowRight className="w-3.5 h-3.5 rotate-90" />
        </div>
      </section>

      {/* 2. Light Theme Menu Highlights Area (Image 1 Bottom half) */}
      <section
        id="menu-highlights"
        className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] border-t border-b border-amber-100"
      >
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2
              id="highlights-heading"
              className="font-serif text-2xl sm:text-3xl text-amber-900 tracking-[0.22em] uppercase font-light"
            >
              MENU HIGHLIGHTS
            </h2>
            <div className="w-16 h-[1.5px] bg-amber-600/30 mx-auto mt-4" />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12" id="highlights-grid">
            
            {/* Highlight 1: Sizzling Tandoori Chicken */}
            <div
              id="highlight-card-tandoori"
              className="bg-white rounded-md overflow-hidden border border-neutral-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col sm:flex-row h-full"
            >
              <div className="w-full sm:w-2/5 h-48 sm:h-auto relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80"
                  alt="Sizzling Tandoori Chicken"
                  className="w-full h-full object-cover transform hover:scale-105 duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-red-600 text-white font-sans text-[10px] uppercase font-semibold px-2 py-0.5 rounded-sm">
                  Clay Tandoor
                </span>
              </div>
              <div className="p-6 sm:w-3/5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-base font-bold text-neutral-800 tracking-[0.05em] uppercase">
                      Sizzling Tandoori Chicken
                    </h3>
                  </div>
                  <div className="inline-block bg-amber-100 text-amber-900 font-sans text-xs font-bold px-2.5 py-1 rounded-sm mb-3">
                    ₹575
                  </div>
                  <p className="text-neutral-600 text-xs leading-relaxed mb-4">
                    Tender fresh chicken marinated deeply in hung yogurt and traditional rich Lucknowi spices, slow-cooked inside our clay oven.
                  </p>
                </div>
                <button
                  id="view-menu-tandoori"
                  onClick={() => onViewMenuHighlight("Non Veg Starter")}
                  className="self-start px-5 py-2 bg-[#E2B76D] hover:bg-[#D5A55B] text-sans text-[11px] font-bold tracking-wider rounded-sm text-neutral-900 transition-colors uppercase outline-none shadow-sm"
                >
                  View Menu
                </button>
              </div>
            </div>

            {/* Highlight 2: Dal Makhni */}
            <div
              id="highlight-card-dal"
              className="bg-white rounded-md overflow-hidden border border-neutral-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col sm:flex-row h-full"
            >
              <div className="w-full sm:w-2/5 h-48 sm:h-auto relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80"
                  alt="Dal Makhni"
                  className="w-full h-full object-cover transform hover:scale-105 duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-green-600 text-white font-sans text-[10px] uppercase font-semibold px-2 py-0.5 rounded-sm">
                  Pure Veg
                </span>
              </div>
              <div className="p-6 sm:w-3/5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-base font-bold text-neutral-800 tracking-[0.05em] uppercase">
                      Dal Makhni
                    </h3>
                  </div>
                  <div className="inline-block bg-amber-100 text-amber-900 font-sans text-xs font-bold px-2.5 py-1 rounded-sm mb-3">
                    ₹595
                  </div>
                  <p className="text-neutral-600 text-xs leading-relaxed mb-4">
                    A rich, velvety and authentic black-lentil stew, slow-simmered overnight over residual hot charcoals with butter and fresh dairy cream.
                  </p>
                </div>
                <button
                  id="view-menu-dal"
                  onClick={() => onViewMenuHighlight("Veg Main Course")}
                  className="self-start px-5 py-2 bg-[#E2B76D] hover:bg-[#D5A55B] text-sans text-[11px] font-bold tracking-wider rounded-sm text-neutral-900 transition-colors uppercase outline-none shadow-sm"
                >
                  View Menu
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Brief Features / Values Accents */}
      <section className="w-full py-12 px-4 sm:px-6 bg-neutral-900 text-neutral-300 border-t border-amber-900/40">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full border border-amber-500/20 flex items-center justify-center mb-3 bg-amber-500/5">
              <Flame className="w-5 h-5 text-amber-400" />
            </div>
            <h4 className="font-serif text-xs font-bold tracking-[0.15em] text-amber-100 mb-1 uppercase">Ancient Clay Tandoor</h4>
            <p className="text-[11px] text-neutral-400 max-w-xs uppercase tracking-wide">Cooking over hot glowing wood-coals at 480°C</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full border border-amber-500/20 flex items-center justify-center mb-3 bg-amber-500/5">
              <Layers className="w-5 h-5 text-amber-400" />
            </div>
            <h4 className="font-serif text-xs font-bold tracking-[0.15em] text-amber-100 mb-1 uppercase">Imperial Spices Only</h4>
            <p className="text-[11px] text-neutral-400 max-w-xs uppercase tracking-wide">Pure saffron, whole cardamom, hand-ground masalas</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full border border-amber-500/20 flex items-center justify-center mb-3 bg-amber-500/5">
              <Clock className="w-5 h-5 text-amber-400" />
            </div>
            <h4 className="font-serif text-xs font-bold tracking-[0.15em] text-amber-100 mb-1 uppercase">Slow &amp; Authentic</h4>
            <p className="text-[11px] text-neutral-400 max-w-xs uppercase tracking-wide">Dal simmered over 18 hours, lamb cooked in its juices</p>
          </div>
        </div>
      </section>
    </div>
  );
}
