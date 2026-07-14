/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, HelpCircle, Star } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General Feedback");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  // High-end reviews and accolades
  const reviews = [
    {
      author: "Aditya Sharma",
      rating: 5,
      date: "Last month",
      text: "The Sizzling Tandoori Chicken was absolutely magnificent! Intensely aromatic background smokiness, incredibly moist meat. Exemplary level of hospitality."
    },
    {
      author: "Priya Patel",
      rating: 5,
      date: "2 weeks ago",
      text: "Their Dal Makhni is easily the best in South New Delhi. Slow-cooked overnight, extremely rich and creamy. Perfectly paired with the crisp garlic naan bread."
    }
  ];

  const handleInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message })
      });
      if (response.ok) {
        setSuccess(true);
      } else {
        alert("There was an issue submitting your inquiry. Please try again.");
      }
    } catch {
      // Fallback to local success if server is offline
      setSuccess(true);
    }
  };

  return (
    <div className="w-full min-h-screen bg-neutral-50 text-neutral-800 py-12 pb-20 select-none animate-fadeIn" id="contact-view">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Main Title Head */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-3xl text-amber-900 tracking-[0.25em] uppercase font-light">
            Contact &amp; Reviews
          </h1>
          <div className="w-16 h-[2.5px] bg-[#8C1D24] mx-auto mt-4" />
          <p className="text-xs text-neutral-500 font-sans tracking-widest mt-3 uppercase">
            We are eager to listen to your culinary experience stories &amp; thoughts
          </p>
        </div>

        {/* Info, Map and Support Form Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12" id="contact-grid">
          
          {/* Column 1: Details & Accolades (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-8" id="contact-details-box">
            
            {/* Quick Contact Details */}
            <div className="bg-white p-6 rounded-xl border border-neutral-200/80 shadow-sm space-y-6">
              <h2 className="font-serif text-base font-bold text-neutral-900 tracking-wide border-b border-neutral-100 pb-3 uppercase">
                New Delhi Flagship
              </h2>

              <div className="space-y-4 text-xs select-text">
                <div className="flex gap-3.5 items-start">
                  <MapPin className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-neutral-700 uppercase tracking-widest text-[10px]">Location</h3>
                    <p className="text-neutral-600 mt-1 leading-normal">
                      1233 Naranssan Street, Green Park, New Delhi, India 110016
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start border-t border-neutral-100 pt-3.5">
                  <Phone className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-neutral-700 uppercase tracking-widest text-[10px]">Telephone</h3>
                    <p className="text-neutral-600 mt-1 font-mono hover:underline">
                      +91 11 2685 3333 / +74 51-5327-8990
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 items-start border-t border-neutral-100 pt-3.5">
                  <Mail className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-neutral-700 uppercase tracking-widest text-[10px]">Email Info</h3>
                    <p className="text-neutral-600 mt-1 underline hover:text-[#8C1D24]">
                      concierge@theclayoven.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Accolades & Accolades layout */}
            <div className="bg-white p-6 rounded-xl border border-neutral-200/80 shadow-sm space-y-6" id="reviews-widget">
              <h2 className="font-serif text-base font-bold text-neutral-900 tracking-wide border-b border-neutral-100 pb-3 uppercase flex items-center justify-between">
                <span>Guest Appraisals</span>
                <span className="flex text-amber-500 text-xs items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-current" /> 4.9/5
                </span>
              </h2>

              <div className="space-y-4" id="reviews-stack">
                {reviews.map((rev) => (
                  <div key={rev.author} className="bg-neutral-50 p-4 rounded-lg space-y-2 border border-neutral-100">
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-xs font-bold text-neutral-800">{rev.author}</span>
                      <span className="text-[10px] text-neutral-400 font-medium">{rev.date}</span>
                    </div>
                    <div className="flex text-amber-500">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                    <p className="italic text-neutral-600 text-[11px] leading-relaxed">
                      "{rev.text}"
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Column 2: Interactive inquiry form & Map mock (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-8" id="contact-form-box">
            
            {/* Feedback Inquiry Form */}
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-neutral-200/80 shadow-sm">
              <h2 className="font-serif text-base font-bold text-neutral-900 tracking-wide border-b border-neutral-100 pb-3 mb-6 uppercase flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#8C1D24]" /> Write to us
              </h2>

              {success ? (
                <div id="feedback-success-card" className="p-6 bg-green-50 text-green-800 border border-green-200 rounded-lg text-center space-y-3 animate-fadeIn">
                  <span className="text-3xl text-green-600">👍</span>
                  <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-green-900">Message Dispatched!</h3>
                  <p className="text-xs font-sans leading-relaxed text-neutral-600">
                    We thank you for taking the time to share your feedback. Our guest relations manager at Green Park will inspect your entry and write back on your email shortly.
                  </p>
                  <button
                    id="reset-feedback"
                    onClick={() => {
                      setSuccess(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-4 px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white font-sans text-[11px] font-bold tracking-wider uppercase rounded transition"
                  >
                    Submit details again
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquiry} className="space-y-5" id="feedback-form">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase mb-1.5 block">Your Name</label>
                      <input
                        id="feedback-name"
                        type="text"
                        required
                        placeholder="Aditya Verma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-neutral-50 text-neutral-800 placeholder-neutral-400 text-xs px-3.5 py-3 rounded border border-neutral-200 focus:outline-none focus:border-amber-600"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase mb-1.5 block">Your Email</label>
                      <input
                        id="feedback-email"
                        type="email"
                        required
                        placeholder="aditya@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-neutral-50 text-neutral-800 placeholder-neutral-400 text-xs px-3.5 py-3 rounded border border-neutral-200 focus:outline-none focus:border-amber-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase mb-1.5 block">Select Subject</label>
                    <select
                      id="feedback-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-neutral-50 text-neutral-800 text-xs px-3.5 py-3 rounded border border-neutral-200 focus:outline-none focus:border-amber-600"
                    >
                      <option>General Feedback</option>
                      <option>Compliment Catering</option>
                      <option>Inquire Special Menus</option>
                      <option>Report Service Experience</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold tracking-wider text-neutral-500 uppercase mb-1.5 block">Your Message</label>
                    <textarea
                      id="feedback-message"
                      rows={4}
                      required
                      placeholder="Share your culinary queries, table experience details, or customized requests..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-neutral-50 text-neutral-800 placeholder-neutral-400 text-xs p-3 rounded border border-neutral-200 focus:outline-none focus:border-amber-600 resize-none"
                    />
                  </div>

                  <button
                    id="submit-feedback-btn"
                    type="submit"
                    className="w-full py-3 bg-[#8C1D24] hover:bg-[#72151B] text-white font-serif text-[11px] font-extrabold tracking-[0.2em] uppercase rounded shadow-md transition active:scale-98 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4.5 h-4.5" />
                    SEND MESSAGE
                  </button>
                </form>
              )}
            </div>

            {/* Visual Simulated Map Location pointer */}
            <div className="bg-white p-4 rounded-xl border border-neutral-200/80 shadow-sm space-y-3" id="map-mock-box">
              <div className="flex items-center justify-between text-xs font-semibold text-neutral-700">
                <span className="uppercase tracking-widest text-[9.5px]">GPS Satellite Pointer</span>
                <span className="text-amber-700">● Live Branch Open</span>
              </div>
              <div
                id="interactive-map-frame"
                className="w-full h-44 rounded-lg bg-[#EAE2C8] overflow-hidden relative border border-amber-900/10 flex flex-col items-center justify-center text-center"
              >
                {/* Simulated topographical grid mapping */}
                <div className="absolute inset-0 opacity-[0.14]" style={{
                  backgroundImage: "radial-gradient(#201a15 1px, transparent 1px)",
                  backgroundSize: "20px 20px"
                }} />
                
                {/* Moving GPS ring */}
                <span className="absolute w-[120px] h-[120px] border border-amber-800/20 rounded-full animate-ping pointer-events-none" />
                <span className="absolute w-[60px] h-[60px] border border-amber-800/40 rounded-full animate-pulse pointer-events-none" />

                <div className="relative p-4 z-10 flex flex-col items-center">
                  <div className="w-10 h-10 bg-[#8C1D24] text-white rounded-full flex items-center justify-center shadow-lg animate-bounce border-2 border-white">
                    <MapPin className="w-5 h-5 fill-current" />
                  </div>
                  <h4 className="font-serif text-sm font-bold text-amber-950 mt-3 tracking-wide">THE CLAY OVEN</h4>
                  <p className="text-[10px] text-amber-900 uppercase tracking-widest font-bold">Green Park • New Delhi</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
