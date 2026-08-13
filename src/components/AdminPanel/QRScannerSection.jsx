import React, { useState, useEffect } from 'react';
import { 
  QrCode, 
  Search, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  UserCheck, 
  Calendar, 
  Clock, 
  Users, 
  Ticket, 
  RefreshCw, 
  Camera, 
  ShieldCheck, 
  Phone, 
  Mail, 
  IndianRupee 
} from 'lucide-react';
import { verifyTicketCode, markTicketCheckedIn, getAllTickets } from '../../data/mockTicketDatabase';

export default function QRScannerSection() {
  const [inputCode, setInputCode] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [isScanningActive, setIsScanningActive] = useState(true);
  const [recentLogs, setRecentLogs] = useState([]);
  const [quickSampleCodes, setQuickSampleCodes] = useState([]);

  useEffect(() => {
    loadRecentData();
  }, []);

  const loadRecentData = () => {
    const all = getAllTickets();
    setRecentLogs(all.filter((t) => t.isCheckedIn).slice(0, 8));
    setQuickSampleCodes(all.slice(0, 4));
  };

  const handleVerify = (codeToVerify) => {
    const code = codeToVerify || inputCode;
    if (!code) return;
    const res = verifyTicketCode(code);
    setScanResult(res);
  };

  const handleGrantEntry = (bookingId) => {
    const updated = markTicketCheckedIn(bookingId);
    setScanResult({
      valid: false,
      status: "ALREADY_USED",
      ticket: updated,
      message: `✅ ENTRY GRANTED! Ticket marked as Checked-In at ${new Date(updated.checkInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`
    });
    loadRecentData();
  };

  return (
    <div className="min-h-screen bg-[#0b1325] text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Page Title & Instructions Header */}
        <div className="bg-[#142038] border border-amber-500/30 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-orange-600/20 text-orange-400 rounded-xl border border-orange-500/30">
                <QrCode className="w-6 h-6" />
              </span>
              <h2 className="text-2xl font-black text-white">QR Code & Ticket Verification Scanner</h2>
            </div>
            <p className="text-slate-300 text-sm">
              Scan visitor e-ticket QR code at the monument gate or enter the Booking ID / Mobile number to verify validity and grant entry.
            </p>
          </div>

          {/* Quick Demo Sample Code Chips */}
          <div className="bg-[#0b1325]/90 p-3 rounded-xl border border-slate-700 space-y-1 text-xs">
            <span className="text-amber-400 font-bold block flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Quick Demo Codes:
            </span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {quickSampleCodes.map((t) => (
                <button
                  key={t.bookingId}
                  onClick={() => {
                    setInputCode(t.bookingId);
                    handleVerify(t.bookingId);
                  }}
                  className="bg-slate-800 hover:bg-orange-600/30 hover:border-amber-400 text-slate-200 px-2.5 py-1 rounded-md border border-slate-700 font-mono transition-all"
                >
                  {t.bookingId}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Grid: Scanner Input & Result Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Interactive QR Scanner & Code Input */}
          <div className="lg:col-span-6 space-y-6">

            {/* Camera Viewfinder Simulator Box */}
            <div className="bg-[#142038] border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Camera className="w-5 h-5 text-amber-400" />
                  <span>Gate Camera QR Scanner</span>
                </h3>
                <span className="flex items-center gap-1 text-xs text-emerald-400 bg-emerald-950/50 px-2.5 py-1 rounded-full border border-emerald-500/30">
                  <span className="live-indicator"></span>
                  Camera Active
                </span>
              </div>

              {/* Viewfinder frame animation */}
              <div className="relative aspect-video bg-[#0b1325] rounded-xl overflow-hidden border-2 border-dashed border-amber-500/40 flex flex-col items-center justify-center text-center p-6 group">
                {/* Scanning laser line overlay animation */}
                <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent shadow-[0_0_15px_#f97316] animate-bounce top-1/3"></div>
                
                <QrCode className="w-20 h-20 text-amber-400/70 opacity-80 group-hover:scale-110 transition-transform duration-300" />
                <p className="text-xs text-slate-400 mt-3 max-w-xs">
                  Point visitor mobile e-ticket QR code toward camera camera scanner or type Booking ID below
                </p>

                {/* Corner Frame Accents */}
                <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-amber-400"></div>
                <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-amber-400"></div>
                <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-amber-400"></div>
                <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-amber-400"></div>
              </div>

              {/* Manual Input Search Form */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleVerify();
                }}
                className="space-y-3 pt-2"
              >
                <label className="text-xs font-semibold text-slate-300 block">
                  Manual Code Search (Booking ID / Mobile No.):
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-grow">
                    <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={inputCode}
                      onChange={(e) => setInputCode(e.target.value)}
                      placeholder="e.g. SBH-2026-9821 or 9823012345"
                      className="w-full bg-[#0b1325] border border-amber-500/30 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-all font-mono"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-saffron px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2"
                  >
                    <span>VERIFY</span>
                  </button>
                </div>
              </form>
            </div>

          </div>

          {/* Right Column: Live Verification Result & Check-in Action Card */}
          <div className="lg:col-span-6 space-y-6">

            {scanResult ? (
              <div className={`border rounded-2xl p-6 shadow-2xl space-y-6 transition-all animate-in fade-in duration-200 ${
                scanResult.valid
                  ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-100'
                  : scanResult.status === 'ALREADY_USED'
                  ? 'bg-amber-950/30 border-amber-500/50 text-amber-100'
                  : 'bg-rose-950/30 border-rose-500/50 text-rose-100'
              }`}>
                
                {/* Result Status Banner */}
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  {scanResult.valid ? (
                    <CheckCircle2 className="w-10 h-10 text-emerald-400 shrink-0" />
                  ) : scanResult.status === 'ALREADY_USED' ? (
                    <AlertTriangle className="w-10 h-10 text-amber-400 shrink-0" />
                  ) : (
                    <XCircle className="w-10 h-10 text-rose-400 shrink-0" />
                  )}
                  <div>
                    <h4 className="text-lg font-extrabold uppercase tracking-wide">
                      {scanResult.status === 'VALID' && "VALID TICKET - ENTRY PERMITTED"}
                      {scanResult.status === 'ALREADY_USED' && "TICKET ALREADY CHECKED-IN"}
                      {scanResult.status === 'CANCELLED' && "TICKET CANCELLED"}
                      {scanResult.status === 'NOT_FOUND' && "INVALID / NOT FOUND"}
                    </h4>
                    <p className="text-xs opacity-90">{scanResult.message}</p>
                  </div>
                </div>

                {/* Ticket Visitor Details Grid */}
                {scanResult.ticket && (
                  <div className="space-y-4 text-sm">
                    <div className="grid grid-cols-2 gap-4 bg-[#0b1325]/80 p-4 rounded-xl border border-white/10">
                      <div>
                        <span className="text-xs text-slate-400 block font-medium">Primary Visitor:</span>
                        <strong className="text-white text-base block font-bold">{scanResult.ticket.name}</strong>
                      </div>
                      <div>
                        <span className="text-xs text-slate-400 block font-medium">Booking ID:</span>
                        <strong className="text-amber-400 font-mono text-base block font-bold">{scanResult.ticket.bookingId}</strong>
                      </div>

                      <div>
                        <span className="text-xs text-slate-400 block font-medium">Visit Date:</span>
                        <span className="text-slate-200 font-semibold flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-amber-400" />
                          {scanResult.ticket.visitDate}
                        </span>
                      </div>

                      <div>
                        <span className="text-xs text-slate-400 block font-medium">Slot Time:</span>
                        <span className="text-slate-200 font-semibold flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-amber-400" />
                          {scanResult.ticket.timeSlot}
                        </span>
                      </div>
                    </div>

                    {/* Visitor Counts Breakdown */}
                    <div className="bg-[#0b1325]/80 p-4 rounded-xl border border-white/10 space-y-2">
                      <span className="text-xs text-slate-400 block font-medium flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-amber-400" />
                        Approved Visitor Headcount:
                      </span>
                      <div className="flex flex-wrap gap-4 text-xs font-semibold">
                        <span className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                          Adults: <strong className="text-amber-400 text-sm">{scanResult.ticket.adults || 0}</strong>
                        </span>
                        <span className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                          Children/Students: <strong className="text-amber-400 text-sm">{scanResult.ticket.children || 0}</strong>
                        </span>
                        <span className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                          Seniors: <strong className="text-amber-400 text-sm">{scanResult.ticket.seniors || 0}</strong>
                        </span>
                        <span className="bg-orange-600/30 text-amber-300 px-3 py-1.5 rounded-lg border border-orange-500/40">
                          Total Headcount: <strong className="text-white text-sm">{(scanResult.ticket.adults || 0) + (scanResult.ticket.children || 0) + (scanResult.ticket.seniors || 0)}</strong>
                        </span>
                      </div>
                    </div>

                    {/* Package Name & Contact */}
                    <div className="flex items-center justify-between bg-[#0b1325]/80 p-3 rounded-xl border border-white/10 text-xs">
                      <div>
                        <span className="text-slate-400 block">Package Type:</span>
                        <span className="font-bold text-amber-300">{scanResult.ticket.packageName}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-400 block">Mobile:</span>
                        <span className="font-mono text-slate-200">{scanResult.ticket.phone}</span>
                      </div>
                    </div>

                    {/* 1-Click Grant Entry CTA Button */}
                    {scanResult.valid && (
                      <button
                        onClick={() => handleGrantEntry(scanResult.ticket.bookingId)}
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-base py-4 rounded-xl font-extrabold tracking-wider shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-transform hover:scale-[1.02]"
                      >
                        <UserCheck className="w-6 h-6" />
                        <span>GRANT ENTRY & MARK CHECKED-IN</span>
                      </button>
                    )}
                  </div>
                )}

              </div>
            ) : (
              /* Placeholder State when no code is scanned yet */
              <div className="bg-[#142038] border border-amber-500/30 rounded-2xl p-8 shadow-2xl text-center space-y-4">
                <div className="w-16 h-16 bg-slate-800/80 rounded-full flex items-center justify-center mx-auto border border-amber-500/30">
                  <QrCode className="w-8 h-8 text-amber-400" />
                </div>
                <h4 className="text-lg font-bold text-white">Awaiting QR Scan / Search</h4>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Scan visitor's e-ticket QR payload or select a sample demo code from the panel above to view real-time verification details.
                </p>
              </div>
            )}

            {/* Audit Log Table: Recent Gate Checks */}
            <div className="bg-[#142038] border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-4">
              <h4 className="text-sm font-bold text-white flex items-center justify-between border-b border-amber-900/40 pb-3">
                <span className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-amber-400" />
                  <span>Recent Gate Check-Ins</span>
                </span>
                <span className="text-xs text-slate-400 font-normal">
                  Total Checked-in Today: {recentLogs.length}
                </span>
              </h4>

              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {recentLogs.length > 0 ? (
                  recentLogs.map((log) => (
                    <div
                      key={log.bookingId}
                      className="bg-[#0b1325] p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <strong className="text-white font-bold">{log.name}</strong>
                          <span className="text-amber-400 font-mono text-[11px]">{log.bookingId}</span>
                        </div>
                        <span className="text-slate-400 block text-[11px]">
                          {log.timeSlot} • Headcount: {(log.adults||0)+(log.children||0)+(log.seniors||0)}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-emerald-400 font-semibold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30 text-[10px]">
                          Checked In
                        </span>
                        <span className="text-slate-400 block text-[10px] mt-0.5">
                          {log.checkInTime ? new Date(log.checkInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Gate'}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-500 text-center py-4">No gate check-ins logged yet today.</p>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
