/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Reservation } from "../types";
import { MapPin, Phone, Clock, Calendar, Check, Trash2, Sliders, ChevronLeft, ChevronRight } from "lucide-react";

interface ReservationPageProps {
  onAddReservation: (res: Omit<Reservation, "id" | "status" | "createdAt">) => void;
  reservations: Reservation[];
  onCancelReservation: (id: string) => void;
}

export default function ReservationPage({
  onAddReservation,
  reservations,
  onCancelReservation
}: ReservationPageProps) {
  
  // Form states matching mock UI (Image 3)
  const currentYear = 2026;
  const [selectedMonth, setSelectedMonth] = useState(5); // June (0-indexed is 5)
  const [selectedDay, setSelectedDay] = useState<number | null>(10);
  const [selectedTime, setSelectedTime] = useState("7:00 PM");
  const [guestsCount, setGuestsCount] = useState(2);
  const [specialRequests, setSpecialRequests] = useState("");
  
  // Custom user details to finalize booking
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  
  // Success overlay state
  const [bookingSuccess, setBookingSuccess] = useState<Reservation | null>(null);
  const [showError, setShowError] = useState("");

  const timeSlots = [
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
    "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
    "8:00 PM", "8:30 PM"
  ];

  const guestsOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  // Simple Month metadata
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Generate calendar grid for SelectedMonth, SelectedYear (June 2026)
  const daysInMonth = new Date(currentYear, selectedMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, selectedMonth, 1).getDay(); // sun=0, mon=1...

  const calendarDays = [];
  // Fill empty prepending blocks
  for (let i = 0; i < firstDayIndex; i++) {
    calendarDays.push(null);
  }
  // Fill days
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  const handleMonthNext = () => {
    if (selectedMonth < 11) {
      setSelectedMonth(prev => prev + 1);
      setSelectedDay(null);
    }
  };

  const handleMonthPrev = () => {
    // block booking before local time's actual month (June 2026)
    if (selectedMonth > 5) {
      setSelectedMonth(prev => prev - 1);
      setSelectedDay(null);
    }
  };

  const handleBookNow = (e: React.FormEvent) => {
    e.preventDefault();
    setShowError("");

    if (!selectedDay) {
      setShowError("Please select a date from the calendar.");
      return;
    }
    if (!customerName.trim()) {
      setShowError("Please enter your name.");
      return;
    }
    if (!customerEmail.trim()) {
      setShowError("Please enter your email.");
      return;
    }
    if (!customerPhone.trim() || customerPhone.length < 8) {
      setShowError("Please enter a valid phone number.");
      return;
    }

    const formattedDate = `${currentYear}-${String(selectedMonth + 1).padStart(2, "0")}-${String(selectedDay).padStart(2, "0")}`;

    const newRes = {
      name: customerName,
      email: customerEmail,
      phone: customerPhone,
      date: formattedDate,
      time: selectedTime,
      guests: guestsCount,
      specialRequests: specialRequests || undefined
    };

    onAddReservation(newRes);

    // Set success modal details
    const tempRes: Reservation = {
      id: Math.random().toString(36).substr(2, 9),
      ...newRes,
      status: "Confirmed",
      createdAt: new Date().toISOString()
    };
    setBookingSuccess(tempRes);

    // Reset inputs
    setSpecialRequests("");
    setCustomerName("");
    setCustomerEmail("");
    setCustomerPhone("");
  };

  return (
    <div
      className="w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-cover bg-center flex flex-col items-center justify-center relative select-none"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.8)), url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80")`
      }}
      id="reservation-main-bg"
    >
      
      {/* 1. Booking & Info Panel Layer */}
      <div
        id="booking-card-wrapper"
        className="relative w-full max-w-5xl rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-3 z-10"
      >
        {/* LEFT COLUMN: The Interactive Reservation Form */}
        <div className="lg:col-span-2 p-6 sm:p-10 bg-white" id="reservation-form-container">
          <div className="border-b border-neutral-100 pb-5 mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-light tracking-wide text-neutral-800">
                Book Your Table
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Authentic Clay Oven fine dining reservation
              </p>
            </div>
            <Calendar className="w-6 h-6 text-amber-700 hidden sm:block" />
          </div>

          <form onSubmit={handleBookNow} className="space-y-6">
            
            {showError && (
              <div id="booking-error-message" className="p-3 bg-red-50 text-red-700 border-l-4 border-red-500 text-xs font-semibold rounded-md flex items-center gap-2">
                ⚠️ {showError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Custom Month/Date Calendar Grid picker */}
              <div className="flex flex-col">
                <label className="text-xs font-semibold tracking-wider text-neutral-500 uppercase mb-2 block">
                  1. Select Date
                </label>
                <div className="border border-neutral-200 rounded-lg p-3 bg-neutral-50 shadow-inner" id="interactive-calendar">
                  
                  {/* Calendar controller */}
                  <div className="flex items-center justify-between pb-3 border-b border-neutral-100 mb-2">
                    <button
                      type="button"
                      onClick={handleMonthPrev}
                      className="p-1 rounded-full hover:bg-neutral-200 text-neutral-600 disabled:opacity-20 transition-colors"
                      disabled={selectedMonth <= 5}
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="font-serif text-sm font-bold text-neutral-800">
                      {monthNames[selectedMonth]} {currentYear}
                    </span>
                    <button
                      type="button"
                      onClick={handleMonthNext}
                      className="p-1 rounded-full hover:bg-neutral-200 text-neutral-600 disabled:opacity-20 transition-colors"
                      disabled={selectedMonth >= 11}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Calendar main labels */}
                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-neutral-500 uppercase pb-1">
                    <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                  </div>

                  {/* Days grid cell rendering */}
                  <div className="grid grid-cols-7 gap-1 text-center text-xs">
                    {calendarDays.map((day, idx) => {
                      if (day === null) {
                        return <span key={`empty-${idx}`} />;
                      }
                      
                      const isSelected = selectedDay === day;
                      
                      return (
                        <button
                          key={`day-${day}`}
                          type="button"
                          onClick={() => setSelectedDay(day)}
                          className={`w-7 h-7 flex items-center justify-center rounded-full font-semibold font-sans transition-all duration-150 ${
                            isSelected
                              ? "bg-amber-700 text-white shadow-md shadow-amber-900/10 scale-105"
                              : "text-neutral-700 hover:bg-amber-50"
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Time Slots selector matching Image 3 */}
              <div className="flex flex-col">
                <label className="text-xs font-semibold tracking-wider text-neutral-500 uppercase mb-2 block">
                  2. Select Time
                </label>
                <div className="grid grid-cols-2 gap-2" id="time-slots-grid">
                  {timeSlots.map((time) => {
                    const isSelected = selectedTime === time;
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 px-3 text-xs font-sans font-bold text-center border rounded-md transition-all ${
                          isSelected
                            ? "bg-[#654321] border-[#654321] text-white shadow-sm"
                            : "bg-white border-neutral-200 text-neutral-700 hover:border-neutral-300"
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Guests Counter buttons */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold tracking-wider text-neutral-500 uppercase mb-2 block">
                3. Number of Guests
              </label>
              <div className="flex flex-wrap gap-2" id="guests-selector-strip">
                {guestsOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setGuestsCount(opt)}
                    className={`h-9 w-9 text-xs font-medium rounded-md border flex items-center justify-center transition-all ${
                      guestsCount === opt
                        ? "bg-[#8C1D24] text-white border-[#8C1D24] shadow-sm transform scale-105 font-bold"
                        : "bg-white border-neutral-200 text-neutral-700 hover:border-neutral-300"
                    }`}
                  >
                    {opt === 10 ? "10+" : opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Information */}
            <div className="border-t border-dashed border-neutral-200 pt-5 mt-5">
              <label className="text-xs font-semibold tracking-wider text-neutral-500 uppercase mb-3 block">
                4. Your Contact Details
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="contact-details-form">
                <div>
                  <input
                    id="booking-name"
                    type="text"
                    placeholder="Full Name"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-neutral-50 text-neutral-800 placeholder-neutral-400 text-xs px-3 py-2.5 rounded border border-neutral-200 focus:outline-none focus:border-amber-600 transition"
                  />
                </div>
                <div>
                  <input
                    id="booking-email"
                    type="email"
                    placeholder="Email Address"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full bg-neutral-50 text-neutral-800 placeholder-neutral-400 text-xs px-3 py-2.5 rounded border border-neutral-200 focus:outline-none focus:border-amber-600 transition"
                  />
                </div>
                <div>
                  <input
                    id="booking-phone"
                    type="tel"
                    placeholder="Phone Number (e.g. +91...)"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-neutral-50 text-neutral-800 placeholder-neutral-400 text-xs px-3 py-2.5 rounded border border-neutral-200 focus:outline-none focus:border-amber-600 transition"
                  />
                </div>
              </div>
            </div>

            {/* Special Request Optional Text Box */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold tracking-wider text-neutral-500 uppercase mb-2 block animate-fadeIn">
                Special Requests (Optional)
              </label>
              <textarea
                id="booking-requests"
                rows={2}
                placeholder="Special dietary requests, birthday/anniversary setups, or seating preferences..."
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                className="w-full bg-neutral-50 text-neutral-800 placeholder-neutral-400 text-xs p-3 rounded-lg border border-neutral-250 focus:outline-none focus:border-amber-600 resize-none"
              />
            </div>

            {/* Book Now Submit action */}
            <button
              id="confirm-booking-btn"
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-serif text-sm font-bold tracking-[0.25em] uppercase rounded-lg shadow-lg active:scale-98 transition-all transition"
            >
              BOOK NOW
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: Restaurant Info Panel */}
        <div className="p-6 sm:p-8 bg-neutral-50/95 border-l border-neutral-250 flex flex-col justify-between" id="reservation-info-pane">
          <div>
            <h3 className="font-serif text-lg text-neutral-800 tracking-wider uppercase mb-6 pb-2 border-b border-neutral-200">
              Restaurant Info
            </h3>

            <div className="space-y-6" id="info-bullets-stack">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-full bg-amber-100 text-amber-800 flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Address</h4>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                    Green Park, New Delhi, India 110016
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-full bg-amber-100 text-amber-800 flex-shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Phone</h4>
                  <p className="text-xs text-neutral-600 mt-1 font-mono">
                    +91 11 2685 3333
                  </p>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-full bg-amber-100 text-amber-800 flex-shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-700 uppercase tracking-wider">Operating Hours</h4>
                  <p className="text-xs text-neutral-600 mt-1 font-semibold">
                    Mon-Sun: 12:00 PM - 11:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Illustrative Image matching image 3 (copper bowls curry / biryani) */}
          <div className="mt-8 overflow-hidden rounded-lg shadow-sm border border-neutral-200 relative group hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80"
              alt="Authentic Indian Curry"
              className="w-full h-36 object-cover object-center group-hover:scale-105 duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
              <span className="text-[10px] text-amber-200 tracking-widest uppercase font-mono font-bold">
                Taste Of Royal Awadh
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* 2. Success Ticket Modal Dialog (Triggered upon booking finalizing) */}
      {bookingSuccess && (
        <div id="booking-success-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-xl shadow-2xl border border-amber-500/20 max-w-sm w-full p-6 text-center text-neutral-800">
            <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-200 shadow-inner">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>
            
            <h3 className="font-serif text-lg font-bold text-neutral-900 uppercase tracking-widest">
              Booking Confirmed
            </h3>
            <p className="text-[11px] text-neutral-500 uppercase tracking-widest mt-1">
              The Clay Oven • New Delhi
            </p>

            <div className="my-5 p-4 bg-amber-50/50 border border-amber-900/10 rounded-lg text-left text-xs space-y-2">
              <div className="flex justify-between border-b border-amber-900/5 pb-1.5">
                <span className="text-neutral-500 uppercase font-bold text-[9px] tracking-wider">Guest:</span>
                <span className="font-semibold text-neutral-800">{bookingSuccess.name}</span>
              </div>
              <div className="flex justify-between border-b border-amber-900/5 pb-1.5">
                <span className="text-neutral-500 uppercase font-bold text-[9px] tracking-wider">Date:</span>
                <span className="font-semibold text-neutral-800">{bookingSuccess.date}</span>
              </div>
              <div className="flex justify-between border-b border-amber-900/5 pb-1.5">
                <span className="text-neutral-500 uppercase font-bold text-[9px] tracking-wider">Time Slot:</span>
                <span className="font-bold text-[#8C1D24]">{bookingSuccess.time}</span>
              </div>
              <div className="flex justify-between border-b border-amber-900/5 pb-1.5">
                <span className="text-neutral-500 uppercase font-bold text-[9px] tracking-wider">Size:</span>
                <span className="font-semibold text-neutral-800">{bookingSuccess.guests} Guests</span>
              </div>
              {bookingSuccess.specialRequests && (
                <div className="text-left pt-1">
                  <span className="text-neutral-400 font-bold text-[8.5px] uppercase block mb-0.5">Special Requests:</span>
                  <p className="italic text-neutral-600 text-[10px] leading-relaxed">"{bookingSuccess.specialRequests}"</p>
                </div>
              )}
            </div>

            <p className="text-[10px] text-neutral-500 leading-normal mb-6">
              A reservation ticket has been sent to <span className="font-semibold text-amber-950 font-mono">{bookingSuccess.email}</span>. We look forward to hosting you!
            </p>

            <button
              id="close-success-btn"
              onClick={() => setBookingSuccess(null)}
              className="w-full py-2 bg-neutral-900 hover:bg-neutral-800 text-white font-serif text-[11px] font-bold tracking-widest uppercase rounded-sm outline-none transition"
            >
              Close Ticket
            </button>
          </div>
        </div>
      )}

      {/* 3. Existing Bookings / Reservation History panel (A beautiful extra to make the app incredibly functional and professional) */}
      {reservations.length > 0 && (
        <div id="reservations-history-panel" className="relative w-full max-w-5xl mt-8 bg-black/40 backdrop-blur border border-white/10 rounded-xl p-6 text-white z-10 animate-slideUp">
          <h3 className="font-serif text-sm font-bold text-amber-200 tracking-[0.25em] uppercase mb-4 flex items-center gap-2">
            <Check className="w-4 h-4 text-green-500" /> Active System Booking Tickets ({reservations.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reservations.map((res) => (
              <div
                key={res.id}
                id={`booking-history-card-${res.id}`}
                className="bg-neutral-900/90 border border-amber-500/20 rounded-lg p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
                    <span className="font-serif text-xs font-bold text-amber-400 uppercase tracking-widest">{res.name}</span>
                    <span className="font-sans text-[9px] font-bold px-2 py-0.5 rounded-full bg-green-500/10 text-green-400">
                      Confirmed
                    </span>
                  </div>
                  <div className="text-[11px] text-neutral-400 space-y-1 font-sans">
                    <p><strong className="text-neutral-500 font-bold text-[9px] uppercase tracking-wider block">Reservation:</strong> {res.date} • {res.time}</p>
                    <p><strong className="text-neutral-500 font-bold text-[9px] uppercase tracking-wider block">Party Count:</strong> {res.guests} Guests</p>
                    <p><strong className="text-neutral-500 font-bold text-[9px] uppercase tracking-wider block">Phone:</strong> {res.phone}</p>
                  </div>
                </div>
                <button
                  id={`cancel-res-btn-${res.id}`}
                  onClick={() => onCancelReservation(res.id)}
                  className="mt-4 flex items-center justify-center gap-1.5 py-1.5 border border-red-500/20 hover:border-red-500/50 hover:bg-red-500/10 text-red-400 font-sans text-[10px] tracking-wider uppercase rounded-sm transition"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Cancel Reservation
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
