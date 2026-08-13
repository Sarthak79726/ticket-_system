import React, { useState } from 'react';
import { ticketPackages, timeSlots, addOnServices, promoCoupons } from '../data/ticketPricing';
import { X, Calendar, Clock, Ticket, Users, ShieldCheck, CheckCircle2, QrCode, CreditCard, ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';
import { addNewTicket } from '../data/mockTicketDatabase';
import { sendTicketSMS } from '../services/smsService';
import { dispatchDirectWhatsAppQR } from '../services/whatsappService';

export default function BookingModal({ isOpen, onClose, onBookingSuccess }) {
  const [step, setStep] = useState(1);
  
  // Form state
  const [selectedPackage, setSelectedPackage] = useState(ticketPackages[0]);
  const [visitDate, setVisitDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedSlot, setSelectedSlot] = useState(timeSlots[4]); // default 5-7pm slot
  
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [seniors, setSeniors] = useState(0);
  
  const [selectedAddons, setSelectedAddons] = useState([]);
  
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [idType, setIdType] = useState('Aadhaar Card');
  const [idNumber, setIdNumber] = useState('');

  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  // Pricing calculations
  const adultTotal = adults * selectedPackage.prices.adult;
  const childTotal = children * selectedPackage.prices.child;
  const seniorTotal = seniors * selectedPackage.prices.senior;
  const baseSubtotal = adultTotal + childTotal + seniorTotal;

  const addonTotal = selectedAddons.reduce((sum, addonId) => {
    const item = addOnServices.find((a) => a.id === addonId);
    return sum + (item ? item.price * (adults + children + seniors) : 0);
  }, 0);

  const discountPercent = appliedCoupon ? appliedCoupon.discountPercent : 0;
  const discountAmount = Math.round(((baseSubtotal + addonTotal) * discountPercent) / 100);
  const gstAmount = Math.round(((baseSubtotal + addonTotal - discountAmount) * 0.05)); // 5% GST
  const grandTotal = baseSubtotal + addonTotal - discountAmount + gstAmount;

  const toggleAddon = (addonId) => {
    if (selectedAddons.includes(addonId)) {
      setSelectedAddons(selectedAddons.filter((id) => id !== addonId));
    } else {
      setSelectedAddons([...selectedAddons, addonId]);
    }
  };

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (promoCoupons[code]) {
      setAppliedCoupon({ code, ...promoCoupons[code] });
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code. Try SHAMBHU10 for 10% off.');
      setAppliedCoupon(null);
    }
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      
      const newBooking = {
        bookingId: `SBH-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        visitDate,
        timeSlot: selectedSlot.label,
        packageName: selectedPackage.name,
        name: visitorName || "Valued Visitor",
        phone: visitorPhone || "9876543210",
        email: visitorEmail || "visitor@example.com",
        idType,
        idNumber: idNumber || "XXXX-XXXX-1234",
        adults,
        children,
        seniors,
        addons: selectedAddons,
        totalPaid: grandTotal,
        status: "CONFIRMED",
        bookingTimestamp: new Date().toISOString()
      };

      // Save to LocalStorage & Central Database
      addNewTicket(newBooking);
      sendTicketSMS(newBooking);
      dispatchDirectWhatsAppQR(newBooking);
      const existing = localStorage.getItem('statue_hindubhushan_tickets');
      const ticketsList = existing ? JSON.parse(existing) : [];
      ticketsList.unshift(newBooking);
      localStorage.setItem('statue_hindubhushan_tickets', JSON.stringify(ticketsList));

      onClose();
      onBookingSuccess(newBooking);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 md:p-4 overflow-y-auto">
      <div className="bg-[#142038] border border-amber-500/40 text-white rounded-2xl max-w-3xl w-full my-8 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-[#0b1325] p-4 md:p-5 border-b border-amber-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-orange-600/30 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base md:text-lg text-white">
                Book Monument Entry & Slots
              </h3>
              <p className="text-xs text-amber-400 font-medium">
                Statue of Hindubhushan • Moshi, Pune
              </p>
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Wizard Progress Bar */}
        <div className="bg-[#0f1c36] px-6 py-3 border-b border-slate-700/50 flex items-center justify-between text-xs font-semibold text-slate-400">
          <span className={step >= 1 ? 'text-amber-400' : ''}>1. Package & Date</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className={step >= 2 ? 'text-amber-400' : ''}>2. Slot & Visitors</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className={step >= 3 ? 'text-amber-400' : ''}>3. Add-ons & Details</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className={step >= 4 ? 'text-amber-400' : ''}>4. Payment</span>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto space-y-6">
          
          {/* STEP 1: Package & Date */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Select Visiting Date</label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full bg-[#0b1325] border border-amber-500/40 rounded-xl px-4 py-3 text-sm text-white font-medium focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Choose Ticket Package</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {ticketPackages.map((pkg) => {
                    const isSelected = selectedPackage.id === pkg.id;
                    return (
                      <div
                        key={pkg.id}
                        onClick={() => setSelectedPackage(pkg)}
                        className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between space-y-3 ${
                          isSelected
                            ? 'bg-orange-950/40 border-orange-500 shadow-lg shadow-orange-600/20'
                            : 'bg-[#0b1325] border-slate-700 hover:border-slate-500'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded-full border border-amber-500/30">
                              {pkg.badge}
                            </span>
                            <span className="text-sm font-black text-amber-400">₹{pkg.prices.adult}</span>
                          </div>
                          <h4 className="font-bold text-sm text-white mt-2">{pkg.name}</h4>
                          <p className="text-[11px] text-slate-300 mt-1">{pkg.description}</p>
                        </div>

                        <div className="border-t border-slate-700 pt-2 space-y-1 text-[11px] text-slate-300">
                          {pkg.included.slice(0, 3).map((inc, i) => (
                            <div key={i} className="flex items-center gap-1.5">
                              <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                              <span className="truncate">{inc}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Slot & Visitor Breakdown */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                  <span>Select Time Slot ({visitDate})</span>
                  <span className="text-emerald-400 text-[11px]">● Live Availability</span>
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {timeSlots.map((slot) => {
                    const isSelected = selectedSlot.id === slot.id;
                    const remaining = slot.totalCapacity - slot.booked;
                    return (
                      <button
                        type="button"
                        key={slot.id}
                        onClick={() => setSelectedSlot(slot)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white border-amber-400 shadow-md'
                            : 'bg-[#0b1325] border-slate-700 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-center justify-between font-bold text-xs">
                          <span>{slot.label}</span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] mt-1 opacity-90">
                          <span>{slot.period}</span>
                          <span className="font-semibold text-amber-300">{remaining} slots left</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Visitor Count Selector */}
              <div className="space-y-3 pt-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Visitor Breakdown</label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  
                  {/* Adults */}
                  <div className="bg-[#0b1325] p-4 rounded-xl border border-slate-700 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-sm text-white block">Adults</span>
                      <span className="text-xs text-amber-400">₹{selectedPackage.prices.adult} each</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setAdults(Math.max(1, adults - 1))}
                        className="w-8 h-8 rounded-lg bg-slate-800 text-white font-bold"
                      >
                        -
                      </button>
                      <span className="font-extrabold text-base">{adults}</span>
                      <button
                        type="button"
                        onClick={() => setAdults(adults + 1)}
                        className="w-8 h-8 rounded-lg bg-orange-600 text-white font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="bg-[#0b1325] p-4 rounded-xl border border-slate-700 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-sm text-white block">Children (5-12 yr)</span>
                      <span className="text-xs text-amber-400">₹{selectedPackage.prices.child} each</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setChildren(Math.max(0, children - 1))}
                        className="w-8 h-8 rounded-lg bg-slate-800 text-white font-bold"
                      >
                        -
                      </button>
                      <span className="font-extrabold text-base">{children}</span>
                      <button
                        type="button"
                        onClick={() => setChildren(children + 1)}
                        className="w-8 h-8 rounded-lg bg-orange-600 text-white font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Seniors */}
                  <div className="bg-[#0b1325] p-4 rounded-xl border border-slate-700 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-sm text-white block">Senior (60+ yr)</span>
                      <span className="text-xs text-amber-400">₹{selectedPackage.prices.senior} each</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSeniors(Math.max(0, seniors - 1))}
                        className="w-8 h-8 rounded-lg bg-slate-800 text-white font-bold"
                      >
                        -
                      </button>
                      <span className="font-extrabold text-base">{seniors}</span>
                      <button
                        type="button"
                        onClick={() => setSeniors(seniors + 1)}
                        className="w-8 h-8 rounded-lg bg-orange-600 text-white font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Add-ons & Primary Visitor Details */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* Addons Selection */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Optional Experience Add-ons</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {addOnServices.map((addon) => {
                    const isChecked = selectedAddons.includes(addon.id);
                    return (
                      <div
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer flex items-start gap-3 transition-all ${
                          isChecked
                            ? 'bg-orange-950/40 border-orange-500'
                            : 'bg-[#0b1325] border-slate-700 hover:border-slate-500'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}}
                          className="mt-1 accent-orange-500"
                        />
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-xs text-white">{addon.name}</span>
                            <span className="text-xs font-black text-amber-400">+₹{addon.price}/p</span>
                          </div>
                          <p className="text-[11px] text-slate-300 mt-0.5">{addon.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Visitor Contact Info Form */}
              <div className="space-y-3 pt-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Primary Visitor Details</label>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-300 font-semibold">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Patil"
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                      className="w-full bg-[#0b1325] border border-amber-500/40 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 font-semibold">Mobile Phone (For E-Ticket SMS) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="98230XXXXX"
                      value={visitorPhone}
                      onChange={(e) => setVisitorPhone(e.target.value)}
                      className="w-full bg-[#0b1325] border border-amber-500/40 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 font-semibold">Email Address (For Printable PDF) *</label>
                    <input
                      type="email"
                      required
                      placeholder="rahul.patil@example.com"
                      value={visitorEmail}
                      onChange={(e) => setVisitorEmail(e.target.value)}
                      className="w-full bg-[#0b1325] border border-amber-500/40 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 font-semibold">Government ID Proof Type</label>
                    <select
                      value={idType}
                      onChange={(e) => setIdType(e.target.value)}
                      className="w-full bg-[#0b1325] border border-amber-500/40 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500"
                    >
                      <option>Aadhaar Card</option>
                      <option>Driving License</option>
                      <option>Voter ID</option>
                      <option>Passport (Foreign National)</option>
                    </select>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* STEP 4: Review Order & Payment */}
          {step === 4 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* Order Invoice Summary */}
              <div className="bg-[#0b1325] p-5 rounded-2xl border border-amber-500/30 space-y-3">
                <h4 className="font-bold text-sm text-amber-400 border-b border-slate-700 pb-2">
                  Booking Summary Invoice
                </h4>

                <div className="space-y-1.5 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span>Package:</span>
                    <strong className="text-white">{selectedPackage.name}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Date & Slot:</span>
                    <strong className="text-amber-300">{visitDate} ({selectedSlot.label})</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Visitors:</span>
                    <span>{adults} Adults, {children} Children, {seniors} Seniors</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Base Ticket Fare:</span>
                    <span>₹{baseSubtotal}</span>
                  </div>
                  {addonTotal > 0 && (
                    <div className="flex justify-between">
                      <span>Experience Add-ons:</span>
                      <span>₹{addonTotal}</span>
                    </div>
                  )}
                  {appliedCoupon && (
                    <div className="flex justify-between text-emerald-400 font-semibold">
                      <span>Promo Discount ({appliedCoupon.code}):</span>
                      <span>- ₹{discountAmount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>GST & PCMC Cess (5%):</span>
                    <span>+ ₹{gstAmount}</span>
                  </div>
                </div>

                <div className="border-t border-slate-700 pt-2 flex justify-between items-center">
                  <span className="text-sm font-bold text-white">Grand Total Amount:</span>
                  <span className="text-2xl font-black text-amber-400">₹{grandTotal}</span>
                </div>
              </div>

              {/* Coupon Discount Code Field */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter Promo Code (Try SHAMBHU10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 bg-[#0b1325] border border-amber-500/40 rounded-xl px-3.5 py-2 text-xs text-white font-mono uppercase focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="btn-outline-saffron text-xs px-4 py-2 font-bold"
                >
                  Apply Code
                </button>
              </div>
              {couponError && <p className="text-[11px] text-red-400">{couponError}</p>}
              {appliedCoupon && <p className="text-[11px] text-emerald-400 font-semibold">✓ Promo applied: {appliedCoupon.description}</p>}

              {/* Payment Method Selector */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Select Payment Method</label>
                
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      paymentMethod === 'upi'
                        ? 'bg-orange-950/50 border-orange-500 text-amber-300 font-bold'
                        : 'bg-[#0b1325] border-slate-700 text-slate-400'
                    }`}
                  >
                    <QrCode className="w-5 h-5 mx-auto mb-1 text-orange-400" />
                    <span className="text-xs">BHIM UPI / QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      paymentMethod === 'card'
                        ? 'bg-orange-950/50 border-orange-500 text-amber-300 font-bold'
                        : 'bg-[#0b1325] border-slate-700 text-slate-400'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 mx-auto mb-1 text-orange-400" />
                    <span className="text-xs">Debit / Credit Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      paymentMethod === 'netbanking'
                        ? 'bg-orange-950/50 border-orange-500 text-amber-300 font-bold'
                        : 'bg-[#0b1325] border-slate-700 text-slate-400'
                    }`}
                  >
                    <ShieldCheck className="w-5 h-5 mx-auto mb-1 text-orange-400" />
                    <span className="text-xs">Net Banking</span>
                  </button>
                </div>

                {/* Simulated Payment Gateway Notice */}
                {paymentMethod === 'upi' && (
                  <div className="bg-[#0b1325] p-4 rounded-xl border border-amber-500/20 text-center space-y-2">
                    <p className="text-xs text-slate-300">Scan QR Code or pay via GPay / PhonePe / Paytm</p>
                    <div className="w-28 h-28 bg-white p-2 rounded-lg mx-auto flex items-center justify-center">
                      <QrCode className="w-24 h-24 text-slate-900" />
                    </div>
                    <p className="text-[11px] text-amber-400 font-mono">UPI ID: pcmc.shambhushrishti@sbi</p>
                  </div>
                )}
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        <div className="bg-[#0b1325] p-4 md:p-5 border-t border-amber-500/30 flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="btn-outline-saffron text-xs px-4 py-2.5 rounded-xl font-bold flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="btn-saffron text-xs px-6 py-2.5 rounded-xl font-bold flex items-center gap-1.5"
            >
              <span>Continue</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handlePaymentSubmit}
              disabled={isProcessing}
              className="btn-saffron text-xs px-8 py-3 rounded-xl font-extrabold flex items-center gap-2 shadow-xl shadow-orange-600/40"
            >
              {isProcessing ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Processing Payment...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>PAY ₹{grandTotal} & GENERATE E-TICKET</span>
                </>
              )}
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
