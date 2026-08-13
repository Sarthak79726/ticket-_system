import React from 'react';
import { MapPin, PhoneCall, Mail, Clock, Ticket, Shield, Sparkles } from 'lucide-react';

export default function Footer({ setActiveTab, onOpenBookingModal }) {
  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    const elem = document.getElementById(tabId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#070d1a] text-white border-t border-amber-900/40 relative overflow-hidden">
      
      {/* Top Saffron Heritage Border */}
      <div className="maratha-top-border"></div>

      <div className="max-w-7xl mx-auto px-4 py-16 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand & Cultural Slogan Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-600 to-amber-500 p-0.5 shadow-lg">
                <div className="w-full h-full bg-[#0b1325] rounded-[10px] flex items-center justify-center border border-amber-400/40">
                  <span className="text-xl font-black text-amber-400 devanagari-title">शं</span>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-black text-white tracking-wide">
                  STATUE OF HINDUBHUSHAN
                </h3>
                <p className="text-xs text-amber-400 font-medium">Shambhu Srishti Memorial • Moshi, Pune</p>
              </div>
            </div>

            <p className="devanagari-title text-amber-400 text-sm font-bold pt-1">
              ॥ छत्रपती संभाजी महाराज स्मारक - जय शिवराय, जय शंभूराजे ॥
            </p>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              The 180-foot grand bronze Statue of Hindubhushan at Shambhu Srishti, Moshi Pune is an initiative of the Pimpri-Chinchwad Municipal Corporation (PCMC) celebrating Maratha valor, literary heritage, and supreme sacrifice.
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenBookingModal}
                className="btn-saffron text-xs px-5 py-2.5 rounded-xl font-bold flex items-center gap-2"
              >
                <Ticket className="w-4 h-4" />
                <span>Book Tickets Online</span>
              </button>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button onClick={() => handleNavClick('home')} className="hover:text-amber-400 transition-colors">
                  Home Page
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('about')} className="hover:text-amber-400 transition-colors">
                  About Sambhaji Maharaj
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('attractions')} className="hover:text-amber-400 transition-colors">
                  Key Attractions & Museum
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('plan-my-day')} className="hover:text-amber-400 transition-colors">
                  Plan My Day & Timings
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('faqs')} className="hover:text-amber-400 transition-colors">
                  Visitor FAQs
                </button>
              </li>
            </ul>
          </div>

          {/* Special Portals Column */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-2">
              Visitor Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button onClick={() => handleNavClick('find-cancel-ticket')} className="hover:text-amber-400 transition-colors font-semibold text-amber-300">
                  Find & Cancel Ticket
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('educational-institutes')} className="hover:text-amber-400 transition-colors font-semibold text-orange-300">
                  Educational Group Booking
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('plan-my-day')} className="hover:text-amber-400 transition-colors">
                  3D Laser Show Batches
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('contact')} className="hover:text-amber-400 transition-colors">
                  Feedback & Support Desk
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-amber-400 uppercase tracking-wider border-b border-slate-800 pb-2">
              PCMC Memorial Desk
            </h4>
            <div className="space-y-2 text-xs text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <span>Borhadewadi, Moshi, PCMC Pune - 412105</span>
              </p>
              <p className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-amber-400 shrink-0" />
                <span>+91 20 2712 3456</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>info@shambhushrishti.gov.in</span>
              </p>
              <p className="flex items-center gap-2 text-amber-300 font-semibold">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Tue - Sun: 09 AM - 09 PM</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Rights Bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Statue of Hindubhushan Memorial • Pimpri-Chinchwad Municipal Corporation (PCMC), Pune.</p>
          <p className="flex items-center gap-4">
            <span className="hover:underline cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer">Terms of Booking</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer">Cancellation Rules</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
