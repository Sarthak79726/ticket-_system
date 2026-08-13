import React, { useState } from 'react';
import { X, ShieldCheck, Smartphone, Key, CheckCircle2, AlertCircle, Info, ExternalLink } from 'lucide-react';
import { getStoredSMSApiKey, saveSMSApiKey } from '../../services/smsService';

export default function GatewaySettingsModal({ isOpen, onClose }) {
  const [apiKeyInput, setApiKeyInput] = useState(getStoredSMSApiKey());
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    saveSMSApiKey(apiKeyInput);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#142038] border border-amber-500/40 text-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-6 animate-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-amber-500/30 pb-3">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-black text-white">Real Mobile SMS & WhatsApp Gateway Config</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Explanation Card */}
        <div className="bg-[#0b1325] p-4 rounded-xl border border-slate-800 space-y-2 text-xs text-slate-300 leading-relaxed">
          <div className="flex items-center gap-2 font-bold text-amber-400">
            <Info className="w-4 h-4 shrink-0" />
            <span>Why simulated vs real SMS/WhatsApp?</span>
          </div>
          <p>
            Browsers cannot send physical cellular SMS texts to real mobile SIM cards directly without an SMS Gateway API key. 
            By default, our system runs an <strong>On-Screen SMS & WhatsApp Simulator</strong> so you can test ticket generation locally.
          </p>
          <p className="pt-1">
            To send <strong>REAL SMS messages to physical mobile phones</strong> (+91), register for a free API key at Fast2SMS or Twilio and paste it below:
          </p>
        </div>

        {/* API Form */}
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-slate-200 flex items-center justify-between">
              <span>Fast2SMS / Twilio Carrier API Key:</span>
              <a
                href="https://www.fast2sms.com"
                target="_blank"
                rel="noreferrer"
                className="text-amber-400 hover:underline flex items-center gap-1 font-normal"
              >
                <span>Get Free Fast2SMS Key</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </label>
            <div className="relative">
              <Key className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
                placeholder="Paste Fast2SMS authorization API key here..."
                className="w-full bg-[#0b1325] border border-amber-500/30 rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {savedSuccess && (
            <div className="bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 p-3 rounded-xl flex items-center gap-2 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Real Carrier SMS Gateway key saved successfully! Real SMS will be dispatched on ticket generation.</span>
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => {
                setApiKeyInput('');
                saveSMSApiKey('');
                setSavedSuccess(true);
                setTimeout(() => setSavedSuccess(false), 3000);
              }}
              className="text-slate-400 hover:text-rose-400 underline"
            >
              Clear API Key (Use On-Screen Simulator)
            </button>

            <button
              type="submit"
              className="btn-saffron px-6 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>SAVE GATEWAY SETTINGS</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
