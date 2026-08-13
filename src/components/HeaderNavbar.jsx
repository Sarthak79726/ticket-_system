import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  MapPin, 
  PhoneCall, 
  ChevronDown, 
  Menu, 
  X, 
  Ticket, 
  Clock, 
  Compass, 
  School, 
  Search, 
  ShieldCheck, 
  Info, 
  Sparkles,
  Building2
} from 'lucide-react';

export default function HeaderNavbar({ activeTab, setActiveTab, onOpenBookingModal, onSwitchToAdmin }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [planDropdownOpen, setPlanDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    setPlanDropdownOpen(false);
    
    // Scroll smoothly to section if on home
    const elem = document.getElementById(tabId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 transition-all duration-300 shadow-md">
      {/* Top Banner with Saffron Heritage Accent */}
      <div className="maratha-top-border"></div>
      
      {/* Top Info Bar */}
      <div className="bg-[#0b1325] text-slate-300 text-xs py-2 px-4 border-b border-amber-900/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center md:justify-start">
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="live-indicator"></span>
              <strong className="font-semibold">Status:</strong> Open Today (09:00 AM - 09:00 PM)
            </span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="hidden sm:flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-orange-400" />
              Borhadewadi, Moshi, Pimpri-Chinchwad, Pune
            </span>
            <span className="hidden md:inline text-slate-600">|</span>
            <span className="hidden md:flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              Closed on Mondays for Maintenance
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <a href="tel:+912027123456" className="hidden sm:flex items-center gap-1 hover:text-amber-400 transition-colors">
              <PhoneCall className="w-3.5 h-3.5 text-amber-500" />
              <span>PCMC Helpline: +91 20 2712 3456</span>
            </a>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="text-amber-400 font-semibold Devanagari Devanagari-text hidden md:inline">॥ जय शंभूराजे ॥</span>
            <span className="hidden md:inline text-slate-600">|</span>
            <button
              onClick={onSwitchToAdmin}
              className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold px-3 py-1 rounded-lg border border-amber-400/40 text-[11px] flex items-center gap-1.5 shadow-md shadow-orange-600/30 transition-all hover:scale-105"
            >
              <Building2 className="w-3.5 h-3.5 text-amber-200" />
              <span>Organization Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0b1325]/95 backdrop-blur-md shadow-xl py-2.5 border-b border-orange-500/20' 
          : 'bg-[#0f1c36] py-3 border-b border-amber-900/40'
      }`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          
          {/* Brand Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-orange-600 to-amber-500 p-0.5 shadow-lg shadow-orange-600/30 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#0b1325] rounded-[10px] flex items-center justify-center border border-amber-400/40">
                <span className="text-xl font-black text-amber-400 devanagari-title">शं</span>
              </div>
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-extrabold text-white tracking-wide flex items-center gap-1.5 leading-tight">
                STATUE OF HINDUBHUSHAN
              </h1>
              <p className="text-[11px] text-amber-400 font-medium tracking-wide flex items-center gap-1">
                <span>Shambhu Srishti Memorial</span> • <span>Moshi, Pune</span>
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links - Matches User Image Exactly */}
          <div className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-200">
            <button
              onClick={() => handleNavClick('home')}
              className={`px-3.5 py-2 rounded-lg transition-all ${
                activeTab === 'home' 
                  ? 'bg-slate-700/80 text-white font-semibold shadow-inner' 
                  : 'hover:bg-slate-800/60 hover:text-amber-400'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => handleNavClick('about')}
              className={`px-3.5 py-2 rounded-lg transition-all ${
                activeTab === 'about' 
                  ? 'bg-slate-700/80 text-white font-semibold' 
                  : 'hover:bg-slate-800/60 hover:text-amber-400'
              }`}
            >
              About
            </button>

            <button
              onClick={() => handleNavClick('attractions')}
              className={`px-3.5 py-2 rounded-lg transition-all ${
                activeTab === 'attractions' 
                  ? 'bg-slate-700/80 text-white font-semibold' 
                  : 'hover:bg-slate-800/60 hover:text-amber-400'
              }`}
            >
              Attractions
            </button>

            {/* Plan My Day Dropdown */}
            <div className="relative">
              <button
                onClick={() => setPlanDropdownOpen(!planDropdownOpen)}
                onBlur={() => setTimeout(() => setPlanDropdownOpen(false), 200)}
                className={`px-3.5 py-2 rounded-lg flex items-center gap-1 transition-all ${
                  activeTab === 'plan-my-day' 
                    ? 'bg-slate-700/80 text-white font-semibold' 
                    : 'hover:bg-slate-800/60 hover:text-amber-400'
                }`}
              >
                <span>Plan My Day</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${planDropdownOpen ? 'rotate-180 text-amber-400' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {planDropdownOpen && (
                <div className="absolute left-0 mt-2 w-56 bg-[#142038] border border-amber-500/30 rounded-xl shadow-2xl py-2 z-50 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-150">
                  <button
                    onClick={() => handleNavClick('plan-my-day')}
                    className="w-full text-left px-4 py-2.5 text-xs text-slate-200 hover:bg-orange-600/20 hover:text-amber-400 flex items-center gap-2"
                  >
                    <Clock className="w-4 h-4 text-amber-500" />
                    <span>Timings & Slot Schedule</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('plan-my-day')}
                    className="w-full text-left px-4 py-2.5 text-xs text-slate-200 hover:bg-orange-600/20 hover:text-amber-400 flex items-center gap-2"
                  >
                    <Compass className="w-4 h-4 text-amber-500" />
                    <span>Suggested Itineraries</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('plan-my-day')}
                    className="w-full text-left px-4 py-2.5 text-xs text-slate-200 hover:bg-orange-600/20 hover:text-amber-400 flex items-center gap-2"
                  >
                    <MapPin className="w-4 h-4 text-amber-500" />
                    <span>How to Reach Moshi, Pune</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('plan-my-day')}
                    className="w-full text-left px-4 py-2.5 text-xs text-slate-200 hover:bg-orange-600/20 hover:text-amber-400 flex items-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4 text-amber-500" />
                    <span>Visitor Rules & Guidelines</span>
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('faqs')}
              className={`px-3.5 py-2 rounded-lg transition-all ${
                activeTab === 'faqs' 
                  ? 'bg-slate-700/80 text-white font-semibold' 
                  : 'hover:bg-slate-800/60 hover:text-amber-400'
              }`}
            >
              FAQs
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className={`px-3.5 py-2 rounded-lg transition-all ${
                activeTab === 'contact' 
                  ? 'bg-slate-700/80 text-white font-semibold' 
                  : 'hover:bg-slate-800/60 hover:text-amber-400'
              }`}
            >
              Contact
            </button>

            <button
              onClick={() => handleNavClick('find-cancel-ticket')}
              className={`px-3.5 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'find-cancel-ticket' 
                  ? 'bg-amber-600/30 text-amber-300 border border-amber-500/40 font-semibold' 
                  : 'hover:bg-slate-800/60 hover:text-amber-400'
              }`}
            >
              <Search className="w-4 h-4 text-amber-400" />
              <span>Find & Cancel Ticket</span>
            </button>

            <button
              onClick={() => handleNavClick('educational-institutes')}
              className={`px-3.5 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'educational-institutes' 
                  ? 'bg-orange-600/30 text-orange-300 border border-orange-500/40 font-semibold' 
                  : 'hover:bg-slate-800/60 hover:text-amber-400'
              }`}
            >
              <School className="w-4 h-4 text-orange-400" />
              <span>Booking for Educational Institutes</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0d172a] border-b border-amber-900/40 px-4 py-4 space-y-2 text-sm text-slate-200 animate-in slide-in-from-top-4 duration-200">
            <button
              onClick={() => handleNavClick('home')}
              className="w-full text-left py-2.5 px-3 rounded-lg hover:bg-slate-800 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Home</span>
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="w-full text-left py-2.5 px-3 rounded-lg hover:bg-slate-800 flex items-center gap-2"
            >
              <Info className="w-4 h-4 text-amber-400" />
              <span>About</span>
            </button>
            <button
              onClick={() => handleNavClick('attractions')}
              className="w-full text-left py-2.5 px-3 rounded-lg hover:bg-slate-800 flex items-center gap-2"
            >
              <Compass className="w-4 h-4 text-amber-400" />
              <span>Attractions</span>
            </button>
            <button
              onClick={() => handleNavClick('plan-my-day')}
              className="w-full text-left py-2.5 px-3 rounded-lg hover:bg-slate-800 flex items-center gap-2"
            >
              <Clock className="w-4 h-4 text-amber-400" />
              <span>Plan My Day</span>
            </button>
            <button
              onClick={() => handleNavClick('faqs')}
              className="w-full text-left py-2.5 px-3 rounded-lg hover:bg-slate-800 flex items-center gap-2"
            >
              <Info className="w-4 h-4 text-amber-400" />
              <span>FAQs</span>
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full text-left py-2.5 px-3 rounded-lg hover:bg-slate-800 flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-amber-400" />
              <span>Contact</span>
            </button>
            <button
              onClick={() => handleNavClick('find-cancel-ticket')}
              className="w-full text-left py-2.5 px-3 rounded-lg bg-amber-950/40 text-amber-300 border border-amber-800/40 flex items-center gap-2 font-medium"
            >
              <Search className="w-4 h-4 text-amber-400" />
              <span>Find & Cancel Ticket</span>
            </button>
            <button
              onClick={() => handleNavClick('educational-institutes')}
              className="w-full text-left py-2.5 px-3 rounded-lg bg-orange-950/40 text-orange-300 border border-orange-800/40 flex items-center gap-2 font-medium"
            >
              <School className="w-4 h-4 text-orange-400" />
              <span>Booking for Educational Institutes</span>
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
