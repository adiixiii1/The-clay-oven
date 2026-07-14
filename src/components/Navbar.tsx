/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Logo from "./Logo";
import { ShoppingBag, Calendar, Menu as MenuIcon, X } from "lucide-react";

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  cartCount: number;
  onCartClick: () => void;
  reservationsCount: number;
}

export default function Navbar({
  currentTab,
  setCurrentTab,
  cartCount,
  onCartClick,
  reservationsCount
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: "home", label: "HOME" },
    { id: "menu", label: "MENU" },
    { id: "reservation", label: "RESERVATIONS" },
    { id: "private_dining", label: "PRIVATE DINING" },
    { id: "contact", label: "CONTACT" }
  ];

  // Dynamically change header style based on active tab
  const isDarkTab = ["home", "private_dining"].includes(currentTab);

  return (
    <header
      id="app-header"
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        isDarkTab
          ? "bg-neutral-950/90 backdrop-blur-md border-amber-500/20 text-neutral-100"
          : "bg-neutral-50/95 backdrop-blur-md border-neutral-200 text-neutral-800"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <div className="cursor-pointer" onClick={() => setCurrentTab("home")}>
            <Logo variant={isDarkTab ? "gold" : "elegant"} />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {menuItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => setCurrentTab(item.id)}
                  className={`text-xs tracking-[0.25em] font-medium transition-all duration-300 relative py-2 uppercase ${
                    isActive
                      ? isDarkTab
                        ? "text-amber-400 font-semibold"
                        : "text-amber-800 font-semibold"
                      : isDarkTab
                      ? "text-neutral-400 hover:text-amber-300"
                      : "text-neutral-600 hover:text-amber-700"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      id={`nav-link-indicator-${item.id}`}
                      className={`absolute bottom-0 left-1/4 right-1/4 h-[1.5px] rounded-full ${
                        isDarkTab ? "bg-amber-400" : "bg-amber-800"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Utility Buttons: Cart and Saved Bookings */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            
            {/* View Reservations Dashboard Button */}
            <button
              id="view-reservations-btn"
              onClick={() => setCurrentTab("reservation")}
              className={`p-2 rounded-full relative transition-all duration-200 ${
                isDarkTab
                  ? "hover:bg-neutral-800 text-neutral-200 hover:text-amber-300"
                  : "hover:bg-amber-100/50 text-neutral-700 hover:text-amber-800"
              }`}
              title="View Reservations"
            >
              <Calendar className="w-5 h-5" />
              {reservationsCount > 0 && (
                <span
                  id="reservations-badge"
                  className="absolute -top-1 -right-1 bg-amber-600 text-white font-sans text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold animate-bounce shadow-sm"
                >
                  {reservationsCount}
                </span>
              )}
            </button>

            {/* Shopping Cart Button */}
            <button
              id="view-cart-btn"
              onClick={onCartClick}
              className={`p-2.5 px-3 rounded-full flex items-center gap-2 relative transition-all duration-300 border ${
                isDarkTab
                  ? "bg-amber-500/10 border-amber-500/25 hover:bg-amber-500/20 text-amber-300"
                  : "bg-amber-50 border-amber-100 hover:bg-amber-100 text-amber-900"
              }`}
              title="Open Delivery Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-sans font-bold hidden sm:inline">CART</span>
              {cartCount > 0 && (
                <span
                  id="cart-badge"
                  className="absolute sm:relative sm:top-auto sm:right-auto -top-1 -right-1 bg-red-600 text-white font-sans text-[10px] w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center font-black shadow-md shadow-red-900/10"
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-md md:hidden transition-colors ${
                isDarkTab ? "hover:bg-neutral-800 text-neutral-200" : "hover:bg-neutral-200 text-neutral-700"
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-overlay"
          className="fixed inset-0 top-20 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-dropdown-menu"
        className={`fixed top-20 left-0 right-0 z-40 shadow-xl border-b md:hidden transition-all duration-300 overflow-hidden ${
          mobileMenuOpen ? "opacity-100 max-h-screen py-6" : "opacity-0 max-h-0 py-0Pointer-events-none"
        } ${
          isDarkTab
            ? "bg-neutral-900 border-neutral-800 text-neutral-100"
            : "bg-white border-neutral-200 text-neutral-800"
        }`}
      >
        <div className="px-4 space-y-3 flex flex-col">
          {menuItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-link-${item.id}`}
                onClick={() => {
                  setCurrentTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left py-3 px-4 rounded-lg text-sm tracking-widest font-medium transition-all ${
                  isActive
                    ? isDarkTab
                      ? "bg-amber-500/20 text-amber-300 font-semibold"
                      : "bg-amber-50 text-amber-800 font-bold"
                    : isDarkTab
                    ? "hover:bg-neutral-800 text-neutral-300"
                    : "hover:bg-neutral-100 text-neutral-600"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
