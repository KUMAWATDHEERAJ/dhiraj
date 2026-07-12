import React from 'react';
import { useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import CartView from './pages/CartView';
import DashboardView from './pages/DashboardView';
import ContactView from './pages/ContactView';
import AdminView from './pages/AdminView';
import CompareModal from './components/CompareModal';
import LoginModal from './components/LoginModal';
import { Sparkles, MessageCircle, ShieldAlert, Award, FileText, Check } from 'lucide-react';
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
  const { activeTab, setActiveTab, language } = useApp();

  // Render the current active view
  const renderView = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage />;
      case 'cart':
        return <CartView />;
      case 'dashboard':
        return <DashboardView />;
      case 'contact':
        return <ContactView />;
      case 'admin':
        return <AdminView />;
      case 'compare':
        return <CompareModal />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-luxury-black text-luxury-ivory font-sans flex flex-col justify-between selection:bg-luxury-gold selection:text-luxury-black">
      
      {/* Global Luxurious Navbar */}
      <Navbar />

      {/* Main Body view */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in duration-200">
        
        {/* Render active subpage */}
        {renderView()}

      </main>

      {/* Persistent Compare Floating dialog helper (Renders conditionally) */}
      <CompareModal />

      {/* Global OTP Login Dialog popup */}
      <LoginModal />

      {/* Floating Instant Bulk WhatsApp helpline */}
      <a 
        href="https://wa.me/919784105240?text=Hi%20Bhumika%20Beauty%2C%20I%20want%20to%20get%20bulk%20quotes%20for%20cosmetics."
        target="_blank"
        rel="noreferrer"
        title="WhatsApp Support Sourcing Helpline"
        className="fixed bottom-6 right-6 z-50 p-4 bg-[#25D366] text-luxury-black hover:bg-emerald-400 rounded-full shadow-2xl hover:scale-105 transition-transform flex items-center gap-2 font-bold text-xs"
      >
        <MessageCircle size={20} />
        <span className="hidden md:inline">Salon Desk</span>
      </a>

      {/* Premium Corporate Sourcing Footer */}
      <footer className="bg-luxury-chocolate border-t border-luxury-gold-light/20 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-xs text-luxury-ivory/80">
          
          {/* Col 1: Brand Brand */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold text-luxury-ivory tracking-wider flex items-center gap-1">
              <Sparkles className="text-luxury-gold" size={16} />
              BHUMIKA BEAUTY WHOLESALE
            </h3>
            <p className="leading-relaxed text-luxury-ivory/70">
              India's trusted bulk supplier serving 5,000+ parlours, cosmetic retailers, and salon chains across the nation. Providing guaranteed authenticity with instant GST claims.
            </p>
            <div className="flex items-center gap-2 text-[10px] text-luxury-gold-light">
              <Award size={14} />
              <span>ISO 9001:2015 Sourcing Partner</span>
            </div>
          </div>

          {/* Col 2: Navigation categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-luxury-gold-light uppercase tracking-wider">
              Popular Slabs Categories
            </h4>
            <ul className="space-y-1.5 text-luxury-ivory/70 font-medium">
              <li><button onClick={() => { setActiveTab('home'); }} className="hover:text-luxury-gold">Rica Brazilian & Liposoluble Wax</button></li>
              <li><button onClick={() => { setActiveTab('home'); }} className="hover:text-luxury-gold">O3+ Bridal Facial Kits</button></li>
              <li><button onClick={() => { setActiveTab('home'); }} className="hover:text-luxury-gold">L'Oreal Hair Spa & Serums</button></li>
              <li><button onClick={() => { setActiveTab('home'); }} className="hover:text-luxury-gold">VLCC Gold Facial Range</button></li>
              <li><button onClick={() => { setActiveTab('home'); }} className="hover:text-luxury-gold">Streax Hair Developer & Color</button></li>
            </ul>
          </div>

          {/* Col 3: Quick links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-luxury-gold-light uppercase tracking-wider">
              Distributor Logistics Hub
            </h4>
            <ul className="space-y-1.5 text-luxury-ivory/70 font-medium">
              <li><button onClick={() => setActiveTab('home')} className="hover:text-luxury-gold">Home Catalogue</button></li>
              <li><button onClick={() => setActiveTab('cart')} className="hover:text-luxury-gold">My Basket</button></li>
              <li><button onClick={() => setActiveTab('dashboard')} className="hover:text-luxury-gold">Authorized Dashboard</button></li>
              <li><button onClick={() => setActiveTab('contact')} className="hover:text-luxury-gold">Bulk Sourcing Desk</button></li>
              <li><button onClick={() => setActiveTab('admin')} className="hover:text-luxury-gold">Admin Portal</button></li>
            </ul>
          </div>

          {/* Col 4: Dispatch policy details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-luxury-gold-light uppercase tracking-wider">
              Verified Wholesale Policies
            </h4>
            <div className="space-y-2 leading-relaxed text-luxury-ivory/70">
              <p>
                <strong>GST Invoices:</strong> All bulk cosmetic shipments are packaged with 100% genuine tax breakdown sheets for convenient claims processing.
              </p>
              <p>
                <strong>Payment Networks:</strong> BHIM-UPI, Corporate Bank Wire, Mastercard, Visa, and secured Cash on Delivery.
              </p>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-luxury-gold-light/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-luxury-ivory/50">
          <span>&copy; {new Date().getFullYear()} Bhumika Beauty Wholesale Private Limited. All Rights Reserved.</span>
          <div className="flex gap-4">
            <span>GSTIN: 07AABCB8899Z1ZX</span>
            <span>Toll Free: +91 97841 05240</span>
          </div>
        </div>
      </footer>

      {/* Vercel Speed Insights */}
      <SpeedInsights />

    </div>
  );
}
