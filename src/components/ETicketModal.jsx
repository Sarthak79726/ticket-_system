import React, { useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import confetti from 'canvas-confetti';
import { X, Printer, Download, CheckCircle2, ShieldCheck, MapPin, Calendar, Clock, PhoneCall, MessageSquare, Send } from 'lucide-react';
import { sendTicketSMS } from '../services/smsService';
import { openWhatsAppRedirect } from '../services/whatsappService';

export default function ETicketModal({ ticket, onClose, onSendSMS }) {
  const qrCanvasRef = useRef(null);
  const [isSmsSent, setIsSmsSent] = React.useState(false);

  const handleResendSMS = async () => {
    const sms = await sendTicketSMS(ticket);
    if (onSendSMS) onSendSMS(sms);
    setIsSmsSent(true);
    setTimeout(() => setIsSmsSent(false), 3000);
  };

  useEffect(() => {
    if (ticket && qrCanvasRef.current) {
      const qrData = JSON.stringify({
        id: ticket.bookingId,
        date: ticket.visitDate,
        slot: ticket.timeSlot,
        name: ticket.name,
        qty: (ticket.adults || 0) + (ticket.children || 0) + (ticket.seniors || 0),
        status: ticket.status
      });

      QRCode.toCanvas(qrCanvasRef.current, qrData, {
        width: 160,
        margin: 1,
        color: {
          dark: '#0b1325',
          light: '#ffffff'
        }
      }, (error) => {
        if (error) console.error(error);
      });

      // Trigger celebratory confetti burst
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // ignore confetti fallback
      }
    }
  }, [ticket]);

  if (!ticket) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#142038] border border-amber-500/40 text-white rounded-2xl max-w-xl w-full my-6 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header Controls (Hidden during print) */}
        <div className="no-print bg-[#0b1325] p-4 border-b border-amber-500/30 flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <CheckCircle2 className="w-5 h-5" />
            <span>Booking Confirmed! E-Ticket Generated</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleResendSMS}
              className={`text-xs px-3.5 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                isSmsSent
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/40'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
              title="Resend SMS Confirmation to Visitor Mobile"
            >
              {isSmsSent ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                  <span>SMS Dispatched!</span>
                </>
              ) : (
                <>
                  <MessageSquare className="w-3.5 h-3.5 text-white" />
                  <span>Resend SMS</span>
                </>
              )}
            </button>

            <button
              onClick={() => openWhatsAppRedirect(ticket)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-3.5 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all shadow-md shadow-emerald-600/30"
              title="Open WhatsApp Redirect & Send E-Ticket"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send via WhatsApp</span>
            </button>

            <button
              onClick={handlePrint}
              className="btn-saffron text-xs px-3.5 py-1.5 rounded-lg font-bold flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Ticket Card Container */}
        <div className="printable-ticket p-6 bg-gradient-to-b from-[#0e192e] to-[#142038] text-white border-4 border-amber-500/30 rounded-2xl m-4 space-y-6 relative overflow-hidden">
          
          {/* Top Decorative Border */}
          <div className="maratha-top-border absolute top-0 left-0 right-0"></div>

          {/* Ticket Header */}
          <div className="flex items-center justify-between border-b border-amber-500/30 pb-4">
            <div>
              <div className="devanagari-title text-amber-400 text-base font-bold">
                ॥ धर्मवीर छत्रपती संभाजी महाराज स्मारक ॥
              </div>
              <h2 className="text-xl font-black text-white tracking-wide">
                STATUE OF HINDUBHUSHAN
              </h2>
              <p className="text-[11px] text-amber-300 font-medium">
                Shambhu Srishti Memorial Park • Moshi, Pune
              </p>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-slate-400 font-semibold block uppercase">Booking Reference</span>
              <span className="text-lg font-mono font-black text-amber-400 tracking-wider">
                {ticket.bookingId}
              </span>
            </div>
          </div>

          {/* Ticket Grid Body */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            
            {/* Left Info Columns */}
            <div className="sm:col-span-8 space-y-4">
              
              <div className="space-y-1">
                <span className="text-[11px] text-slate-400 uppercase font-semibold">Reserved Package</span>
                <p className="text-base font-extrabold text-white">{ticket.packageName}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    <span>Visit Date</span>
                  </span>
                  <p className="font-bold text-amber-300 text-sm">{ticket.visitDate}</p>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Time Slot</span>
                  </span>
                  <p className="font-bold text-amber-300 text-sm">{ticket.timeSlot}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Visitor Name</span>
                  <p className="font-bold text-white">{ticket.name}</p>
                  <p className="text-[11px] text-slate-400">{ticket.phone}</p>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] text-slate-400 uppercase font-semibold">Visitors</span>
                  <p className="font-bold text-white">
                    {ticket.adults} Adult(s)
                    {ticket.children > 0 ? `, ${ticket.children} Child` : ''}
                    {ticket.seniors > 0 ? `, ${ticket.seniors} Senior` : ''}
                  </p>
                </div>
              </div>

            </div>

            {/* Right Scannable QR Code Column */}
            <div className="sm:col-span-4 bg-white p-3 rounded-xl flex flex-col items-center justify-center text-center space-y-1 shadow-lg">
              <canvas ref={qrCanvasRef} className="mx-auto" />
              <p className="text-[10px] text-slate-800 font-extrabold uppercase">
                Scan at Gate Turnstile
              </p>
              <p className="text-[9px] text-slate-500 font-mono">
                Status: {ticket.status}
              </p>
            </div>

          </div>

          {/* Footer Notice */}
          <div className="border-t border-slate-700/80 pt-3 flex flex-wrap items-center justify-between text-[11px] text-slate-300 gap-2">
            <div className="flex items-center gap-1 text-amber-400 font-medium">
              <MapPin className="w-3.5 h-3.5 text-orange-400" />
              <span>Gate Entry 1, Spine Road, Moshi Pune</span>
            </div>
            <div className="font-mono text-slate-400">
              Paid: ₹{ticket.totalPaid} (GST Inc.)
            </div>
          </div>

        </div>

        {/* Modal Action Footer (Hidden during print) */}
        <div className="no-print bg-[#0b1325] p-4 border-t border-amber-500/30 flex items-center justify-between">
          <p className="text-xs text-slate-400">
            A confirmation SMS & PDF copy has been dispatched to <strong className="text-white">{ticket.phone}</strong>.
          </p>

          <button
            onClick={onClose}
            className="btn-saffron text-xs px-6 py-2.5 rounded-xl font-bold"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
}
