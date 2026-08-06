import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Layout Components
import TopHeader from './components/layout/TopHeader';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingActions from './components/layout/FloatingActions';
import AppointmentModal from './components/common/AppointmentModal';
import EnquiryModal from './components/common/EnquiryModal';

// Pages
import HomePage from './pages/HomePage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import TechnologiesPage from './pages/TechnologiesPage';
import TechnologyDetailPage from './pages/TechnologyDetailPage';
import BranchesPage from './pages/BranchesPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import ContactPage from './pages/ContactPage';

// Auto Scroll to Top Component
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [selectedBranchId, setSelectedBranchId] = useState(null);

  const handleOpenAppointment = (branchId = null) => {
    setSelectedBranchId(branchId);
    setAppointmentOpen(true);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen font-sans bg-slate-50 text-slate-800 antialiased selection:bg-sky-600 selection:text-white">
        
        {/* Top Emergency Header */}
        <TopHeader onOpenEnquiry={() => setEnquiryOpen(true)} />

        {/* Sticky Main Navbar (Strict 6 Required Items + Logo to Home) */}
        <Navbar onOpenAppointment={() => handleOpenAppointment()} />

        {/* Dynamic Route View */}
        <main className="flex-grow">
          <Routes>
            {/* 1. Home Page */}
            <Route
              path="/"
              element={
                <HomePage
                  onOpenAppointment={() => handleOpenAppointment()}
                  onOpenEnquiry={() => setEnquiryOpen(true)}
                />
              }
            />

            {/* 2. Services Dropdown Details Page (/services/:slug) */}
            <Route
              path="/services/:slug"
              element={<ServiceDetailPage onOpenAppointment={() => handleOpenAppointment()} />}
            />

            {/* 3. Technologies Page (/technologies) & Detail Page (/technologies/:slug) */}
            <Route
              path="/technologies"
              element={<TechnologiesPage onOpenAppointment={() => handleOpenAppointment()} />}
            />
            <Route
              path="/technologies/:slug"
              element={<TechnologyDetailPage onOpenAppointment={() => handleOpenAppointment()} />}
            />

            {/* 4. Our Branches Page (/branches) */}
            <Route
              path="/branches"
              element={<BranchesPage onOpenAppointment={(branchId) => handleOpenAppointment(branchId)} />}
            />

            {/* 5. Blog Page (/blog) & Details (/blog/:slug) */}
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />

            {/* 6. Contact Us Page (/contact) */}
            <Route
              path="/contact"
              element={<ContactPage onOpenAppointment={() => handleOpenAppointment()} />}
            />

            {/* Fallback to Home */}
            <Route
              path="*"
              element={
                <HomePage
                  onOpenAppointment={() => handleOpenAppointment()}
                  onOpenEnquiry={() => setEnquiryOpen(true)}
                />
              }
            />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Floating Action Buttons (Fixed Book Appointment, WhatsApp & Emergency Call) */}
        <FloatingActions onOpenAppointment={() => handleOpenAppointment()} />

        {/* Global Multi-Step 6-Step Appointment Modal */}
        <AppointmentModal
          isOpen={appointmentOpen}
          onClose={() => setAppointmentOpen(false)}
          initialBranchId={selectedBranchId}
        />

        {/* Global Quick Enquiry Modal */}
        <EnquiryModal
          isOpen={enquiryOpen}
          onClose={() => setEnquiryOpen(false)}
        />

      </div>
    </Router>
  );
}

export default App;
