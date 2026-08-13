import React, { useState } from 'react';
import { QrCode, BarChart3, ShieldCheck, ArrowLeft, Building2, Clock, Users, RefreshCw, MessageSquare, Smartphone } from 'lucide-react';
import GatewaySettingsModal from './GatewaySettingsModal';

export default function AdminHeader({ adminTab, setAdminTab, onSwitchToAudience, onRefreshData }) {
  const [gatewayModalOpen, setGatewayModalOpen] = useState(false);

  return (
    <header className="bg-[#0b1325] text-white border-b border-amber-500/30 sticky top-0 z-40 shadow-xl">
      {/* Decorative Maratha Saffron Bar */}
      <div className="maratha-top-border"></div>

      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col lg:flex-row items-center justify-between gap-4">
        
        {/* Left Side: Organization Branding */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 p-0.5 shadow-lg shadow-orange-600/40">
            <div className="w-full h-full bg-[#0b1325] rounded-[9px] flex items-center justify-center border border-amber-400/50">
              <Building2 className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-extrabold text-white tracking-wide">
                PCMC ORGANIZATION PORTAL
              </h1>
              <span className="bg-amber-500/20 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-400/30 uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-amber-400" />
                Staff Access
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              Statue of Hindubhushan • Shambhu Srishti Memorial, Moshi
            </p>
          </div>
        </div>

        {/* Center: Admin Sub-View Tabs */}
        <div className="flex flex-wrap items-center justify-center bg-[#142038] p-1 rounded-xl border border-amber-500/20 shadow-inner">
          <button
            onClick={() => setAdminTab('scanner')}
            className={`px-3.5 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all flex items-center gap-2 ${
              adminTab === 'scanner'
                ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <QrCode className="w-4 h-4 text-amber-300" />
            <span>QR Scanner</span>
          </button>

          <button
            onClick={() => setAdminTab('analytics')}
            className={`px-3.5 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all flex items-center gap-2 ${
              adminTab === 'analytics'
                ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-amber-300" />
            <span>Visitor Analytics</span>
          </button>

          <button
            onClick={() => setAdminTab('queries')}
            className={`px-3.5 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all flex items-center gap-2 ${
              adminTab === 'queries'
                ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-md'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <MessageSquare className="w-4 h-4 text-amber-300" />
            <span>User Queries (30d)</span>
          </button>
        </div>

        {/* Right Side: Switch Back to Audience, Gateway Config & Refresh */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setGatewayModalOpen(true)}
            title="Configure Real SMS & WhatsApp Gateway API"
            className="bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/40 px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all"
          >
            <Smartphone className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">SMS/WhatsApp Gateway Config</span>
          </button>

          <button
            onClick={onRefreshData}
            title="Refresh Live Data"
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <button
            onClick={onSwitchToAudience}
            className="btn-outline-saffron text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 border-amber-500/40 text-amber-300 hover:bg-amber-500/20"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Audience Portal</span>
          </button>
        </div>

      </div>

      {/* Real Gateway API Settings Modal */}
      <GatewaySettingsModal
        isOpen={gatewayModalOpen}
        onClose={() => setGatewayModalOpen(false)}
      />
    </header>
  );
}
