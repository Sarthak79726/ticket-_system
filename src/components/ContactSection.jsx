import React, { useState } from 'react';
import { MapPin, PhoneCall, Mail, Clock, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { addUserQuery } from '../data/mockQueryDatabase';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Visitor Query');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addUserQuery({
      name,
      phone,
      email,
      category: subject,
      subject,
      message
    });
    setSubmitted(true);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <section id="contact" className="section-padding bg-[#0b1325] text-white relative">
      <div className="space-y-10 max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 saffron-badge text-xs uppercase tracking-wider">
            <PhoneCall className="w-3.5 h-3.5" />
            <span>PCMC Memorial Helpline</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Contact & <span className="gold-gradient-text">Location Info</span>
          </h2>
          <p className="text-slate-300 text-sm md:text-base">
            Reach out to our visitor support desk or visit Shambhu Srishti Memorial Park in Moshi, Pune.
          </p>
        </div>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Info Card */}
          <div className="lg:col-span-5 dark-card p-6 md:p-8 border border-amber-500/30 space-y-6">
            <h3 className="text-xl font-extrabold text-amber-400 border-b border-slate-700 pb-3">
              Official Administration Desk
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-orange-600/20 text-orange-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <strong className="block text-white font-bold">Venue Address</strong>
                  <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                    Shambhu Srishti Memorial Park, Borhadewadi, Moshi, Pimpri-Chinchwad (PCMC), Pune, Maharashtra - 412105
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-amber-500/20 text-amber-400 shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <strong className="block text-white font-bold">Helpline & Booking Inquiry</strong>
                  <p className="text-xs text-amber-300 mt-0.5 font-semibold">+91 20 2712 3456 / +91 20 2712 3457</p>
                  <p className="text-[11px] text-slate-400">Mon - Sat: 09:00 AM to 06:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-orange-600/20 text-orange-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <strong className="block text-white font-bold">Email Support</strong>
                  <p className="text-xs text-slate-300 mt-0.5">support@hindubhushantickets.in</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-amber-500/20 text-amber-400 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <strong className="block text-white font-bold">Visiting Hours</strong>
                  <p className="text-xs text-slate-300 mt-0.5">Tue - Sun: 09:00 AM - 09:00 PM</p>
                  <p className="text-[11px] text-red-400 font-semibold">Closed on Mondays</p>
                </div>
              </div>
            </div>

            {/* Location Map Preview Badge */}
            <div className="p-4 bg-[#0b1325] rounded-xl border border-amber-500/20 text-xs text-slate-300">
              <span className="font-bold text-amber-400 block mb-1">📍 Landmark Directions</span>
              Adjacent to Pune-Nashik Highway (NH60) Spine Road Junction, Moshi, PCMC Pune.
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7 dark-card p-6 md:p-8 border border-amber-500/30 space-y-4">
            <h3 className="text-xl font-extrabold text-white border-b border-slate-700 pb-3">
              Send an Inquiry / Feedback
            </h3>

            {submitted ? (
              <div className="bg-emerald-950/60 border border-emerald-500/40 p-6 rounded-xl text-center space-y-2 animate-in zoom-in-95">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="text-lg font-bold text-white">Thank You for Your Message!</h4>
                <p className="text-xs text-slate-300">
                  Our visitor support team will respond to your query shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aniket Deshmukh"
                      className="w-full bg-[#0b1325] border border-amber-500/30 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-300">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="9876543210"
                      className="w-full bg-[#0b1325] border border-amber-500/30 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aniket@example.com"
                    className="w-full bg-[#0b1325] border border-amber-500/30 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Inquiry Subject</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-[#0b1325] border border-amber-500/30 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="General Visitor Query">General Visitor Query</option>
                    <option value="Ticket Slot Availability">Ticket Slot Availability</option>
                    <option value="Group / Photography Permission">Group / Photography Permission</option>
                    <option value="Wheelchair Assistance Request">Wheelchair Assistance Request</option>
                    <option value="Feedback / Suggestion">Feedback / Suggestion</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-300">Your Message *</label>
                  <textarea
                    rows="3"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your query here..."
                    className="w-full bg-[#0b1325] border border-amber-500/30 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-saffron py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
