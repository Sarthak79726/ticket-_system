import React, { useState } from 'react';
import { Clock, MapPin, Compass, ShieldCheck, Bus, Train, Navigation, CheckCircle2, Ticket } from 'lucide-react';

export default function PlanMyDaySection({ onOpenBookingModal }) {
  const [activeTab, setActiveTab] = useState('itinerary');

  return (
    <section id="plan-my-day" className="section-padding bg-slate-100 relative">
      <div className="space-y-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 saffron-badge text-xs uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Visitor Guide & Routes</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Plan Your Visit to <span className="gradient-text">Statue of Hindubhushan</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            Custom itineraries, transportation routes, visitor rules, and slot timings for a memorable heritage tour in Moshi, Pune.
          </p>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex items-center justify-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm max-w-2xl mx-auto flex-wrap">
          <button
            onClick={() => setActiveTab('itinerary')}
            className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === 'itinerary'
                ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Suggested Itineraries</span>
          </button>

          <button
            onClick={() => setActiveTab('directions')}
            className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === 'directions'
                ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>How to Reach Moshi</span>
          </button>

          <button
            onClick={() => setActiveTab('rules')}
            className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold transition-all flex items-center gap-2 ${
              activeTab === 'rules'
                ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Rules & Guidelines</span>
          </button>
        </div>

        {/* Tab 1: Suggested Itineraries */}
        {activeTab === 'itinerary' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-300">
            
            {/* Itinerary 1 */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-4 hover:border-orange-500 transition-colors">
              <div className="flex items-center justify-between">
                <span className="bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full">
                  Quick Visit • 2.5 Hours
                </span>
                <Clock className="w-4 h-4 text-orange-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Express Heritage Walk</h3>
              <p className="text-xs text-slate-600">Ideal for travelers seeking a quick monumental visit and viewing platform experience.</p>
              
              <ul className="space-y-2.5 pt-2 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-orange-600 min-w-12">09:30 AM</span>
                  <span>Arrival & Security Check at Maha-Darwaja Gate</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-orange-600 min-w-12">10:00 AM</span>
                  <span>Elevator access to 40-ft Pedestal Viewpoint Gallery</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-orange-600 min-w-12">11:00 AM</span>
                  <span>Quick tour of Shambhu Srishti Museum & Murals</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-orange-600 min-w-12">11:45 AM</span>
                  <span>Souvenir shopping at Maratha Swarajya Bazaar</span>
                </li>
              </ul>
              
              <button
                onClick={onOpenBookingModal}
                className="w-full btn-outline-saffron text-xs py-2.5 justify-center font-bold"
              >
                Book Express Slot
              </button>
            </div>

            {/* Itinerary 2 */}
            <div className="bg-[#0b1325] text-white rounded-2xl p-6 border-2 border-amber-500 shadow-xl space-y-4 relative">
              <span className="absolute -top-3 right-6 saffron-badge text-[10px]">Most Popular</span>
              <div className="flex items-center justify-between">
                <span className="bg-amber-500/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/40">
                  Full Day • 5 Hours
                </span>
                <Clock className="w-4 h-4 text-amber-400" />
              </div>
              <h3 className="text-lg font-bold text-white">Grand Maratha Experience</h3>
              <p className="text-xs text-slate-300">Complete tour including Museum, VR Show, Food Court, and Laser Show.</p>
              
              <ul className="space-y-2.5 pt-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-amber-400 min-w-12">03:30 PM</span>
                  <span>Arrival & Botanical Garden & Fort Replicas Walk</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-amber-400 min-w-12">04:30 PM</span>
                  <span>3D Holographic & VR Battle Simulator Experience</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-amber-400 min-w-12">05:30 PM</span>
                  <span>Traditional Puneri Misal at Swarajya Food Court</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-amber-400 min-w-12">07:15 PM</span>
                  <span>Evening 3D Laser, Sound & Light Spectacle</span>
                </li>
              </ul>

              <button
                onClick={onOpenBookingModal}
                className="w-full btn-saffron text-xs py-2.5 justify-center font-bold"
              >
                Book Royal Combo
              </button>
            </div>

            {/* Itinerary 3 */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md space-y-4 hover:border-orange-500 transition-colors">
              <div className="flex items-center justify-between">
                <span className="bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full">
                  Evening Special • 3 Hours
                </span>
                <Clock className="w-4 h-4 text-orange-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Night Laser & Fountain Tour</h3>
              <p className="text-xs text-slate-600">Tailored for visitors coming specifically for the night illuminated spectacle.</p>
              
              <ul className="space-y-2.5 pt-2 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-orange-600 min-w-12">06:00 PM</span>
                  <span>Evening Arrival & Illuminated Statue Viewpoint</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-orange-600 min-w-12">06:45 PM</span>
                  <span>Seating at Open-Air Amphitheatre</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-orange-600 min-w-12">07:15 PM</span>
                  <span>Grand 3D Laser & Musical Water Fountain Show</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-orange-600 min-w-12">08:15 PM</span>
                  <span>Illuminated Mavla Smarak walk & Departure</span>
                </li>
              </ul>

              <button
                onClick={onOpenBookingModal}
                className="w-full btn-outline-saffron text-xs py-2.5 justify-center font-bold"
              >
                Book Laser Show Slot
              </button>
            </div>

          </div>
        )}

        {/* Tab 2: Directions & How to Reach */}
        {activeTab === 'directions' && (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg space-y-8 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="p-5 rounded-xl bg-orange-50 border border-orange-200 space-y-2">
                <div className="flex items-center gap-2 text-orange-700 font-bold text-sm">
                  <Bus className="w-5 h-5" />
                  <span>By PCMT City Bus</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Regular PCMT buses operate from Pune Station, Swargate, Shivaji Nagar, and Nigdi to Moshi Bus Stand (500m from entrance). Bus numbers 112, 144, 305.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
                <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
                  <Train className="w-5 h-5" />
                  <span>By Pune Metro & Rail</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Take the Pune Metro Purple Line to PCMC Metro Station. Cab / auto available directly from PCMC Metro Station to Moshi (12 min drive).
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-100 border border-slate-300 space-y-2">
                <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
                  <Navigation className="w-5 h-5 text-orange-600" />
                  <span>By Personal Vehicle / Taxi</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Located along Pune-Nashik Highway (NH60) at Borhadewadi, Moshi. Multi-level parking is available for 1,200 cars and 800 bikes.
                </p>
              </div>

            </div>

            <div className="p-6 bg-[#0b1325] text-white rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-amber-400">GPS Address for Navigation</h4>
                <p className="text-xs text-slate-300 mt-1">
                  Shambhu Srishti Memorial Park, Spine Road Corner, Borhadewadi, Moshi, Pimpri-Chinchwad, Pune - 412105
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Moshi+Pune"
                target="_blank"
                rel="noreferrer"
                className="btn-gold text-xs px-5 py-2.5 rounded-lg shrink-0 font-bold"
              >
                Open Google Maps
              </a>
            </div>
          </div>
        )}

        {/* Tab 3: Rules & Visitor Guidelines */}
        {activeTab === 'rules' && (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg space-y-6 animate-in fade-in duration-300">
            <h3 className="text-lg font-bold text-slate-900 border-b pb-3">Visitor Guidelines & Code of Conduct</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700">
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-semibold">Security Screening</strong>
                  <span>All visitors must pass metal detector security check at the entry gate. Valid ID proof is required.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-semibold">Prohibited Items</strong>
                  <span>Alcohol, tobacco, matchboxes, weapons, plastic bags, and outside food items are strictly banned.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-semibold">Lockers & Cloakroom</strong>
                  <span>Safe luggage lockers are available at Entry Gate 1 for ₹20 per bag.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-semibold">Wheelchair Access</strong>
                  <span>Complimentary wheelchairs & electric golf carts are provided for senior citizens and differently-abled visitors.</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
