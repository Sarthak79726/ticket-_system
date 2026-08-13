import React, { useState, useEffect } from 'react';
import { Ticket, Calendar, Shield, Sparkles, MapPin, Award, CheckCircle2, ChevronRight, Play } from 'lucide-react';

export default function HeroSection({ onOpenBookingModal }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: "/assets/hindubhushan_statue.jpg",
      tagline: "World's Grandest Tribute to Maratha Valor",
      title: "180-FT STATUE OF HINDUBHUSHAN",
      subtitle: "Dharmaveer Chhatrapati Sambhaji Maharaj Memorial • Moshi, Pune",
      description: "Experience the monumental 180-foot bronze marvel standing tall at Shambhu Srishti, Moshi, designed by legendary sculptor Ram Sutar."
    },
    {
      image: "/assets/shivaji_sambhaji_maharaj.jpg",
      tagline: "Unconquered Legacy & Regal History",
      title: "HERITAGE OF CHHATRAPATI SAMBHAJI MAHARAJ",
      subtitle: "140 Victorious Battles • Author of Budhabhushanam",
      description: "Step inside 12 thematic museum galleries showcasing Maratha bravery, rare weaponry, royal seals, and ancient manuscripts."
    },
    {
      image: "/assets/light_sound_laser_show.jpg",
      tagline: "Spectacular Evening Entertainment",
      title: "3D LASER PROJECTION & SOUND SPECTACLE",
      subtitle: "Daily Shows at 07:15 PM & 08:15 PM • Open-Air Amphitheatre",
      description: "Witness the 180ft monument illuminated in vivid 3D lasers, synchronized water fountains, and Maratha dhol-tasha symphonies."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0b1325] text-white">
      
      {/* Background Slideshow Overlay */}
      {heroSlides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center filter brightness-[0.45] contrast-[1.1]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1325] via-[#0b1325]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1325]/90 via-transparent to-[#0b1325]/60" />
        </div>
      ))}

      {/* Decorative Maharashtrian Saffron Glow Floating Spheres */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 py-20 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Content */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600/90 to-amber-600/90 px-4 py-2 rounded-full border border-amber-400/30 text-xs md:text-sm font-semibold shadow-lg shadow-orange-600/30 animate-pulse">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{heroSlides[currentSlide].tagline}</span>
            </div>

            {/* Devanagari Slogan */}
            <div className="devanagari-title text-amber-400 text-lg md:text-2xl tracking-widest font-bold">
              ॥ धर्मवीर छत्रपती संभाजी महाराज स्मारक ॥
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white drop-shadow-md">
              {heroSlides[currentSlide].title}
            </h1>

            <p className="text-amber-300 text-base md:text-xl font-medium flex items-center gap-2">
              <MapPin className="w-5 h-5 text-orange-400 shrink-0" />
              <span>{heroSlides[currentSlide].subtitle}</span>
            </p>

            <p className="text-slate-300 text-sm md:text-base max-w-2xl leading-relaxed">
              {heroSlides[currentSlide].description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onOpenBookingModal}
                className="btn-saffron text-base px-8 py-4 rounded-xl font-bold tracking-wide shadow-2xl shadow-orange-600/50 hover:scale-105 transition-transform flex items-center gap-3"
              >
                <Ticket className="w-5 h-5" />
                <span>BOOK TICKETS NOW</span>
                <ChevronRight className="w-5 h-5" />
              </button>

              <a
                href="#attractions"
                className="bg-slate-800/80 hover:bg-slate-700/90 text-slate-100 border border-amber-500/30 px-6 py-4 rounded-xl font-semibold text-sm transition-all backdrop-blur-md flex items-center gap-2"
              >
                <Play className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span>Explore Attractions</span>
              </a>
            </div>

            {/* Feature Badges */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 text-slate-300 text-xs font-medium border-t border-slate-700/60 max-w-xl">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Instant E-Ticket & QR</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>90% Refund Policy</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>PCMC Official Booking</span>
              </div>
            </div>

          </div>

          {/* Quick Booking Search Box Widget */}
          <div className="lg:col-span-4">
            <div className="bg-[#142038]/90 backdrop-blur-xl border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-5">
              <div className="border-b border-amber-900/40 pb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-amber-400" />
                    <span>Quick Slot Availability</span>
                  </h3>
                  <p className="text-xs text-slate-400">Select date to view open entry slots</p>
                </div>
                <span className="saffron-badge text-[10px]">PCMC Live</span>
              </div>

              {/* Date Input */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-300 font-semibold uppercase tracking-wider">Visiting Date</label>
                <input
                  type="date"
                  defaultValue={new Date().toISOString().split('T')[0]}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-[#0b1325] border border-amber-500/40 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 font-medium"
                />
              </div>

              {/* Ticket Category Quick Selection */}
              <div className="space-y-1.5">
                <label className="text-xs text-slate-300 font-semibold uppercase tracking-wider">Package Category</label>
                <select className="w-full bg-[#0b1325] border border-amber-500/40 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 font-medium">
                  <option value="standard">Standard Monument Entry (₹50)</option>
                  <option value="vip">VIP Express Elevator Pass (₹150)</option>
                  <option value="combo">Royal All-Access Combo Pass (₹220)</option>
                </select>
              </div>

              {/* Visitor Count Quick Input */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-300 font-semibold">Adults (₹50)</label>
                  <input
                    type="number"
                    min="1"
                    defaultValue="2"
                    className="w-full bg-[#0b1325] border border-amber-500/40 rounded-xl px-3 py-2.5 text-sm text-white text-center font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-300 font-semibold">Children (₹25)</label>
                  <input
                    type="number"
                    min="0"
                    defaultValue="0"
                    className="w-full bg-[#0b1325] border border-amber-500/40 rounded-xl px-3 py-2.5 text-sm text-white text-center font-bold"
                  />
                </div>
              </div>

              {/* Action */}
              <button
                onClick={onOpenBookingModal}
                className="w-full btn-saffron py-3.5 rounded-xl font-bold tracking-wide shadow-lg flex items-center justify-center gap-2 text-sm"
              >
                <Ticket className="w-4 h-4" />
                <span>CHECK SLOTS & BOOK NOW</span>
              </button>

              <div className="text-center">
                <p className="text-[11px] text-amber-300/80">
                  ⚡ 420+ slots remaining for today!
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Quick Highlights Stats Footer Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#142038]/80 backdrop-blur-md border border-amber-500/20 rounded-2xl p-6 shadow-xl">
          <div className="text-center border-r border-slate-700/50 last:border-0 px-2">
            <h4 className="text-2xl md:text-3xl font-extrabold text-amber-400">180 Feet</h4>
            <p className="text-xs text-slate-300 font-medium mt-1">Colossal Monument Height</p>
          </div>
          <div className="text-center border-r border-slate-700/50 last:border-0 px-2">
            <h4 className="text-2xl md:text-3xl font-extrabold text-orange-400">45 Acres</h4>
            <p className="text-xs text-slate-300 font-medium mt-1">Shambhu Srishti Complex</p>
          </div>
          <div className="text-center border-r border-slate-700/50 last:border-0 px-2">
            <h4 className="text-2xl md:text-3xl font-extrabold text-amber-400">140 Battles</h4>
            <p className="text-xs text-slate-300 font-medium mt-1">Unconquered Hero Legacy</p>
          </div>
          <div className="text-center px-2">
            <h4 className="text-2xl md:text-3xl font-extrabold text-orange-400">2,500 Seats</h4>
            <p className="text-xs text-slate-300 font-medium mt-1">Laser Amphitheatre Capacity</p>
          </div>
        </div>

      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === currentSlide ? 'w-8 bg-amber-400' : 'w-2 bg-slate-600 hover:bg-slate-400'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
