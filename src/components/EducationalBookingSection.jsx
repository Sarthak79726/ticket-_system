import React, { useState } from 'react';
import { School, Users, Bus, Calculator, CheckCircle2, FileText, Send, Sparkles } from 'lucide-react';

export default function EducationalBookingSection() {
  const [studentCount, setStudentCount] = useState(45);
  const [facultyCount, setFacultyCount] = useState(4);
  const [selectedPackage, setSelectedPackage] = useState('museum-statue');
  const [submittedRef, setSubmittedRef] = useState(null);

  const [formData, setFormData] = useState({
    instituteName: '',
    boardType: 'State Board (SSC/HSC)',
    contactPerson: '',
    designation: 'Principal / HOD',
    email: '',
    phone: '',
    visitDate: '',
    city: 'Pune',
    notes: ''
  });

  // Calculate pricing
  // Standard student rate: ₹20 per student (40% discount off standard ₹50)
  // Faculty: ₹30 per faculty
  const studentRate = selectedPackage === 'combo' ? 80 : 20;
  const facultyRate = selectedPackage === 'combo' ? 120 : 30;

  const totalStudentCost = studentCount * studentRate;
  const totalFacultyCost = facultyCount * facultyRate;
  const grandTotal = totalStudentCost + totalFacultyCost;

  const handleSubmit = (e) => {
    e.preventDefault();
    const refCode = `EDU-PCMC-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
  };

  return (
    <section id="educational-institutes" className="section-padding bg-[#0b1325] text-white relative">
      
      <div className="space-y-10 max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-amber-500 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <School className="w-3.5 h-3.5" />
            <span>School & College Group Portal</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Booking for <span className="gold-gradient-text">Educational Institutes</span>
          </h2>
          <p className="text-slate-300 text-sm md:text-base">
            Special concessional rates, priority slot allocation, free bus parking, and expert guided heritage walks for students.
          </p>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="dark-card p-5 border border-amber-500/20 text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-orange-600/20 text-orange-400 flex items-center justify-center mx-auto font-bold text-lg">
              40%
            </div>
            <h4 className="font-bold text-sm text-white">Student Concession</h4>
            <p className="text-xs text-slate-400">Flat 40% discount on entry tickets for verified schools & colleges.</p>
          </div>

          <div className="dark-card p-5 border border-amber-500/20 text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
              <Bus className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-white">Free Bus Parking</h4>
            <p className="text-xs text-slate-400">Dedicated bus bays with zero parking fee for official institute buses.</p>
          </div>

          <div className="dark-card p-5 border border-amber-500/20 text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-orange-600/20 text-orange-400 flex items-center justify-center mx-auto">
              <Users className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-white">Dedicated Heritage Guide</h4>
            <p className="text-xs text-slate-400">Complimentary Maratha history guide for group size above 50 students.</p>
          </div>

          <div className="dark-card p-5 border border-amber-500/20 text-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
              <FileText className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-white">Official Tax Invoice</h4>
            <p className="text-xs text-slate-400">GST-compliant institutional invoice for school audit accounting.</p>
          </div>
        </div>

        {/* Main Section: Calculator + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Calculator Card */}
          <div className="lg:col-span-5 dark-card p-6 border border-amber-500/30 space-y-6">
            <div className="border-b border-slate-700/60 pb-3 flex items-center justify-between">
              <h3 className="font-bold text-lg text-white flex items-center gap-2">
                <Calculator className="w-5 h-5 text-amber-400" />
                <span>Group Cost Calculator</span>
              </h3>
              <span className="text-xs text-amber-400 font-semibold">Live Estimate</span>
            </div>

            {/* Package Selection */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300">Package Type</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedPackage('museum-statue')}
                  className={`p-3 rounded-xl text-left border text-xs font-medium transition-all ${
                    selectedPackage === 'museum-statue'
                      ? 'border-orange-500 bg-orange-950/40 text-amber-300'
                      : 'border-slate-700 bg-slate-900 text-slate-400'
                  }`}
                >
                  <strong className="block text-white">Standard Tour</strong>
                  <span>Statue + Museum (₹20/std)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedPackage('combo')}
                  className={`p-3 rounded-xl text-left border text-xs font-medium transition-all ${
                    selectedPackage === 'combo'
                      ? 'border-orange-500 bg-orange-950/40 text-amber-300'
                      : 'border-slate-700 bg-slate-900 text-slate-400'
                  }`}
                >
                  <strong className="block text-white">Royal Combo</strong>
                  <span>Statue + VR + Show (₹80/std)</span>
                </button>
              </div>
            </div>

            {/* Inputs */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                  <span>Number of Students</span>
                  <span className="text-amber-400">{studentCount} Students</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="500"
                  value={studentCount}
                  onChange={(e) => setStudentCount(parseInt(e.target.value))}
                  className="w-full accent-orange-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                  <span>Faculty / Teachers</span>
                  <span className="text-amber-400">{facultyCount} Teachers</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={facultyCount}
                  onChange={(e) => setFacultyCount(parseInt(e.target.value))}
                  className="w-full accent-orange-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Cost Breakdown Box */}
            <div className="bg-[#0b1325] p-4 rounded-xl border border-amber-500/20 space-y-2 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Students ({studentCount} × ₹{studentRate}):</span>
                <span className="font-semibold text-white">₹{totalStudentCost}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Faculty ({facultyCount} × ₹{facultyRate}):</span>
                <span className="font-semibold text-white">₹{totalFacultyCost}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Bus Parking Fee:</span>
                <span className="font-semibold text-emerald-400">FREE</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Tour Guide Service:</span>
                <span className="font-semibold text-emerald-400">INCLUDED</span>
              </div>

              <div className="border-t border-slate-700 pt-2 flex justify-between text-sm font-extrabold text-amber-400">
                <span>Estimated Total Fee:</span>
                <span className="text-lg">₹{grandTotal}</span>
              </div>
            </div>

          </div>

          {/* Booking Form Card */}
          <div className="lg:col-span-7 dark-card p-6 border border-amber-500/30 space-y-5">
            {submittedRef ? (
              <div className="text-center py-10 space-y-4 animate-in zoom-in-95 duration-200">
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-white">Educational Booking Submitted!</h3>
                <p className="text-slate-300 text-sm max-w-md mx-auto">
                  Your institutional group reservation request has been registered with PCMC Shambhu Srishti Desk.
                </p>
                <div className="bg-[#0b1325] p-4 rounded-xl max-w-sm mx-auto border border-amber-500/40 space-y-1">
                  <p className="text-xs text-slate-400 uppercase font-semibold">Institutional Approval Reference Code</p>
                  <p className="text-xl font-mono font-black text-amber-400 tracking-wider">{submittedRef}</p>
                </div>
                <p className="text-xs text-slate-400">
                  Our Educational Relations Officer will contact <strong className="text-white">{formData.phone}</strong> within 4 business hours to issue official tax invoice.
                </p>
                <button
                  onClick={() => setSubmittedRef(null)}
                  className="btn-saffron text-xs px-6 py-2.5 rounded-xl font-bold mt-2"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-slate-700/60 pb-2">
                  <h3 className="font-bold text-lg text-white">Official Request Form</h3>
                  <p className="text-xs text-slate-400">Fill institute details for priority booking approval</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">Institute / School Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Modern High School, Pune"
                      value={formData.instituteName}
                      onChange={(e) => setFormData({ ...formData, instituteName: e.target.value })}
                      className="w-full bg-[#0b1325] border border-amber-500/30 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">Board / University *</label>
                    <select
                      value={formData.boardType}
                      onChange={(e) => setFormData({ ...formData, boardType: e.target.value })}
                      className="w-full bg-[#0b1325] border border-amber-500/30 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                    >
                      <option>State Board (SSC/HSC)</option>
                      <option>CBSE Board</option>
                      <option>ICSE / IB Board</option>
                      <option>Savitribai Phule Pune University (SPPU)</option>
                      <option>Autonomous / Private University</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">Contact Coordinator Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Prof. Ramesh Shinde"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      className="w-full bg-[#0b1325] border border-amber-500/30 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">Official Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="98220XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#0b1325] border border-amber-500/30 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">Official Email ID *</label>
                    <input
                      type="email"
                      required
                      placeholder="principal@school.edu.in"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#0b1325] border border-amber-500/30 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">Intended Visit Date *</label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.visitDate}
                      onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                      className="w-full bg-[#0b1325] border border-amber-500/30 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Special Instructions / Requests</label>
                  <textarea
                    rows="2"
                    placeholder="Require audio guide in Marathi, wheel-chair arrangements..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-[#0b1325] border border-amber-500/30 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-saffron py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>SUBMIT EDUCATIONAL BOOKING REQUEST</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
