import React, { useState } from 'react';
import HeaderNavbar from './components/HeaderNavbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import AttractionsSection from './components/AttractionsSection';
import PlanMyDaySection from './components/PlanMyDaySection';
import EducationalBookingSection from './components/EducationalBookingSection';
import FindCancelTicketSection from './components/FindCancelTicketSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import ETicketModal from './components/ETicketModal';
import SMSNotificationToast from './components/SMSNotificationToast';
import { sendTicketSMS } from './services/smsService';

// Organization Admin Components
import AdminHeader from './components/AdminPanel/AdminHeader';
import QRScannerSection from './components/AdminPanel/QRScannerSection';
import AnalyticsDashboardSection from './components/AdminPanel/AnalyticsDashboardSection';
import UserQueriesSection from './components/AdminPanel/UserQueriesSection';

export default function App() {
  const [panelMode, setPanelMode] = useState('audience'); // 'audience' | 'organization'
  const [adminTab, setAdminTab] = useState('scanner'); // 'scanner' | 'analytics' | 'queries'
  const [activeTab, setActiveTab] = useState('home');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [activeETicket, setActiveETicket] = useState(null);
  const [activeSMSData, setActiveSMSData] = useState(null);

  const handleOpenBookingModal = () => {
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
  };

  const handleBookingSuccess = async (newTicket) => {
    setActiveETicket(newTicket);
    const sms = await sendTicketSMS(newTicket);
    setActiveSMSData(sms);
  };

  const handleOpenETicketModal = (ticketObj) => {
    setActiveETicket(ticketObj);
  };

  const handleCloseETicketModal = () => {
    setActiveETicket(null);
  };

  return (
    <div className="min-h-screen bg-[#0b1325] text-slate-100 font-sans selection:bg-orange-500 selection:text-white relative">
      
      {/* Live Incoming Mobile SMS Toast Alert */}
      <SMSNotificationToast
        smsData={activeSMSData}
        onClose={() => setActiveSMSData(null)}
      />

      {panelMode === 'organization' ? (
        /* ================= ORGANIZATION ADMIN PANEL ================= */
        <div>
          <AdminHeader
            adminTab={adminTab}
            setAdminTab={setAdminTab}
            onSwitchToAudience={() => setPanelMode('audience')}
            onRefreshData={() => {
              setAdminTab((prev) => prev);
            }}
          />

          <main>
            {adminTab === 'scanner' ? (
              <QRScannerSection />
            ) : adminTab === 'analytics' ? (
              <AnalyticsDashboardSection />
            ) : (
              <UserQueriesSection />
            )}
          </main>
        </div>
      ) : (
        /* ================= AUDIENCE / VISITOR PORTAL ================= */
        <div>
          {/* Header & Navbar */}
          <HeaderNavbar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onOpenBookingModal={handleOpenBookingModal}
            onSwitchToAdmin={() => setPanelMode('organization')}
          />

          {/* Main Content Body */}
          <main>
            {/* Hero Section */}
            <HeroSection onOpenBookingModal={handleOpenBookingModal} />

            {/* About Section */}
            <AboutSection />

            {/* Key Attractions & Museum Section */}
            <AttractionsSection onOpenBookingModal={handleOpenBookingModal} />

            {/* Plan My Day Section */}
            <PlanMyDaySection onOpenBookingModal={handleOpenBookingModal} />

            {/* Educational Institutes Portal Section */}
            <EducationalBookingSection />

            {/* Find & Cancel Ticket Search Section */}
            <FindCancelTicketSection onOpenETicketModal={handleOpenETicketModal} />

            {/* FAQs Section */}
            <FAQSection />

            {/* Contact & Map Section */}
            <ContactSection />
          </main>

          {/* Cultural Footer */}
          <Footer
            setActiveTab={setActiveTab}
            onOpenBookingModal={handleOpenBookingModal}
          />
        </div>
      )}

      {/* Booking Slot Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={handleCloseBookingModal}
        onBookingSuccess={handleBookingSuccess}
      />

      {/* E-Ticket Display Modal */}
      <ETicketModal
        ticket={activeETicket}
        onClose={handleCloseETicketModal}
        onSendSMS={(smsData) => setActiveSMSData(smsData)}
      />

    </div>
  );
}
