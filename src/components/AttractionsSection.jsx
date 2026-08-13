import React, { useState } from 'react';
import { attractionsData } from '../data/attractionsData';
import { Ticket, Clock, Sparkles, CheckCircle2, ChevronRight, Info, Eye } from 'lucide-react';

export default function AttractionsSection({ onOpenBookingModal }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedAttraction, setSelectedAttraction] = useState(null);

  const categories = ['All', 'Monument', 'Museum & Gallery', 'Show', 'VR & Hologram', 'Heritage Garden', 'Outdoor Park'];

  const filteredAttractions = activeFilter === 'All' 
    ? attractionsData 
    : attractionsData.filter(item => item.category === activeFilter);

  return (
    <section id="attractions" className="section-padding bg-[#0b1325] text-white relative">
      
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-orange-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="space-y-10 max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 saffron-badge text-xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Discover Shambhu Srishti</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Key <span className="gold-gradient-text">Attractions & Experiences</span>
          </h2>
          <p className="text-slate-300 text-sm md:text-base">
            Explore world-class galleries, 3D laser spectacles, VR battle simulators, and lush heritage fort replicas.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold transition-all ${
                activeFilter === cat
                  ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-lg shadow-orange-600/30'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Attractions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAttractions.map((attraction) => (
            <div
              key={attraction.id}
              className="dark-card overflow-hidden group flex flex-col justify-between border border-amber-500/20 hover:border-orange-500 transition-all duration-300 shadow-xl"
            >
              <div>
                {/* Image Header */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={attraction.image}
                    alt={attraction.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 filter brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142038] via-transparent to-transparent" />
                  
                  {/* Category Pill */}
                  <span className="absolute top-3 left-3 bg-[#0b1325]/90 backdrop-blur-md border border-amber-500/40 text-amber-400 text-[11px] font-bold px-3 py-1 rounded-full">
                    {attraction.category}
                  </span>

                  {/* Timing Pill */}
                  <span className="absolute bottom-3 left-3 bg-black/75 text-slate-200 text-xs px-2.5 py-1 rounded-lg flex items-center gap-1 backdrop-blur-sm">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{attraction.duration}</span>
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                    {attraction.title}
                  </h3>
                  <p className="text-slate-300 text-xs leading-relaxed">
                    {attraction.shortDesc}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="pt-2 space-y-1.5 border-t border-slate-700/50">
                    {attraction.highlights.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 pt-0 flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedAttraction(attraction)}
                  className="text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1 py-2"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Details</span>
                </button>

                <button
                  onClick={onOpenBookingModal}
                  className="btn-saffron text-xs px-4 py-2.5 rounded-lg font-bold flex items-center gap-1.5"
                >
                  <Ticket className="w-3.5 h-3.5" />
                  <span>Book Slot</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Attraction Details Popup Modal */}
      {selectedAttraction && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#142038] border border-amber-500/40 text-white rounded-2xl max-w-2xl w-full p-6 space-y-5 overflow-y-auto max-h-[90vh] animate-in zoom-in-95 duration-200">
            
            <div className="relative h-60 rounded-xl overflow-hidden">
              <img
                src={selectedAttraction.image}
                alt={selectedAttraction.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#142038] via-transparent to-transparent" />
              <button
                onClick={() => setSelectedAttraction(null)}
                className="absolute top-3 right-3 bg-black/70 text-slate-300 hover:text-white rounded-full p-2"
              >
                ✕
              </button>
              <h3 className="absolute bottom-4 left-4 text-2xl font-black text-amber-400">
                {selectedAttraction.title}
              </h3>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-4 text-xs text-amber-300 font-medium">
                <span>Category: {selectedAttraction.category}</span>
                <span>•</span>
                <span>Timings: {selectedAttraction.timings}</span>
                <span>•</span>
                <span>Pricing: {selectedAttraction.pricing}</span>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed">
                {selectedAttraction.fullDesc}
              </p>

              <div className="bg-[#0b1325] p-4 rounded-xl border border-amber-500/20 space-y-2">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">Key Highlights:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedAttraction.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setSelectedAttraction(null)}
                className="px-4 py-2.5 rounded-xl text-xs text-slate-300 hover:bg-slate-800"
              >
                Close
              </button>

              <button
                onClick={() => {
                  setSelectedAttraction(null);
                  onOpenBookingModal();
                }}
                className="btn-saffron text-xs px-6 py-2.5 rounded-xl font-bold flex items-center gap-2"
              >
                <Ticket className="w-4 h-4" />
                <span>Book Tickets Now</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
