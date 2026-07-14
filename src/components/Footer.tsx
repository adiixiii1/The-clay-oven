/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Facebook, Twitter, Instagram, PhoneCall, MapPin } from "lucide-react";

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer
      id="app-footer"
      className="bg-neutral-950 text-neutral-400 border-t border-[#2E2820] py-12 px-6 sm:px-12 font-sans select-none"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        
        {/* Contact info: Phone (Matching Image 1 bottom left) */}
        <div className="flex flex-col gap-1 text-xs">
          <div className="flex items-center justify-center md:justify-start gap-1 pb-1">
            <PhoneCall className="w-3.5 h-3.5 text-amber-500" />
            <span className="font-mono text-neutral-300 font-semibold tracking-wider">
              +7 451-5327-8990 / +91 11 2685 3333
            </span>
          </div>
        </div>

        {/* Address Locator text (Matching Image 1 bottom middle) */}
        <div className="flex flex-col items-center text-xs">
          <div className="flex items-center gap-1 text-neutral-300 font-medium">
            <MapPin className="w-3.5 h-3.5 text-amber-500" />
            <span>1233 Naranssan Street, Green Park</span>
          </div>
          <span className="text-[10px] tracking-[0.2em] font-bold uppercase text-amber-500 mt-1">
            New Delhi, India
          </span>
        </div>

        {/* Social Icons links (Matching Image 1 bottom right) */}
        <div className="flex items-center gap-4">
          <a
            id="social-facebook"
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="p-2 bg-neutral-900 rounded-full border border-neutral-800 text-neutral-400 hover:text-amber-400 hover:border-amber-500/30 transition-all duration-200"
          >
            <Facebook className="w-4 h-4" />
          </a>
          <a
            id="social-twitter"
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            className="p-2 bg-neutral-900 rounded-full border border-neutral-800 text-neutral-400 hover:text-amber-400 hover:border-amber-500/30 transition-all duration-200"
          >
            <Twitter className="w-4 h-4" />
          </a>
          <a
            id="social-instagram"
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="p-2 bg-neutral-900 rounded-full border border-neutral-800 text-neutral-400 hover:text-amber-400 hover:border-amber-500/30 transition-all duration-200"
          >
            <Instagram className="w-4 h-4" />
          </a>
        </div>

      </div>

      {/* Decorative center division */}
      <div className="max-w-7xl mx-auto border-t border-neutral-900 my-8" />

      {/* Corporate Policies & Secondary Nav Links (Matching Image 3 very bottom line) */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-[10px] uppercase tracking-widest text-neutral-500 gap-4">
        <div>
          <span>© 2026 The Clay Oven. All rights reserved.</span>
        </div>

        <div className="flex flex-wrap justify-center gap-6" id="footer-policy-links">
          <button onClick={() => onNavigate("home")} className="hover:text-amber-400 transition-colors">Home</button>
          <button onClick={() => onNavigate("menu")} className="hover:text-amber-400 transition-colors">Menu</button>
          <button onClick={() => onNavigate("reservation")} className="hover:text-amber-400 transition-colors text-amber-500 font-bold">Reservations</button>
          <a href="#privacy" className="hover:text-amber-400 transition-colors">Privacy Policy</a>
          <a href="#terms" className="hover:text-amber-400 transition-colors">Terms of Service</a>
        </div>
      </div>

    </footer>
  );
}
