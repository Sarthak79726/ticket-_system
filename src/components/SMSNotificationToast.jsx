import React, { useEffect, useState } from 'react';
import { MessageSquare, Smartphone, X, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function SMSNotificationToast({ smsData, onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (smsData) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        if (onClose) setTimeout(onClose, 300);
      }, 9000); // Display for 9 seconds
      return () => clearTimeout(timer);
    }
  }, [smsData, onClose]);

  if (!smsData || !visible) return null;

  return (
    <div className="fixed top-5 right-5 z-50 max-w-sm w-full animate-in slide-in-from-top-5 duration-300">
      {/* Smartphone Style SMS Alert Card */}
      <div className="bg-[#0b1325]/95 backdrop-blur-xl border-2 border-amber-500/60 text-white rounded-2xl p-4 shadow-2xl space-y-3 relative overflow-hidden">
        
        {/* Top Header Bar of Phone SMS */}
        <div className="flex items-center justify-between border-b border-amber-500/30 pb-2">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-emerald-500/20 text-emerald-400 rounded-lg border border-emerald-500/30">
              <MessageSquare className="w-4 h-4" />
            </span>
            <div>
              <span className="text-xs font-bold text-amber-400 block leading-tight">
                INCOMING SMS MESSAGE
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                To: +91 {smsData.recipientPhone} • {smsData.timestamp}
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              setVisible(false);
              if (onClose) onClose();
            }}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* SMS Content Body */}
        <div className="bg-[#142038] p-3 rounded-xl border border-amber-500/20 space-y-1 text-xs text-slate-200 font-sans leading-relaxed">
          <p className="font-medium">{smsData.message}</p>
        </div>

        {/* Delivery Footer Badge */}
        <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium pt-1">
          <span className="flex items-center gap-1 text-emerald-400">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>Delivered via {smsData.gateway}</span>
          </span>
          <span className="text-amber-400 font-semibold">PCMC Telecom</span>
        </div>

      </div>
    </div>
  );
}
