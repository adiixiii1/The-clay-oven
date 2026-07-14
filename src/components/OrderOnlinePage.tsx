/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { MenuItem, CartItem, Order } from "../types";
import { X, Plus, Minus, ShoppingBag, Truck, MapPin, Phone, ShieldCheck, Gift } from "lucide-react";

interface OrderOnlinePageProps {
  cart: CartItem[];
  onUpdateCartQuantity: (item: MenuItem, quantity: number) => void;
  onClearCart: () => void;
  onClose: () => void;
  onAddOrder: (order: Omit<Order, "id" | "status" | "date">) => void;
  orders: Order[];
}

export default function OrderOnlinePage({
  cart,
  onUpdateCartQuantity,
  onClearCart,
  onClose,
  onAddOrder,
  orders
}: OrderOnlinePageProps) {
  
  // Checkout Details Inputs
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  
  // Tab states for Cart drawer: "Cart" or "Track"
  const [activeTab, setActiveTab] = useState<"cart" | "track">("cart");
  const [errorMsg, setErrorMsg] = useState("");
  const [orderCompleteId, setOrderCompleteId] = useState<string | null>(null);

  // Financial mathematical modeling
  const subtotal = cart.reduce((acc, current) => acc + (current.item.price * current.quantity), 0);
  const packagingCharge = subtotal > 0 ? 50 : 0; // standard pack charge in India
  const taxRate = 0.18; // 18% GST (CGST + SGST) on Indian fine-dining
  const taxes = Math.round(subtotal * taxRate);
  const deliveryFee = subtotal > 1500 ? 0 : 80; // free delivery above ₹1500
  const total = subtotal + packagingCharge + taxes + deliveryFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (cart.length === 0) {
      setErrorMsg("Your culinary cart is empty. Please add items first.");
      return;
    }
    if (!name.trim()) {
      setErrorMsg("Please provide your delivery contact name.");
      return;
    }
    if (!phone.trim() || phone.length < 8) {
      setErrorMsg("Please provide a valid Indian telephone contact.");
      return;
    }
    if (!address.trim()) {
      setErrorMsg("Please specify your delivery drop-off street address in New Delhi.");
      return;
    }

    const orderNo = `ORDER-${Math.floor(100000 + Math.random() * 900000)}`;

    const newOrder = {
      items: [...cart],
      total,
      name,
      phone,
      address,
      notes: notes || undefined
    };

    onAddOrder(newOrder);
    setOrderCompleteId(orderNo);
    onClearCart();
    setActiveTab("track");
    
    // Reset contact fields
    setName("");
    setPhone("");
    setAddress("");
    setNotes("");
  };

  return (
    <div
      id="order-online-drawer"
      className="fixed inset-y-0 right-0 z-50 w-full sm:max-w-md bg-neutral-900 border-l border-amber-500/20 shadow-2xl flex flex-col justify-between text-neutral-200 select-none animate-slideLeft font-sans"
    >
      {/* Drawer Header */}
      <div className="p-5 border-b border-neutral-800 flex items-center justify-between" id="drawer-header-pad">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded bg-amber-500/15 text-amber-300">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-serif text-base font-bold text-amber-200 uppercase tracking-widest">
              Gourmet Delivery
            </h2>
            <p className="text-[10px] text-neutral-400 uppercase tracking-[0.15em]">
              The Clay Oven • New Delhi
            </p>
          </div>
        </div>
        <button
          id="close-drawer-btn"
          onClick={onClose}
          className="p-2 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Drawer Tabs Selection */}
      <div className="flex border-b border-neutral-800 bg-neutral-950/40 text-xs text-center font-bold tracking-widest uppercase">
        <button
          id="tab-view-cart"
          onClick={() => setActiveTab("cart")}
          className={`flex-1 py-3 border-b-2 transition-all ${
            activeTab === "cart"
              ? "border-amber-500 text-amber-300 bg-amber-500/5 font-extrabold"
              : "border-transparent text-neutral-400 hover:text-white"
          }`}
        >
          Active Cart ({cart.length})
        </button>
        <button
          id="tab-view-track"
          onClick={() => setActiveTab("track")}
          className={`flex-1 py-3 border-b-2 transition-all ${
            activeTab === "track"
              ? "border-amber-500 text-amber-300 bg-amber-500/5 font-extrabold"
              : "border-transparent text-neutral-400 hover:text-white"
          }`}
        >
          Live Tracking ({orders.length})
        </button>
      </div>

      {/* Drawer Scrollable Content Pane */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6" id="drawer-body-scrollable">
        
        {/* Tab 1: Cartesian food list & checkout form */}
        {activeTab === "cart" && (
          <div className="space-y-6">
            {cart.length > 0 ? (
              <>
                {/* Cart Food Items Cards */}
                <div className="space-y-3" id="cart-items-stack">
                  {cart.map(({ item, quantity }) => (
                    <div
                      key={item.id}
                      id={`cart-item-card-${item.id}`}
                      className="bg-neutral-950/50 p-4 border border-neutral-800/80 rounded-lg flex gap-3 items-center"
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 rounded object-cover flex-shrink-0"
                          referrerPolicy="no-referrer"
                        />
                      )}
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          {/* Veg color state indicator */}
                          <span className={`w-2 h-2 rounded-full ${item.isVeg ? "bg-green-500" : "bg-red-500"}`} />
                          <h4 className="text-xs font-semibold text-neutral-200 truncate uppercase">
                            {item.name}
                          </h4>
                        </div>
                        <p className="text-xs text-amber-400 font-mono font-bold">
                          ₹{item.price} <span className="text-neutral-500 font-sans font-normal">x {quantity}</span>
                        </p>
                      </div>

                      {/* Micro increments */}
                      <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-full p-1 shadow-sm">
                        <button
                          id={`drawer-minus-${item.id}`}
                          onClick={() => onUpdateCartQuantity(item, quantity - 1)}
                          className="p-1 rounded-full text-amber-300 hover:bg-neutral-800 transition"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-neutral-200">
                          {quantity}
                        </span>
                        <button
                          id={`drawer-plus-${item.id}`}
                          onClick={() => onUpdateCartQuantity(item, quantity + 1)}
                          className="p-1 rounded-full text-amber-300 hover:bg-neutral-800 transition"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Free shipping banner tier indicator */}
                {subtotal < 1500 ? (
                  <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-[10px] text-amber-300 rounded-md font-mono flex items-center justify-between uppercase tracking-wider">
                    <span>Add <strong>₹{(1500 - subtotal)}</strong> more for FREE delivery</span>
                    <Gift className="w-4 h-4 text-amber-400 animate-bounce" />
                  </div>
                ) : (
                  <div className="p-3 bg-green-500/15 border border-green-500/25 text-[10px] text-green-300 rounded-md font-mono uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> COMPLIMENTARY VALET DELIVERY APPLIED!
                  </div>
                )}

                {/* Checkout Fields Form */}
                <form onSubmit={handleCheckout} className="border-t border-neutral-800 pt-5 space-y-4" id="checkout-form">
                  <h3 className="font-serif text-xs font-bold text-amber-200 tracking-wider uppercase mb-1">
                    Delivery Address
                  </h3>
                  
                  {errorMsg && (
                    <div className="p-2 bg-red-900/15 border border-red-500/20 rounded text-[11px] text-red-300 leading-normal">
                      ❌ {errorMsg}
                    </div>
                  )}

                  <div className="space-y-3">
                    <input
                      id="order-cust-name"
                      type="text"
                      placeholder="Receiver's Name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-neutral-950/80 text-neutral-100 placeholder-neutral-500 border border-neutral-800 text-xs px-3 py-2.5 rounded focus:outline-none focus:border-amber-500"
                    />
                    <input
                      id="order-cust-phone"
                      type="tel"
                      placeholder="Telephone Contact Number"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-neutral-950/80 text-neutral-100 placeholder-neutral-500 border border-neutral-800 text-xs px-3 py-2.5 rounded focus:outline-none focus:border-amber-500"
                    />
                    <textarea
                      id="order-cust-address"
                      rows={2}
                      placeholder="Street, Block No, City Landmark (New Delhi Only)"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-neutral-950/80 text-neutral-100 placeholder-neutral-500 border border-neutral-800 text-xs p-3 rounded focus:outline-none focus:border-amber-500 resize-none"
                    />
                    <textarea
                      id="order-cust-notes"
                      rows={1}
                      placeholder="Add Chef instruction (e.g., 'Make it spicy', 'Non-contact delivery')"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-neutral-950/80 text-neutral-100 placeholder-neutral-500 border border-neutral-800 text-xs p-3 rounded focus:outline-none focus:border-amber-500 resize-none"
                    />
                  </div>

                  {/* Financial Bill invoice layout */}
                  <div className="bg-neutral-950/40 p-4 border border-neutral-800/60 rounded-lg space-y-2.5 text-xs font-mono" id="invoice-details">
                    <div className="flex justify-between text-neutral-400">
                      <span>Food Subtotal:</span>
                      <span>₹{subtotal.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between text-neutral-400">
                      <span>Eco Packaging Charge:</span>
                      <span>₹{packagingCharge}</span>
                    </div>
                    <div className="flex justify-between text-neutral-400">
                      <span>GST (18% fine-dining tax fee):</span>
                      <span>₹{taxes.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between text-neutral-400">
                      <span>Express Delivery Fee:</span>
                      <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
                    </div>
                    <div className="border-t border-dashed border-neutral-800 my-2 pt-2 flex justify-between font-bold text-sm text-amber-300">
                      <span>Total Amount Pay:</span>
                      <span>₹{total.toLocaleString("en-IN")}</span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    id="place-order-submit"
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-[#8C1D24] to-[#72151B] hover:from-[#72151B] hover:to-[#5c0f13] text-white font-serif text-xs font-extrabold tracking-[0.25em] uppercase rounded shadow-lg transition active:scale-98"
                  >
                    PLACE DELIVERY ORDER
                  </button>
                </form>
              </>
            ) : (
              <div id="cart-clean-empty" className="text-center py-20 bg-neutral-950/20 rounded-xl border border-neutral-850">
                <ShoppingBag className="w-12 h-12 text-neutral-700 mx-auto mb-4" />
                <h3 className="font-serif text-sm font-bold text-amber-300 uppercase tracking-widest">Cart is empty</h3>
                <p className="text-xs text-neutral-500 mt-1 max-w-[200px] mx-auto leading-normal">
                  Add clay tandoori sizzlers, Awadhi biryanis, or rich curries in the menu to trigger checkout.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Track Food submissions */}
        {activeTab === "track" && (
          <div className="space-y-6">
            {orders.length > 0 ? (
              <div className="space-y-5" id="order-tracking-stack">
                <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-widest border-b border-neutral-800 pb-2 mb-3">
                  Delivering Your Gourmet Order
                </h3>
                
                {orders.map((ord, idx) => {
                  return (
                    <div
                      key={ord.id}
                      id={`order-status-card-${ord.id}`}
                      className="bg-neutral-950/70 p-5 rounded-lg border border-neutral-800 space-y-4"
                    >
                      <div className="flex justify-between items-center border-b border-neutral-850 pb-2.5">
                        <div>
                          <span className="text-[10px] text-amber-400 font-mono font-bold tracking-wider">{ord.id}</span>
                          <p className="text-[9px] text-neutral-500 font-semibold">{ord.date}</p>
                        </div>
                        <span className="text-[10px] font-sans font-extrabold px-2.5 py-1 rounded bg-[#E2B76D]/15 text-[#E2B76D] border border-[#E2B76D]/20 uppercase tracking-widest">
                          {ord.status}
                        </span>
                      </div>

                      {/* Interactive Visual Timeline tracker */}
                      <div className="relative pt-4 pb-2" id="delivery-tracking-timeline">
                        {/* Connecting track line */}
                        <div className="absolute top-[32px] left-[15px] right-[15px] h-1.5 bg-neutral-800 rounded-full" />
                        
                        {/* Dynamic Progress Fill based on order status helper */}
                        <div
                          className="absolute top-[31.5px] left-[15px] h-1.5 bg-amber-500 rounded-full transition-all duration-1000"
                          style={{
                            width:
                              ord.status === "Received" ? "10%" :
                              ord.status === "Preparing" ? "40%" :
                              ord.status === "Out for Delivery" ? "75%" : "100%"
                          }}
                        />

                        {/* Four Status Points */}
                        <div className="flex justify-between relative z-10 text-center">
                          {/* Received */}
                          <div className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-sans text-xs font-black shadow-md ${
                              ["Received", "Preparing", "Out for Delivery", "Delivered"].includes(ord.status)
                                ? "bg-amber-500 border-amber-600 text-neutral-950"
                                : "bg-neutral-900 border-neutral-800 text-neutral-500"
                            }`}>
                              1
                            </div>
                            <span className="text-[8px] uppercase tracking-wider font-bold mt-2 text-neutral-300">Received</span>
                          </div>

                          {/* Preparing */}
                          <div className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-sans text-xs font-black shadow-md ${
                              ["Preparing", "Out for Delivery", "Delivered"].includes(ord.status)
                                ? "bg-amber-500 border-amber-600 text-neutral-950 animate-pulse"
                                : "bg-neutral-900 border-neutral-800 text-neutral-500"
                            }`}>
                              2
                            </div>
                            <span className="text-[8px] uppercase tracking-wider font-bold mt-2 text-neutral-300">Preparing</span>
                          </div>

                          {/* Out for Delivery */}
                          <div className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-sans text-xs font-black shadow-md ${
                              ["Out for Delivery", "Delivered"].includes(ord.status)
                                ? "bg-amber-500 border-amber-600 text-neutral-950"
                                : "bg-neutral-900 border-neutral-800 text-neutral-500"
                            }`}>
                              3
                            </div>
                            <span className="text-[8px] uppercase tracking-wider font-bold mt-2 text-neutral-300">On Way</span>
                          </div>

                          {/* Delivered */}
                          <div className="flex flex-col items-center">
                            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-sans text-xs font-black shadow-md ${
                              ord.status === "Delivered"
                                ? "bg-green-500 border-green-600 text-white"
                                : "bg-neutral-900 border-neutral-800 text-neutral-500"
                            }`}>
                              ✓
                            </div>
                            <span className="text-[8px] uppercase tracking-wider font-bold mt-2 text-neutral-300">Arrived</span>
                          </div>
                        </div>
                      </div>

                      {/* Items summaries */}
                      <div className="border-t border-neutral-850 pt-2.5 text-[11px] text-neutral-400 font-mono space-y-1">
                        <div>
                          <strong>Food Items:</strong>
                          <ul className="list-disc pl-4 mt-1 font-sans text-xs space-y-1 text-neutral-300">
                            {ord.items.map((cartit) => (
                              <li key={cartit.item.id}>
                                {cartit.item.name} <span className="text-neutral-500 font-mono">x{cartit.quantity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex items-center gap-1 mt-2.5 font-sans text-xs text-neutral-400">
                          <MapPin className="w-3.5 h-3.5 text-amber-500" />
                          <p className="truncate"><strong>Deliver To:</strong> {ord.address}</p>
                        </div>
                        <div className="pt-2 flex justify-between font-bold text-amber-200 border-t border-neutral-850">
                          <span>Total Amount Paid:</span>
                          <span>₹{ord.total.toLocaleString("en-IN")}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div id="tracking-clean-empty" className="text-center py-20 bg-neutral-950/20 rounded-xl border border-neutral-850">
                <Truck className="w-12 h-12 text-neutral-700 mx-auto mb-4" />
                <h3 className="font-serif text-sm font-bold text-amber-300 uppercase tracking-widest">No Active Orders</h3>
                <p className="text-xs text-neutral-500 mt-1 max-w-[200px] mx-auto leading-normal">
                  Submit a delivery order form from the active cart tab to start real-time tracking.
                </p>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Drawer absolute footer */}
      <div className="p-4 bg-neutral-950/90 border-t border-neutral-800 text-center text-[10px] text-neutral-500 uppercase tracking-widest">
        <span>The Clay Oven Finest Delivery System</span>
      </div>
    </div>
  );
}
