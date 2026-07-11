import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  ShoppingCart, 
  User, 
  Heart, 
  Languages, 
  Mic, 
  QrCode, 
  Sliders, 
  PhoneCall, 
  Sparkles,
  HelpCircle,
  Menu,
  X
} from 'lucide-react';

const Navbar: React.FC = () => {
  const { 
    currentUser, 
    setLoginModalOpen, 
    searchQuery, 
    setSearchQuery, 
    cart, 
    wishlist, 
    language, 
    setLanguage, 
    activeTab, 
    setActiveTab,
    getCartSummary
  } = useApp();

  const [voiceActive, setVoiceActive] = useState(false);
  const [scannerActive, setScannerActive] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartSummary = getCartSummary();

  const toggleLanguage = () => {
    setLanguage(language === 'EN' ? 'HI' : 'EN');
  };

  const startVoiceSearch = () => {
    setVoiceActive(true);
    // Simulate voice listening and finding query
    const voiceQueries = ['Facial Kit', 'L\'Oreal Professional', 'Waxing Roller', 'Hair Spa Cream'];
    setTimeout(() => {
      const randomQuery = voiceQueries[Math.floor(Math.random() * voiceQueries.length)];
      setSearchQuery(randomQuery);
      setVoiceActive(false);
    }, 1500);
  };

  const simulateBarcodeScan = (sku: string) => {
    setSearchQuery(sku);
    setScannerActive(false);
  };

  return (
    <nav className="sticky top-0 z-40 bg-luxury-black/95 backdrop-blur-md border-b border-luxury-gold-light/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Brand Brand */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-luxury-gold-light hover:text-white transition-colors"
            >
              <Menu size={22} />
            </button>
            <div 
              onClick={() => { setActiveTab('home'); setSearchQuery(''); }}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <svg viewBox="0 0 100 100" className="w-11 h-11 drop-shadow-lg group-hover:scale-105 transition-transform duration-300" id="bhumika-luxury-logo">
                <defs>
                  <radialGradient id="logo-bg" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#2c1a1d" />
                    <stop offset="100%" stopColor="#120a0b" />
                  </radialGradient>
                  <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f6ecc9" />
                    <stop offset="35%" stopColor="#dfba4f" />
                    <stop offset="70%" stopColor="#be9329" />
                    <stop offset="100%" stopColor="#9a6e15" />
                  </linearGradient>
                </defs>
                
                {/* Background Circle */}
                <circle cx="50" cy="50" r="48" fill="url(#logo-bg)" />
                
                {/* Outer Gold Ring */}
                <circle cx="50" cy="50" r="41.5" fill="none" stroke="url(#gold-grad)" strokeWidth="2" opacity="0.95" />
                
                {/* Inner Spacer */}
                <circle cx="50" cy="50" r="39.5" fill="none" stroke="#120a0b" strokeWidth="0.8" />
                
                {/* The Stylized 'B' Logo and Silhouette of Woman Profile */}
                <g transform="translate(1, -1)">
                  {/* Vertical pillar of the 'B' */}
                  <path 
                    d="M 39 21 L 39 80 C 39 80.5 39.5 81 40 81 L 43 81 C 43.5 81 44 80.5 44 80 L 44 21 C 44 20.5 43.5 20 43 20 L 40 20 C 39.5 20 39 20.5 39 21 Z" 
                    fill="url(#gold-grad)" 
                  />
                  
                  {/* Upper loop of 'B' */}
                  <path 
                    d="M 44 26.5 C 55 26.5, 62 31.5, 62 40.5 C 62 47.5, 55 52.5, 44 53" 
                    fill="none" 
                    stroke="url(#gold-grad)" 
                    strokeWidth="4.5" 
                    strokeLinecap="round" 
                  />
                  
                  {/* Silhouette profile details (facing left, nestled inside 'B') */}
                  <path 
                    d="M 44 48 
                       C 42 49, 41.5 50, 41 51
                       C 40.2 52.5, 41.5 53.5, 42.5 53.5 
                       C 41.2 54.5, 40 55.5, 40.2 57
                       C 40.5 58.5, 42.5 58.8, 43.5 58.8 
                       C 41.5 60.5, 41.8 62.5, 42.5 63.5 
                       C 43.5 65, 47 66.5, 50 68 
                       C 53 69.5, 54.5 73, 53.5 76.5 
                       C 56 76.5, 59 74.5, 60 71
                       C 61.5 66.5, 60.5 60.5, 59.5 57
                       C 58.5 53.5, 55 51, 48 48.5 Z" 
                    fill="url(#gold-grad)" 
                  />
                  
                  {/* Flowing hair forming lower loop of 'B' and sweeping right */}
                  <path 
                    d="M 44 53 
                       C 56 53, 76 58.5, 76 70.5 
                       C 76 78.5, 67.5 81.5, 57.5 81.5 
                       C 53 81.5, 48.5 80.5, 44.5 79.5
                       C 48 76.5, 49.5 72.5, 48.5 68.5
                       C 51 66.5, 53.5 64, 55.5 60.5
                       C 57.5 56.5, 54 53.5, 44 53 Z" 
                    fill="url(#gold-grad)" 
                  />
                  
                  {/* Eyelash detail (Closed Eye) */}
                  <path 
                    d="M 43.5 51 C 44.5 51.5, 45.5 52.5, 46 53.5" 
                    stroke="#231315" 
                    strokeWidth="0.8" 
                    strokeLinecap="round" 
                    fill="none" 
                  />
                  
                  {/* Hair strands detail inside lower loop */}
                  <path 
                    d="M 50 56.5 C 57 58.5, 64 62, 65 67 C 66 71, 63 74, 58 75.5" 
                    stroke="url(#gold-grad)" 
                    strokeWidth="1.2" 
                    strokeLinecap="round" 
                    fill="none" 
                    opacity="0.8"
                  />
                  <path 
                    d="M 54 61 C 60 63, 65 67.5, 66 71 C 67 74, 63.5 77, 59 78" 
                    stroke="url(#gold-grad)" 
                    strokeWidth="1" 
                    strokeLinecap="round" 
                    fill="none" 
                    opacity="0.6"
                  />
                </g>
              </svg>
              <div>
                <h1 className="text-xl font-black text-luxury-ivory tracking-wider leading-none">
                  BHUMIKA <span className="text-luxury-gold-light">BEAUTY</span>
                </h1>
                <span className="text-[9px] font-black tracking-widest text-luxury-gold/70 block mt-0.5 uppercase">
                  {language === 'EN' ? 'WHOLESALE B2B INDIA' : 'थोक वितरक भारत'}
                </span>
              </div>
            </div>
          </div>

          {/* Search bar with Voice & SKU Scan simulators */}
          <div className="hidden md:flex flex-1 max-w-xl mx-6">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={language === 'EN' ? "Search Rica, O3+, L'Oreal, facial kits..." : "रीका, ओ३+, लोरियल, फेशियल किट्स खोजें..."}
                className="w-full pl-10 pr-20 py-2.5 bg-luxury-chocolate/55 border border-luxury-gold-light/30 rounded-xl text-xs text-luxury-ivory placeholder-luxury-ivory/40 focus:outline-none focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold"
              />
              <Search className="absolute left-3 top-3 text-luxury-gold-light/60" size={16} />
              
              {/* Mic and SKU Controls inside the search input */}
              <div className="absolute right-2 top-1.5 flex items-center gap-1">
                <button 
                  onClick={startVoiceSearch}
                  title={language === 'EN' ? "Voice Search Simulator" : "आवाज खोज"}
                  className={`p-1.5 rounded-lg text-luxury-gold hover:bg-luxury-burgundy/30 transition-colors ${voiceActive ? 'animate-bounce text-rose-400 bg-rose-500/10' : ''}`}
                >
                  <Mic size={15} />
                </button>
                <button 
                  onClick={() => setScannerActive(!scannerActive)}
                  title={language === 'EN' ? "SKU Barcode Simulator" : "बारकोड खोज"}
                  className="p-1.5 rounded-lg text-luxury-gold hover:bg-luxury-burgundy/30 transition-colors"
                >
                  <QrCode size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* Action Links & Navigation */}
          <div className="flex items-center gap-1.5 md:gap-3">
            
            {/* Language Selection */}
            <button 
              onClick={toggleLanguage}
              title={language === 'EN' ? "Switch to Hindi" : "अंग्रेजी में बदलें"}
              className="p-2 rounded-xl text-luxury-gold-light hover:bg-luxury-burgundy/20 transition-all flex items-center gap-1 text-xs font-bold"
            >
              <Languages size={18} />
              <span>{language}</span>
            </button>

            {/* Quick Contact Desk */}
            <button 
              onClick={() => setActiveTab('contact')}
              className={`p-2 rounded-xl text-luxury-gold-light hover:bg-luxury-burgundy/20 transition-all flex items-center gap-1.5 text-xs font-semibold ${activeTab === 'contact' ? 'bg-luxury-burgundy/30 text-white border border-luxury-gold/25' : ''}`}
            >
              <PhoneCall size={16} />
              <span className="hidden lg:inline">{language === 'EN' ? 'Support' : 'सहायता'}</span>
            </button>

            {/* Admin toggle panel */}
            <button 
              onClick={() => setActiveTab('admin')}
              className={`p-2 rounded-xl text-luxury-gold-light hover:bg-luxury-burgundy/20 transition-all flex items-center gap-1.5 text-xs font-semibold ${activeTab === 'admin' ? 'bg-luxury-burgundy/30 text-white border border-luxury-gold/25' : ''}`}
            >
              <Sliders size={16} />
              <span className="hidden lg:inline">{language === 'EN' ? 'Admin Portal' : 'एडमिन'}</span>
            </button>

            <span className="h-6 w-px bg-luxury-gold-light/20 mx-1"></span>

            {/* Wishlist Link */}
            <button 
              onClick={() => setActiveTab('home')} // Wishlist toggling or we scroll to saved items
              className="p-2 rounded-xl text-luxury-gold-light hover:bg-luxury-burgundy/20 transition-all relative"
            >
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center border border-luxury-chocolate animate-pulse">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Link */}
            <button 
              onClick={() => setActiveTab('cart')}
              className={`p-2.5 rounded-xl transition-all relative ${activeTab === 'cart' ? 'bg-luxury-gold text-luxury-black font-extrabold' : 'text-luxury-gold-light hover:bg-luxury-burgundy/20'}`}
            >
              <ShoppingCart size={20} />
              {cartSummary.itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center border border-luxury-chocolate">
                  {cartSummary.itemCount}
                </span>
              )}
            </button>

            {/* User Profile */}
            <button 
              onClick={() => currentUser ? setActiveTab('dashboard') : setLoginModalOpen(true)}
              className={`p-2 rounded-xl hover:bg-luxury-burgundy/20 transition-all ${currentUser ? 'text-luxury-gold border border-luxury-gold-light/30 bg-luxury-black/40' : 'text-luxury-gold-light'}`}
            >
              <User size={20} />
            </button>

          </div>
        </div>
      </div>

      {/* Barcode scan simulator dialog popup */}
      {scannerActive && (
        <div className="absolute top-24 left-1/2 transform -translate-x-1/2 w-80 bg-luxury-chocolate border border-luxury-gold-light/40 p-4 rounded-xl shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="flex justify-between items-center border-b border-luxury-gold-light/10 pb-2">
            <span className="text-xs font-bold text-luxury-ivory uppercase">SKU Scanner Simulation</span>
            <button onClick={() => setScannerActive(false)} className="text-luxury-gold-light hover:text-white">
              <X size={14} />
            </button>
          </div>
          <p className="text-[10px] text-luxury-gold-light/80 mt-1">Click a barcode below to simulate scanning beauty products at the salon billing desk:</p>
          <div className="mt-3 space-y-1.5">
            {[
              { sku: 'RICA-WAX-01', name: 'Rica Brazilian Wax' },
              { sku: 'LOREAL-SR-02', name: 'L\'Oreal Liss Unlimited' },
              { sku: 'O3-FACIAL-03', name: 'O3+ Bridal Facial Kit' },
              { sku: 'VLCC-GLOW-04', name: 'VLCC Gold Facial Kit' },
            ].map(item => (
              <button 
                key={item.sku}
                onClick={() => simulateBarcodeScan(item.sku)}
                className="w-full text-left p-2 bg-luxury-black/40 border border-luxury-gold/15 rounded text-[11px] text-luxury-ivory hover:border-luxury-gold transition-colors flex justify-between"
              >
                <span>{item.name}</span>
                <span className="font-mono text-luxury-gold-light font-bold">{item.sku}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-luxury-chocolate border-t border-luxury-gold-light/20 p-4 space-y-4 shadow-xl">
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={language === 'EN' ? "Search beauty supplies..." : "खोजें..."}
              className="w-full pl-10 pr-4 py-2 bg-luxury-black/40 border border-luxury-gold/30 rounded-xl text-xs text-luxury-ivory placeholder-luxury-ivory/30 focus:outline-none"
            />
            <Search className="absolute left-3 top-2.5 text-luxury-gold-light/60" size={14} />
          </div>

          <div className="grid grid-cols-2 gap-2 text-center text-xs">
            <button 
              onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
              className={`py-2 rounded-lg ${activeTab === 'home' ? 'bg-luxury-gold text-luxury-black font-extrabold' : 'bg-luxury-black/35 text-luxury-ivory'}`}
            >
              {language === 'EN' ? 'Catalog' : 'कैटलॉग'}
            </button>
            <button 
              onClick={() => { setActiveTab('cart'); setMobileMenuOpen(false); }}
              className={`py-2 rounded-lg ${activeTab === 'cart' ? 'bg-luxury-gold text-luxury-black font-extrabold' : 'bg-luxury-black/35 text-luxury-ivory'}`}
            >
              {language === 'EN' ? 'My Cart' : 'मेरा कार्ट'}
            </button>
            <button 
              onClick={() => { setActiveTab('dashboard'); setMobileMenuOpen(false); }}
              className={`py-2 rounded-lg ${activeTab === 'dashboard' ? 'bg-luxury-gold text-luxury-black font-extrabold' : 'bg-luxury-black/35 text-luxury-ivory'}`}
            >
              {language === 'EN' ? 'Dashboard' : 'डैशबोर्ड'}
            </button>
            <button 
              onClick={() => { setActiveTab('contact'); setMobileMenuOpen(false); }}
              className={`py-2 rounded-lg ${activeTab === 'contact' ? 'bg-luxury-gold text-luxury-black font-extrabold' : 'bg-luxury-black/35 text-luxury-ivory'}`}
            >
              {language === 'EN' ? 'Contact' : 'संपर्क'}
            </button>
          </div>
        </div>
      )}

      {/* Mic listening simulator overlay */}
      {voiceActive && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-luxury-gold/15 border border-luxury-gold text-luxury-gold rounded-full flex items-center justify-center animate-ping mx-auto">
              <Mic size={32} />
            </div>
            <p className="text-sm font-bold text-luxury-ivory tracking-wider animate-pulse">
              {language === 'EN' ? 'Listening to Salon Sourcing Command...' : 'सैलून सोर्सिंग कमांड सुन रहा है...'}
            </p>
          </div>
        </div>
      )}

    </nav>
  );
};

export default Navbar;
