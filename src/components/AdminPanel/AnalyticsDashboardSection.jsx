import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Calendar, 
  IndianRupee, 
  CheckCircle2, 
  School, 
  TrendingUp, 
  Clock, 
  Ticket, 
  Search, 
  Filter, 
  FileSpreadsheet, 
  Sparkles, 
  ChevronRight, 
  UserCheck, 
  PieChart, 
  BarChart3 
} from 'lucide-react';
import { getAnalyticsData, markTicketCheckedIn, cancelTicketById } from '../../data/mockTicketDatabase';
import { exportTicketsToCSV } from '../../services/excelExportService';

export default function AnalyticsDashboardSection() {
  const [timeframe, setTimeframe] = useState('today'); // 'today' | 'week' | 'month'
  const [analytics, setAnalytics] = useState(getAnalyticsData('today'));
  const [tableSearch, setTableSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    setAnalytics(getAnalyticsData(timeframe));
  }, [timeframe]);

  const refreshAnalytics = () => {
    setAnalytics(getAnalyticsData(timeframe));
  };

  const handleQuickCheckIn = (bookingId) => {
    markTicketCheckedIn(bookingId);
    refreshAnalytics();
  };

  const handleQuickCancel = (bookingId) => {
    if (window.confirm(`Are you sure you want to cancel ticket ${bookingId}?`)) {
      cancelTicketById(bookingId);
      refreshAnalytics();
    }
  };

  // Filtered live table list
  const filteredTableTickets = (analytics.recentTickets || []).filter((t) => {
    const matchSearch =
      t.bookingId.toLowerCase().includes(tableSearch.toLowerCase()) ||
      t.name.toLowerCase().includes(tableSearch.toLowerCase()) ||
      t.phone.includes(tableSearch);

    const matchStatus =
      statusFilter === 'ALL' ? true : t.status === statusFilter;

    return matchSearch && matchStatus;
  });

  return (
    <div className="min-h-screen bg-[#0b1325] text-white p-4 md:p-8 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Dashboard Title & Timeframe Selector Bar */}
        <div className="bg-[#142038] border border-amber-500/30 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-amber-400" />
              <span>Organization Visitor Analytics & Footfall</span>
            </h2>
            <p className="text-slate-300 text-sm">
              Real-time monitoring of monument visitor statistics, time-slot occupancy, package sales, and educational group tours.
            </p>
          </div>

          {/* Timeframe Filter Tabs: TODAY / THIS WEEK / THIS MONTH */}
          <div className="flex items-center bg-[#0b1325] p-1.5 rounded-xl border border-amber-500/30 shadow-inner">
            <button
              onClick={() => setTimeframe('today')}
              className={`px-5 py-2 rounded-lg text-xs md:text-sm font-extrabold transition-all ${
                timeframe === 'today'
                  ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-lg shadow-orange-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              📅 TODAY
            </button>

            <button
              onClick={() => setTimeframe('week')}
              className={`px-5 py-2 rounded-lg text-xs md:text-sm font-extrabold transition-all ${
                timeframe === 'week'
                  ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-lg shadow-orange-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              🗓️ THIS WEEK
            </button>

            <button
              onClick={() => setTimeframe('month')}
              className={`px-5 py-2 rounded-lg text-xs md:text-sm font-extrabold transition-all ${
                timeframe === 'month'
                  ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-lg shadow-orange-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              📊 THIS MONTH
            </button>
          </div>

          {/* Export Excel Button */}
          <button
            onClick={() => exportTicketsToCSV(analytics.recentTickets, timeframe)}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl border border-emerald-400/40 text-xs md:text-sm flex items-center gap-2 shadow-lg shadow-emerald-600/30 transition-all hover:scale-105"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-200" />
            <span>Export Excel Report (.csv)</span>
          </button>
        </div>

        {/* Top 4 KPI Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* KPI 1: Total Visitors */}
          <div className="bg-[#142038] border border-amber-500/30 rounded-2xl p-5 shadow-xl space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-orange-600/10 rounded-full blur-2xl group-hover:bg-orange-600/20 transition-all" />
            <div className="flex items-center justify-between text-slate-300 text-xs font-semibold">
              <span>Total Visitor Footfall</span>
              <span className="p-2 bg-orange-600/20 text-orange-400 rounded-lg">
                <Users className="w-4 h-4" />
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-3xl font-black text-white block">
                {analytics.totalVisitors.toLocaleString()}
              </span>
              <span className="text-xs text-amber-400 font-medium">
                Adults: {analytics.adultVisitors} • Kids: {analytics.childVisitors} • Seniors: {analytics.seniorVisitors}
              </span>
            </div>
          </div>

          {/* KPI 2: Gate Checked-In Ratio */}
          <div className="bg-[#142038] border border-amber-500/30 rounded-2xl p-5 shadow-xl space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-600/10 rounded-full blur-2xl group-hover:bg-emerald-600/20 transition-all" />
            <div className="flex items-center justify-between text-slate-300 text-xs font-semibold">
              <span>Gate Checked-In Visitors</span>
              <span className="p-2 bg-emerald-600/20 text-emerald-400 rounded-lg">
                <UserCheck className="w-4 h-4" />
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-3xl font-black text-emerald-400 block">
                {analytics.checkedInCount.toLocaleString()}
              </span>
              <span className="text-xs text-slate-400 font-medium">
                {analytics.totalVisitors > 0
                  ? Math.round((analytics.checkedInCount / analytics.totalVisitors) * 100)
                  : 0}% Gate Entry Rate
              </span>
            </div>
          </div>

          {/* KPI 3: Total Revenue */}
          <div className="bg-[#142038] border border-amber-500/30 rounded-2xl p-5 shadow-xl space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all" />
            <div className="flex items-center justify-between text-slate-300 text-xs font-semibold">
              <span>Total Revenue Collected</span>
              <span className="p-2 bg-amber-500/20 text-amber-400 rounded-lg">
                <IndianRupee className="w-4 h-4" />
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-3xl font-black text-amber-400 block">
                ₹{analytics.totalRevenue.toLocaleString()}
              </span>
              <span className="text-xs text-slate-400 font-medium">
                Across {analytics.totalBookings} Total Bookings
              </span>
            </div>
          </div>

          {/* KPI 4: Educational Group Visitors */}
          <div className="bg-[#142038] border border-amber-500/30 rounded-2xl p-5 shadow-xl space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-sky-600/10 rounded-full blur-2xl group-hover:bg-sky-600/20 transition-all" />
            <div className="flex items-center justify-between text-slate-300 text-xs font-semibold">
              <span>Educational Groups</span>
              <span className="p-2 bg-sky-600/20 text-sky-400 rounded-lg">
                <School className="w-4 h-4" />
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-3xl font-black text-sky-300 block">
                {analytics.educationalStudentCount.toLocaleString()} Students
              </span>
              <span className="text-xs text-slate-400 font-medium">
                {analytics.educationalGroupCount} Educational Institutions
              </span>
            </div>
          </div>

        </div>

        {/* Visual Charts & Slot Occupancy Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Package Distribution Breakdown */}
          <div className="lg:col-span-6 bg-[#142038] border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-amber-900/40 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <PieChart className="w-5 h-5 text-amber-400" />
                <span>Ticket Package Sales Distribution</span>
              </h3>
              <span className="text-xs text-amber-400 font-semibold uppercase">{timeframe} Filter</span>
            </div>

            <div className="space-y-4">
              {Object.entries(analytics.packageCounts).map(([pkgName, count]) => {
                const percentage = analytics.totalVisitors > 0
                  ? Math.round((count / analytics.totalVisitors) * 100)
                  : 0;

                return (
                  <div key={pkgName} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold text-slate-200">
                      <span>{pkgName}</span>
                      <span className="text-amber-400">{count} visitors ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-[#0b1325] h-3 rounded-full overflow-hidden border border-slate-700">
                      <div
                        className="bg-gradient-to-r from-orange-600 to-amber-500 h-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Time Slot Occupancy Monitor */}
          <div className="lg:col-span-6 bg-[#142038] border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-amber-900/40 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-400" />
                <span>Time-Slot Occupancy Level</span>
              </h3>
              <span className="text-xs text-slate-400">Max Capacity: 300 / Slot</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(analytics.slotCounts).map(([slotTime, headcount]) => {
                const maxCap = slotTime.includes('07:15') ? 600 : 300; // Laser show max 600
                const fillPercent = Math.min(100, Math.round((headcount / maxCap) * 100));

                return (
                  <div key={slotTime} className="bg-[#0b1325] p-3.5 rounded-xl border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        {slotTime}
                      </span>
                      <span className={`font-semibold text-[11px] px-2 py-0.5 rounded ${
                        fillPercent > 80 ? 'bg-rose-950 text-rose-300 border border-rose-800' : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                      }`}>
                        {headcount} / {maxCap}
                      </span>
                    </div>

                    <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${
                          fillPercent > 80 ? 'bg-rose-500' : 'bg-amber-500'
                        }`}
                        style={{ width: `${Math.max(5, fillPercent)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Real-time Bookings Table */}
        <div className="bg-[#142038] border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-amber-900/40 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Ticket className="w-5 h-5 text-amber-400" />
                <span>Live Bookings & Visitor Records</span>
              </h3>
              <p className="text-xs text-slate-400">
                Filtered records for timeframe: <strong className="text-amber-300 uppercase">{timeframe}</strong>
              </p>
            </div>

            {/* Table Search & Status Filter */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              <div className="relative flex-grow md:flex-grow-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  placeholder="Search Booking ID / Name / Mobile"
                  className="bg-[#0b1325] border border-slate-700 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-[#0b1325] border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-amber-300 focus:outline-none focus:border-amber-400"
              >
                <option value="ALL">All Statuses</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="CHECKED_IN">Checked-In</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-[#0b1325] text-slate-400 uppercase font-semibold border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Booking ID</th>
                  <th className="py-3 px-4">Visitor Name</th>
                  <th className="py-3 px-4">Visit Date & Slot</th>
                  <th className="py-3 px-4">Package</th>
                  <th className="py-3 px-4">Headcount</th>
                  <th className="py-3 px-4">Paid (₹)</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredTableTickets.length > 0 ? (
                  filteredTableTickets.map((t) => (
                    <tr key={t.bookingId} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-amber-400">{t.bookingId}</td>
                      <td className="py-3 px-4">
                        <strong className="text-white block font-bold">{t.name}</strong>
                        <span className="text-[11px] text-slate-400">{t.phone}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="block font-medium text-slate-200">{t.visitDate}</span>
                        <span className="text-[11px] text-amber-300">{t.timeSlot}</span>
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-200 max-w-xs truncate">{t.packageName}</td>
                      <td className="py-3 px-4 font-semibold text-white">
                        {(t.adults || 0) + (t.children || 0) + (t.seniors || 0)} Person(s)
                      </td>
                      <td className="py-3 px-4 font-bold text-amber-400">₹{t.totalPaid}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                          t.isCheckedIn
                            ? 'bg-emerald-950 text-emerald-300 border-emerald-500/30'
                            : t.status === 'CANCELLED'
                            ? 'bg-rose-950 text-rose-300 border-rose-500/30'
                            : 'bg-amber-950 text-amber-300 border-amber-500/30'
                        }`}>
                          {t.isCheckedIn ? 'CHECKED-IN' : t.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        {!t.isCheckedIn && t.status !== 'CANCELLED' && (
                          <div className="flex items-center justify-center gap-1">
                            <button
                              onClick={() => handleQuickCheckIn(t.bookingId)}
                              className="bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1 rounded text-[11px] font-bold transition-all"
                            >
                              Check-In
                            </button>
                            <button
                              onClick={() => handleQuickCancel(t.bookingId)}
                              className="bg-slate-800 hover:bg-rose-900 text-rose-300 px-2 py-1 rounded text-[11px] transition-all"
                            >
                              Cancel
                            </button>
                          </div>
                        )}
                        {t.isCheckedIn && (
                          <span className="text-emerald-400 font-semibold text-[11px] flex items-center justify-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Entered
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="py-8 text-center text-slate-500">
                      No booking records found matching search query and timeframe.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </div>
  );
}
