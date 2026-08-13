import React from 'react';
import { Award, Shield, BookOpen, Crown, CheckCircle, Sparkles, MapPin } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="section-padding bg-slate-50 relative overflow-hidden">
      
      {/* Background Saffron Watermark Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200/40 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="space-y-12 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 saffron-badge text-xs uppercase tracking-wider">
            <Crown className="w-3.5 h-3.5" />
            <span>Regal Legacy & Honor</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            About <span className="gradient-text">Statue of Hindubhushan</span>
          </h2>
          <p className="devanagari-title text-xl text-orange-700 font-bold">
            ॥ धर्मवीर छत्रपती संभाजी महाराज शंभू सृष्टी स्मारक ॥
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-600 to-amber-500 mx-auto rounded-full mt-2" />
        </div>

        {/* Grid Layout: Image + Historical Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Visual Showcase Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white group">
              <img
                src="/assets/shivaji_sambhaji_maharaj.jpg"
                alt="Chhatrapati Shivaji Maharaj & Sambhaji Maharaj"
                className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              
              {/* Overlay Content */}
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                  <Award className="w-4 h-4" />
                  <span>Sculpted by Padma Bhushan Ram Sutar</span>
                </div>
                <h3 className="text-xl font-bold">The Great Son of Swarajya</h3>
                <p className="text-xs text-slate-200 line-clamp-2">
                  Dharmaveer Chhatrapati Sambhaji Maharaj fought 140 battles without a single defeat, embodying Supreme Valor, Wisdom & Sacrifice.
                </p>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-4 bg-[#0b1325] text-white p-5 rounded-2xl border-2 border-amber-400 shadow-xl hidden sm:block max-w-xs">
              <p className="text-2xl font-black text-amber-400">180 Feet</p>
              <p className="text-xs font-semibold text-slate-200 mt-0.5">Statue (140ft) + Pedestal (40ft)</p>
              <p className="text-[11px] text-amber-300/80 mt-1">Located at Moshi-Borhadewadi, Pune</p>
            </div>
          </div>

          {/* Detailed Narrative */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-base">
              <p className="font-semibold text-slate-900 text-base md:text-lg">
                The <strong className="text-orange-600">Statue of Hindubhushan</strong> is a monumental tribute dedicated to the second Chhatrapati of the Maratha Empire, **Dharmaveer Chhatrapati Sambhaji Maharaj**, located in the **Moshi-Borhadewadi** region of Pimpri-Chinchwad, Pune.
              </p>
              
              <p>
                Conceived by local visionary leaders and built under the direction of the Pimpri-Chinchwad Municipal Corporation (PCMC) and Maharashtra Tourism, the 45-acre **Shambhu Srishti** memorial complex celebrates the invincible spirit of the Maratha king who defended the nation against massive imperial invasions.
              </p>
            </div>

            {/* Key Historical Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              
              <div className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-orange-100 text-orange-600 shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Unconquered General</h4>
                  <p className="text-xs text-slate-600 mt-1">Fought 140 battles with 100% win rate across land and sea.</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-amber-100 text-amber-600 shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Scholar & Scholar King</h4>
                  <p className="text-xs text-slate-600 mt-1">Author of Sanskrit epic 'Budhabhushanam' at age 14.</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-orange-100 text-orange-600 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Masterpiece Architecture</h4>
                  <p className="text-xs text-slate-600 mt-1">Designed by renowned sculptor Padma Bhushan Ram Sutar.</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-amber-100 text-amber-600 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">45-Acre Heritage Park</h4>
                  <p className="text-xs text-slate-600 mt-1">Features museum, 3D VR theatre, and laser show amphitheatre.</p>
                </div>
              </div>

            </div>

            {/* Cultural Banner */}
            <div className="bg-gradient-to-r from-[#0b1325] to-[#172545] p-5 rounded-2xl text-white border border-amber-500/30 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-amber-400 font-semibold uppercase tracking-wider">National Pride of Maharashtra</p>
                <h4 className="text-base font-bold text-slate-100">Plan your spiritual & historical journey today!</h4>
              </div>
              <a
                href="#attractions"
                className="btn-saffron text-xs px-4 py-2.5 rounded-lg font-bold shrink-0"
              >
                View Attractions
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
