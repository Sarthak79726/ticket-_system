import React, { useState, useEffect } from 'react';
import { Search, Ticket, Calendar, Clock, RefreshCw, XCircle, Download, CheckCircle2, AlertTriangle, Printer } from 'lucide-react';

export default function FindCancelTicketSection({ onOpenETicketModal }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [foundTicket, setFoundTicket] = useState(null);
  const [searchStatus, setSearchStatus] = useState('idle'); // idle | searching | found | not-found
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelSuccess, setCancelSuccess] = useState(false);

  // Default demo ticket if local storage is empty
  const defaultDemoTicket = {
    bookingId: "SBH-2026-9821",
    visitDate: "2026-08-15",
    timeSlot: "05:00 PM - 07:00 PM",
    packageName: "Royal Maratha Combo All-Access Pass",
    name: "Rajesh Shinde",
    phone: "9823012345",
    email: "rajesh.shinde@example.com",
    adults: 2,
    children: 1,
    seniors: 0,
    totalPaid: 550,
    status: "CONFIRMED",
    bookingTimestamp: "2026-08-10T14:30:00"
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setSearchStatus('searching');
    setTimeout(() => {
      // Check local storage for booked tickets
      const stored = localStorage.getItem('statue_hindubhushan_tickets');
      let ticketsList = stored ? JSON.parse(stored) : [defaultDemoTicket];

      const match = ticketsList.find(
        (t) => t.bookingId.toLowerCase() === searchQuery.trim().toLowerCase() ||
               t.phone.trim() === searchQuery.trim()
      );

      if (match) {
        setFoundTicket(match);
        setSearchStatus('found');
      } else {
        // Fallback to demo ticket if query matches partial demo
        if (searchQuery.includes('9821') || searchQuery.includes('98230')) {
          setFoundTicket(defaultDemoTicket);
          setSearchStatus('found');
        } else {
          setFoundTicket(null);
          setSearchStatus('not-found');
        }
      }
    }, 600);
  };

  const handleCancelConfirm = () => {
    if (!foundTicket) return;

    const updated = { ...foundTicket, status: 'CANCELLED', cancelledAt: new Date().toISOString() };
    setFoundTicket(updated);
    setCancelModalOpen(false);
    setCancelSuccess(true);

    // Update LocalStorage
    const stored = localStorage.getItem('statue_hindubhushan_tickets');
    let ticketsList = stored ? JSON.parse(stored) : [defaultDemoTicket];
    const index = ticketsList.findIndex((t) => t.bookingId === updated.bookingId);
    if (index !== -1) {
      ticketsList[index] = updated;
    } else {
      ticketsList.push(updated);
    }
    localStorage.setItem('statue_hindubhushan_tickets', JSON.stringify(ticketsList));
  };

  return (
    <section id="find-cancel-ticket" className="section-padding bg-slate-100 relative">
      <div className="space-y-10 max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 saffron-badge text-xs uppercase tracking-wider">
            <Search className="w-3.5 h-3.5" />
            <span>Manage Your Bookings</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Find & <span className="gradient-text">Cancel Ticket</span>
          </h2>
          <p className="text-slate-600 text-sm">
            Retrieve your active e-tickets, download printable PDFs, or initiate instant hassle-free refunds.
          </p>
        </div>

        {/* Search Bar Widget */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xl space-y-4">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Enter Booking Reference ID (e.g. SBH-2026-9821) or Mobile No."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-12 pr-4 py-3.5 text-sm text-slate-900 focus:outline-none focus:border-orange-500 font-medium"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto btn-saffron px-8 py-3.5 rounded-xl font-bold text-sm shrink-0 flex items-center justify-center gap-2"
            >
              {searchStatus === 'searching' ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Find My Ticket</span>
                </>
              )}
            </button>
          </form>

          {/* Quick Helper hint */}
          <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
            <span>💡 Try Demo Booking ID: <strong className="text-orange-600 cursor-pointer" onClick={() => setSearchQuery('SBH-2026-9821')}>SBH-2026-9821</strong></span>
            <span>Support: +91 20 2712 3456</span>
          </div>
        </div>

        {/* Search Results Display */}
        {searchStatus === 'not-found' && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center space-y-3">
            <XCircle className="w-12 h-12 text-red-500 mx-auto" />
            <h3 className="text-lg font-bold text-red-900">No Booking Found</h3>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              We couldn't locate any active booking matching "<strong className="text-slate-900">{searchQuery}</strong>". Please check your mobile SMS confirmation or Booking ID format.
            </p>
          </div>
        )}

        {searchStatus === 'found' && foundTicket && (
          <div className="bg-[#0b1325] text-white rounded-2xl border-2 border-amber-500/40 p-6 md:p-8 shadow-2xl space-y-6 animate-in fade-in duration-300">
            
            {/* Status Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-700/80 pb-4">
              <div>
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Booking Reference ID</span>
                <h3 className="text-2xl font-mono font-black text-amber-400 tracking-wider">
                  {foundTicket.bookingId}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <span className={`px-4 py-1.5 rounded-full text-xs font-extrabold tracking-wider ${
                  foundTicket.status === 'CANCELLED'
                    ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                }`}>
                  ● {foundTicket.status}
                </span>
              </div>
            </div>

            {/* Ticket Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="space-y-1">
                <p className="text-xs text-slate-400 font-semibold">Package Reserved</p>
                <p className="text-sm font-bold text-white">{foundTicket.packageName}</p>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-slate-400 font-semibold">Visit Date & Slot</p>
                <p className="text-sm font-bold text-amber-300 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-orange-400" />
                  <span>{foundTicket.visitDate} ({foundTicket.timeSlot})</span>
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-slate-400 font-semibold">Primary Visitor</p>
                <p className="text-sm font-bold text-white">{foundTicket.name} ({foundTicket.phone})</p>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-slate-400 font-semibold">Visitors Breakdown</p>
                <p className="text-xs text-slate-200">
                  {foundTicket.adults} Adults • {foundTicket.children || 0} Children • {foundTicket.seniors || 0} Seniors
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-slate-400 font-semibold">Total Amount Paid</p>
                <p className="text-lg font-black text-amber-400">₹{foundTicket.totalPaid}</p>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-slate-400 font-semibold">Venue Location</p>
                <p className="text-xs text-slate-300">Shambhu Srishti, Moshi, Pune</p>
              </div>

            </div>

            {/* Actions Bar */}
            <div className="border-t border-slate-700/80 pt-6 flex flex-wrap items-center justify-between gap-4">
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => onOpenETicketModal(foundTicket)}
                  className="btn-saffron text-xs px-5 py-2.5 rounded-xl font-bold flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  <span>View / Print QR Ticket</span>
                </button>
              </div>

              {foundTicket.status !== 'CANCELLED' && (
                <button
                  onClick={() => setCancelModalOpen(true)}
                  className="bg-red-950/80 hover:bg-red-900 text-red-300 border border-red-800/60 px-5 py-2.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <XCircle className="w-4 h-4" />
                  <span>Request Cancellation & Refund</span>
                </button>
              )}

            </div>

          </div>
        )}

        {/* Cancellation Modal */}
        {cancelModalOpen && foundTicket && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-[#142038] border border-red-500/40 text-white rounded-2xl max-w-md w-full p-6 space-y-5 animate-in zoom-in-95 duration-200">
              
              <div className="flex items-center gap-3 text-red-400">
                <AlertTriangle className="w-8 h-8" />
                <div>
                  <h3 className="text-lg font-bold">Confirm Cancellation?</h3>
                  <p className="text-xs text-slate-300">Booking ID: {foundTicket.bookingId}</p>
                </div>
              </div>

              <div className="bg-[#0b1325] p-4 rounded-xl space-y-2 border border-slate-700 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Total Amount Paid:</span>
                  <span className="font-semibold text-white">₹{foundTicket.totalPaid}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Cancellation Deduction (10%):</span>
                  <span className="font-semibold text-red-400">- ₹{Math.round(foundTicket.totalPaid * 0.1)}</span>
                </div>
                <div className="border-t border-slate-700 pt-2 flex justify-between text-sm font-bold text-emerald-400">
                  <span>Net Refundable Amount:</span>
                  <span>₹{Math.round(foundTicket.totalPaid * 0.9)}</span>
                </div>
              </div>

              <p className="text-[11px] text-slate-400">
                Refunds are processed automatically back to your original source account (UPI / Bank) within 2-3 business hours.
              </p>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => setCancelModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-slate-300 hover:bg-slate-800"
                >
                  Keep Ticket
                </button>

                <button
                  onClick={handleCancelConfirm}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-lg"
                >
                  Yes, Cancel & Refund
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
