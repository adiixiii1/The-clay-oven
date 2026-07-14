/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MenuPage from "./components/MenuPage";
import ReservationPage from "./components/ReservationPage";
import PrivateDiningPage from "./components/PrivateDiningPage";
import ContactPage from "./components/ContactPage";
import OrderOnlinePage from "./components/OrderOnlinePage";
import Footer from "./components/Footer";
import { MenuItem, CartItem, Reservation, Order } from "./types";
import AIChatBot from "./components/AIChatBot";

export default function App() {
  // Navigation Routing States
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [menuInitialCategory, setMenuInitialCategory] = useState<string>("Veg Starter");

  // Client Storage State persistence
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem("clay_oven_cart");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    try {
      const stored = localStorage.getItem("clay_oven_reservations");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const stored = localStorage.getItem("clay_oven_orders");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [showCart, setShowCart] = useState(false);

  // Fetch initial data from backend API
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const resResponse = await fetch("/api/reservations");
        if (resResponse.ok) {
          const resData = await resResponse.json();
          if (resData && resData.length > 0) {
            setReservations(resData);
          }
        }
      } catch (e) {
        console.error("Failed to fetch reservations", e);
      }

      try {
        const ordResponse = await fetch("/api/orders");
        if (ordResponse.ok) {
          const ordData = await ordResponse.json();
          if (ordData && ordData.length > 0) {
            setOrders(ordData);
          }
        }
      } catch (e) {
        console.error("Failed to fetch orders", e);
      }
    };
    fetchInitialData();
  }, []);

  // Poll for order status updates from the backend every 5 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const ordResponse = await fetch("/api/orders");
        if (ordResponse.ok) {
          const ordData = await ordResponse.json();
          setOrders(ordData);
        }
      } catch (e) {
        console.error("Failed to poll order updates", e);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Sync client storage as local cache/fallback
  useEffect(() => {
    localStorage.setItem("clay_oven_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (reservations.length > 0) {
      localStorage.setItem("clay_oven_reservations", JSON.stringify(reservations));
    }
  }, [reservations]);

  useEffect(() => {
    if (orders.length > 0) {
      localStorage.setItem("clay_oven_orders", JSON.stringify(orders));
    }
  }, [orders]);

  // Cart operations
  const handleUpdateCartQuantity = (item: MenuItem, quantity: number) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex((i) => i.item.id === item.id);
      
      if (quantity <= 0) {
        // Remove item
        return prevCart.filter((i) => i.item.id !== item.id);
      }

      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx] = { ...updated[existingIdx], quantity };
        return updated;
      } else {
        return [...prevCart, { item, quantity }];
      }
    });
  };

  const handleAddItemToCart = (item: MenuItem) => {
    const existing = cart.find((i) => i.item.id === item.id);
    const qty = existing ? existing.quantity + 1 : 1;
    handleUpdateCartQuantity(item, qty);
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const cartItemsMap = cart.reduce((acc, curr) => {
    acc[curr.item.id] = curr.quantity;
    return acc;
  }, {} as { [id: string]: number });

  const totalCartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  // Reservation operations
  const handleAddReservation = async (res: Omit<Reservation, "id" | "status" | "createdAt">) => {
    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(res)
      });
      if (response.ok) {
        const newRes = await response.json();
        setReservations((prev) => [newRes, ...prev]);
      } else {
        throw new Error("Failed to post reservation to API");
      }
    } catch (e) {
      console.error("API reservation fallback triggered:", e);
      const newResItem: Reservation = {
        id: `RES-${Math.floor(100000 + Math.random() * 900000)}`,
        ...res,
        status: "Confirmed",
        createdAt: new Date().toISOString()
      };
      setReservations((prev) => [newResItem, ...prev]);
    }
  };

  const handleCancelReservation = async (id: string) => {
    try {
      const response = await fetch(`/api/reservations/cancel/${id}`, {
        method: "POST"
      });
      if (response.ok) {
        setReservations((prev) =>
          prev.map((r) => (r.id === id ? { ...r, status: "Cancelled" as const } : r))
        );
      } else {
        throw new Error("Failed to post cancellation to API");
      }
    } catch (e) {
      console.error("API cancellation fallback triggered:", e);
      setReservations((prev) => prev.filter((r) => r.id !== id));
    }
  };

  // Order submission
  const handleAddOrder = async (newOrder: Omit<Order, "id" | "status" | "date">) => {
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newOrder)
      });
      if (response.ok) {
        const placedOrder = await response.json();
        setOrders((prev) => [placedOrder, ...prev]);
      } else {
        throw new Error("Failed to post order to API");
      }
    } catch (e) {
      console.error("API order submission fallback triggered:", e);
      const placedOrder: Order = {
        id: `ORDER-${Math.floor(100000 + Math.random() * 900000)}`,
        ...newOrder,
        status: "Received",
        date: new Date().toLocaleString("en-IN")
      };
      setOrders((prev) => [placedOrder, ...prev]);
    }
  };

  // Trigger from Home highlights
  const handleViewMenuHighlight = (category: string) => {
    setMenuInitialCategory(category);
    setCurrentTab("menu");
  };

  // Live ticking clock in India local Timezone (IST)
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const indiaTimeStr = currentTime.toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour12: true,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  const indiaDateStr = currentTime.toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  // Calculate day greeting based on India local hour
  const indiaHour = parseInt(
    currentTime.toLocaleTimeString("en-US", {
      timeZone: "Asia/Kolkata",
      hour12: false,
      hour: "2-digit"
    }),
    10
  );

  let dayGreeting = "Namaste";
  if (indiaHour >= 5 && indiaHour < 12) {
    dayGreeting = "Namaste & Good Morning";
  } else if (indiaHour >= 12 && indiaHour < 17) {
    dayGreeting = "Namaste & Good Afternoon";
  } else if (indiaHour >= 17 && indiaHour < 22) {
    dayGreeting = "Namaste & Good Evening";
  } else {
    dayGreeting = "Namaste & Good Night";
  }

  // Personalization State for Guest greeting
  const [guestName, setGuestName] = useState(() => {
    try {
      return localStorage.getItem("clay_oven_guest_name") || "Gourmet Guest";
    } catch {
      return "Gourmet Guest";
    }
  });
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempNameInput, setTempNameInput] = useState(guestName);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempNameInput.trim()) {
      setGuestName(tempNameInput);
      setIsEditingName(false);
      try {
        localStorage.setItem("clay_oven_guest_name", tempNameInput);
      } catch {}
    }
  };

  return (
    <div id="application-layout-root" className="min-h-screen flex flex-col justify-between bg-[#FAF8F5]">
      
      {/* Announcement bar + Real-time Indian zone status clock + Personalization Greeting layout */}
      <div className="bg-[#1A140F] border-b border-[#2E2820] text-[#E2B76D] text-[11px] py-2 px-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-2.5 font-sans select-none">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <div className="flex items-center gap-1.5 font-mono text-neutral-300">
            <span>NEW DELHI IST:</span>
            <span id="live-ist-clock" className="text-[#E2B76D] font-bold">{indiaTimeStr}</span>
            <span className="text-neutral-500">•</span>
            <span className="text-neutral-400">{indiaDateStr}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span>{dayGreeting},</span>
            {isEditingName ? (
              <form onSubmit={handleSaveName} className="flex items-center gap-1">
                <input
                  id="nav-guest-name-input"
                  type="text"
                  value={tempNameInput}
                  onChange={(e) => setTempNameInput(e.target.value)}
                  className="bg-neutral-900 border border-amber-500/20 text-[#FAF8F5] text-[10px] px-1.5 py-0.5 rounded focus:outline-none focus:border-amber-500 w-24"
                  autoFocus
                  maxLength={15}
                />
                <button type="submit" className="text-green-400 hover:text-green-300 text-[10px] uppercase font-bold">Save</button>
              </form>
            ) : (
              <div className="flex items-center gap-1.5">
                <strong id="live-guest-greeting" className="text-[#FAF8F5] underline decoration-amber-500/30 cursor-pointer" onClick={() => setIsEditingName(true)} title="Click to personalize name">
                  {guestName}
                </strong>
                <button onClick={() => setIsEditingName(true)} className="text-[9px] text-neutral-400 hover:text-amber-300 transition-colors uppercase font-mono">(Edit)</button>
              </div>
            )}
          </div>
          <span className="text-neutral-700">|</span>
          <span className="text-[10px] tracking-widest font-bold text-neutral-400">● LIVE IN GREEN PARK</span>
        </div>
      </div>

      {/* 1. Global Navigation Bar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          // Auto-scroll screen window up upon pagination swapping
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        cartCount={totalCartCount}
        onCartClick={() => setShowCart(true)}
        reservationsCount={reservations.length}
      />

      {/* 2. Main Routed Views block */}
      <main className="flex-1">
        {currentTab === "home" && (
          <Hero
            onReserveClick={() => {
              setCurrentTab("reservation");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onOrderClick={() => {
              setCurrentTab("menu");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onViewMenuHighlight={handleViewMenuHighlight}
          />
        )}

        {currentTab === "menu" && (
          <MenuPage
            onAddItemToCart={handleAddItemToCart}
            cartItems={cartItemsMap}
            onUpdateCartQuantity={handleUpdateCartQuantity}
            initialCategory={menuInitialCategory}
          />
        )}

        {currentTab === "reservation" && (
          <ReservationPage
            onAddReservation={handleAddReservation}
            reservations={reservations}
            onCancelReservation={handleCancelReservation}
          />
        )}

        {currentTab === "private_dining" && (
          <PrivateDiningPage />
        )}

        {currentTab === "contact" && (
          <ContactPage />
        )}
      </main>

      {/* 3. Sliding Delivery Cart Drawer Side-panel overlay */}
      {showCart && (
        <>
          <div
            id="drawer-backdrop"
            onClick={() => setShowCart(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 animate-fadeIn"
          />
          <OrderOnlinePage
            cart={cart}
            onUpdateCartQuantity={handleUpdateCartQuantity}
            onClearCart={handleClearCart}
            onClose={() => setShowCart(false)}
            onAddOrder={handleAddOrder}
            orders={orders}
          />
        </>
      )}

      {/* 4. Persistent global brand footer */}
      <Footer
        onNavigate={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      {/* Floating AI Culinary Chatbot Concierge */}
      <AIChatBot />
    </div>
  );
}
