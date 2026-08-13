import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Search, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Mail, 
  Phone, 
  Trash2, 
  ShieldCheck, 
  Send, 
  User, 
  Calendar,
  Sparkles
} from 'lucide-react';
import { getAllUserQueries, updateQueryStatus, getRemainingDays } from '../../data/mockQueryDatabase';
import { openWhatsAppRedirect } from '../../services/whatsappService';

export default function UserQueriesSection() {
  const [queries, setQueries] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [adminNoteInput, setAdminNoteInput] = useState('');

  useEffect(() => {
    loadQueries();
  }, []);

  const loadQueries = () => {
    const data = getAllUserQueries();
    setQueries(data);
    if (data.length > 0 && !selectedQuery) {
      setSelectedQuery(data[0]);
      setAdminNoteInput(data[0].adminNote || '');
    }
  };

  const handleUpdateStatus = (queryId, newStatus) => {
    const updated = updateQueryStatus(queryId, newStatus, adminNoteInput);
    setQueries(updated);
    const curr = updated.find((q) => q.queryId === queryId);
    if (curr) setSelectedQuery(curr);
  };

  const filteredQueries = queries.filter((q) => {
    const matchSearch =
      q.queryId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.subject.toLowerCase().includes(searchQuery.toLowerCase());

    const matchStatus = statusFilter === 'ALL' ? true : q.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="min-h-screen bg-[#0b1325] text-white p-4 md:p-8 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Inbox Header */}
        <div className="bg-[#142038] border border-amber-500/30 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-amber-400" />
              <span>Visitor Queries & Support Inbox</span>
            </h2>
            <p className="text-slate-300 text-sm">
              Manage visitor help requests. Inquiries are stored in database with an automatic <strong className="text-amber-400">30-day auto-purge retention policy</strong>.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#0b1325] px-4 py-2 rounded-xl border border-amber-500/30 text-xs font-semibold text-amber-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>30-Day Retention Compliance Active</span>
          </div>
        </div>

        {/* Main Grid: Inbox List (Left) & Query Detail/Reply (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Query Inbox List */}
          <div className="lg:col-span-5 space-y-4">

            {/* Search & Filter Bar */}
            <div className="bg-[#142038] p-4 rounded-xl border border-amber-500/30 space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by Name, Email, or Subject..."
                  className="w-full bg-[#0b1325] border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                <button
                  onClick={() => setStatusFilter('ALL')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                    statusFilter === 'ALL' ? 'bg-amber-600 text-white' : 'bg-[#0b1325] text-slate-400 hover:text-white'
                  }`}
                >
                  All ({queries.length})
                </button>
                <button
                  onClick={() => setStatusFilter('NEW')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                    statusFilter === 'NEW' ? 'bg-rose-600 text-white' : 'bg-[#0b1325] text-slate-400 hover:text-white'
                  }`}
                >
                  New ({queries.filter((q) => q.status === 'NEW').length})
                </button>
                <button
                  onClick={() => setStatusFilter('IN_PROGRESS')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                    statusFilter === 'IN_PROGRESS' ? 'bg-sky-600 text-white' : 'bg-[#0b1325] text-slate-400 hover:text-white'
                  }`}
                >
                  Pending ({queries.filter((q) => q.status === 'IN_PROGRESS').length})
                </button>
                <button
                  onClick={() => setStatusFilter('RESOLVED')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                    statusFilter === 'RESOLVED' ? 'bg-emerald-600 text-white' : 'bg-[#0b1325] text-slate-400 hover:text-white'
                  }`}
                >
                  Resolved ({queries.filter((q) => q.status === 'RESOLVED').length})
                </button>
              </div>
            </div>

            {/* Query Cards Scrollable Stack */}
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {filteredQueries.length > 0 ? (
                filteredQueries.map((q) => {
                  const remDays = getRemainingDays(q.expiresAt);
                  const isSelected = selectedQuery && selectedQuery.queryId === q.queryId;

                  return (
                    <div
                      key={q.queryId}
                      onClick={() => {
                        setSelectedQuery(q);
                        setAdminNoteInput(q.adminNote || '');
                      }}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-[#1c2b48] border-amber-500 shadow-lg shadow-amber-500/10'
                          : 'bg-[#142038] border-slate-800 hover:border-amber-500/40'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-mono font-bold text-amber-400">{q.queryId}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          q.status === 'NEW'
                            ? 'bg-rose-950 text-rose-300 border border-rose-500/30'
                            : q.status === 'IN_PROGRESS'
                            ? 'bg-sky-950 text-sky-300 border border-sky-500/30'
                            : 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                        }`}>
                          {q.status}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-white truncate">{q.subject}</h4>
                      <p className="text-xs text-slate-300 font-medium">{q.name}</p>

                      <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800 mt-2">
                        <span>{new Date(q.createdAt).toLocaleDateString()}</span>
                        <span className="text-amber-400 font-mono text-[10px] flex items-center gap-1">
                          <Clock className="w-3 h-3 text-amber-400" />
                          Purges in {remDays}d
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="bg-[#142038] p-8 rounded-xl text-center text-slate-400 text-xs">
                  No visitor queries match current search or status filter.
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Selected Query Details & Staff Action Box */}
          <div className="lg:col-span-7">
            {selectedQuery ? (
              <div className="bg-[#142038] border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-6 animate-in fade-in duration-150">
                
                {/* Header Info Bar */}
                <div className="flex items-center justify-between border-b border-amber-900/40 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-amber-400">{selectedQuery.queryId}</span>
                      <span className="text-xs text-slate-400 font-medium">• {selectedQuery.category}</span>
                    </div>
                    <h3 className="text-lg font-black text-white mt-1">{selectedQuery.subject}</h3>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-amber-400 bg-amber-950/60 px-3 py-1 rounded-full border border-amber-500/30 inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      Auto-Deletes in {getRemainingDays(selectedQuery.expiresAt)} Days
                    </span>
                  </div>
                </div>

                {/* Visitor Contact Info Card */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-[#0b1325] p-4 rounded-xl border border-slate-800 text-xs">
                  <div>
                    <span className="text-slate-400 block font-medium">Visitor Name:</span>
                    <strong className="text-white font-bold text-sm block">{selectedQuery.name}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Mobile Phone:</span>
                    <a href={`tel:${selectedQuery.phone}`} className="text-amber-400 font-mono font-semibold flex items-center gap-1 hover:underline">
                      <Phone className="w-3 h-3" />
                      {selectedQuery.phone}
                    </a>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Email Address:</span>
                    <a href={`mailto:${selectedQuery.email}`} className="text-amber-400 font-mono font-semibold flex items-center gap-1 hover:underline truncate">
                      <Mail className="w-3 h-3" />
                      {selectedQuery.email}
                    </a>
                  </div>
                </div>

                {/* Message Body Box */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-300 block">Visitor Message / Query:</label>
                  <div className="bg-[#0b1325] p-4 rounded-xl border border-slate-800 text-sm text-slate-200 leading-relaxed font-sans">
                    {selectedQuery.message}
                  </div>
                </div>

                {/* Admin Note & Status Update Section */}
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <label className="text-xs font-bold text-slate-300 block">Organization Action Note & Response:</label>
                  <textarea
                    rows="3"
                    value={adminNoteInput}
                    onChange={(e) => setAdminNoteInput(e.target.value)}
                    placeholder="Enter official PCMC staff response or internal action notes..."
                    className="w-full bg-[#0b1325] border border-slate-700 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />

                  {/* Status Action Buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUpdateStatus(selectedQuery.queryId, 'IN_PROGRESS')}
                        className="bg-sky-600 hover:bg-sky-500 text-white text-xs px-4 py-2 rounded-xl font-bold transition-all"
                      >
                        Mark Pending / In-Progress
                      </button>

                      <button
                        onClick={() => handleUpdateStatus(selectedQuery.queryId, 'RESOLVED')}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-5 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all shadow-md shadow-emerald-600/30"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>MARK RESOLVED</span>
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        // Trigger WhatsApp contact redirect to visitor
                        const text = `Hello ${selectedQuery.name}, regarding your PCMC Statue of Hindubhushan query (${selectedQuery.queryId}): ${adminNoteInput || selectedQuery.subject}`;
                        window.open(`https://wa.me/91${selectedQuery.phone}?text=${encodeURIComponent(text)}`, '_blank');
                      }}
                      className="bg-emerald-700 hover:bg-emerald-600 text-white text-xs px-4 py-2 rounded-xl font-bold flex items-center gap-1.5 transition-all"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Reply via WhatsApp</span>
                    </button>
                  </div>
                </div>

              </div>
            ) : (
              <div className="bg-[#142038] border border-amber-500/30 rounded-2xl p-12 text-center text-slate-400 space-y-3">
                <MessageSquare className="w-12 h-12 text-amber-400 mx-auto" />
                <p className="text-sm font-semibold">Select a visitor query from the inbox list to view details.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
