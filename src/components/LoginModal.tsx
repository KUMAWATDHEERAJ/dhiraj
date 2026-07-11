import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Phone, Key, Building2, User2, CheckCircle2, Award } from 'lucide-react';

const LoginModal: React.FC = () => {
  const { isLoginModalOpen, setLoginModalOpen, sendOTP, verifyOTP, language } = useApp();
  
  const [step, setStep] = useState<1 | 2>(1);
  const [mobile, setMobile] = useState('');
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [gstNumber, setGstNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [sentOtp, setSentOtp] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isLoginModalOpen) return null;

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobile.length < 10) {
      setError(language === 'EN' ? 'Please enter a valid 10-digit mobile number' : 'कृपया सही 10-अंकों का मोबाइल नंबर दर्ज करें');
      return;
    }
    setError('');
    const code = sendOTP(mobile);
    setSentOtp(code);
    setStep(2);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== sentOtp) {
      setError(language === 'EN' ? 'Invalid OTP code. Please try again.' : 'गलत ओटीपी। कृपया दोबारा प्रयास करें।');
      return;
    }
    setError('');
    setSuccess(true);
    
    setTimeout(async () => {
      const isOk = await verifyOTP(mobile, otp, name || 'Guest Salon', businessName || 'My Beauty Parlor', gstNumber);
      if (isOk) {
        setLoginModalOpen(false);
        // Reset states
        setStep(1);
        setMobile('');
        setName('');
        setBusinessName('');
        setGstNumber('');
        setOtp('');
        setSentOtp(null);
        setSuccess(false);
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-luxury-chocolate border border-luxury-gold-light/30 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        {/* Banner with luxury pattern */}
        <div className="bg-gradient-to-r from-luxury-black via-luxury-burgundy to-luxury-chocolate p-6 text-center border-b border-luxury-gold-light/20">
          <button 
            onClick={() => setLoginModalOpen(false)}
            className="absolute right-4 top-4 p-1.5 rounded-full bg-luxury-black/40 text-luxury-ivory hover:bg-luxury-burgundy/50 transition-colors"
          >
            <X size={18} />
          </button>
          <div className="mx-auto w-12 h-12 rounded-full bg-luxury-gold-light/10 flex items-center justify-center mb-2 border border-luxury-gold/30">
            <Award className="text-luxury-gold-light" size={24} />
          </div>
          <h3 className="text-xl font-bold text-luxury-ivory tracking-wide">
            {language === 'EN' ? 'Wholesale Salon Access' : 'थोक सैलून एक्सेस'}
          </h3>
          <p className="text-xs text-luxury-gold-light mt-1 font-medium">
            {language === 'EN' ? 'Unlock Special Distributor Slabs' : 'विशेष वितरक दरों को अनलॉक करें'}
          </p>
        </div>

        <div className="p-6 bg-luxury-chocolate">
          {success ? (
            <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 animate-bounce">
                <CheckCircle2 size={36} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-luxury-ivory">
                  {language === 'EN' ? 'Access Approved!' : 'पहुंच स्वीकृत!'}
                </h4>
                <p className="text-sm text-luxury-gold-light/80 mt-1">
                  {language === 'EN' ? 'Welcome to Bhumika Beauty Wholesale network.' : 'भूमिका ब्यूटी थोक नेटवर्क में आपका स्वागत है।'}
                </p>
              </div>
            </div>
          ) : step === 1 ? (
            <form onSubmit={handleSendOTP} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-luxury-gold-light uppercase tracking-wider">
                  {language === 'EN' ? 'Full Name' : 'पूरा नाम'}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-luxury-gold/60">
                    <User2 size={16} />
                  </span>
                  <input
                    type="text"
                    required
                    placeholder={language === 'EN' ? 'Enter your name' : 'अपना नाम दर्ज करें'}
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-luxury-black/50 border border-luxury-gold/30 rounded-lg text-luxury-ivory placeholder-luxury-ivory/30 focus:outline-none focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-luxury-gold-light uppercase tracking-wider">
                  {language === 'EN' ? 'Parlour/Business Name' : 'पार्लर/व्यवसाय का नाम'}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-luxury-gold/60">
                    <Building2 size={16} />
                  </span>
                  <input
                    type="text"
                    required
                    placeholder={language === 'EN' ? 'e.g. Royal Queen Salon' : 'जैसे. रॉयल क्वीन सैलून'}
                    value={businessName}
                    onChange={e => setBusinessName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-luxury-black/50 border border-luxury-gold/30 rounded-lg text-luxury-ivory placeholder-luxury-ivory/30 focus:outline-none focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-luxury-gold-light uppercase tracking-wider">
                    {language === 'EN' ? 'Mobile Number' : 'मोबाइल नंबर'}
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-luxury-gold/60">
                      <Phone size={16} />
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="98765xxxxx"
                      value={mobile}
                      onChange={e => setMobile(e.target.value.replace(/\D/g, ''))}
                      className="w-full pl-10 pr-3 py-2.5 bg-luxury-black/50 border border-luxury-gold/30 rounded-lg text-luxury-ivory placeholder-luxury-ivory/30 focus:outline-none focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-luxury-gold-light uppercase tracking-wider flex items-center gap-1">
                    {language === 'EN' ? 'GSTIN (Optional)' : 'जीएसटी नंबर'}
                  </label>
                  <input
                    type="text"
                    maxLength={15}
                    placeholder="07AAAAA1111A1Z1"
                    value={gstNumber}
                    onChange={e => setGstNumber(e.target.value.toUpperCase())}
                    className="w-full px-3 py-2.5 bg-luxury-black/50 border border-luxury-gold/30 rounded-lg text-luxury-ivory placeholder-luxury-ivory/30 focus:outline-none focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold"
                  />
                </div>
              </div>

              {error && <p className="text-xs text-rose-400 font-medium">{error}</p>}

              <button
                type="submit"
                className="w-full py-3 mt-2 bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-luxury-black font-bold rounded-lg tracking-wider hover:opacity-95 transition-opacity"
              >
                {language === 'EN' ? 'GENERATE SECURE OTP' : 'सुरक्षित ओटीपी प्राप्त करें'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-4">
              {sentOtp && (
                <div className="p-3.5 bg-luxury-burgundy/35 border border-luxury-gold/30 rounded-lg text-center">
                  <p className="text-xs text-luxury-ivory/95">
                    {language === 'EN' ? 'Simulated SMS OTP Code sent to your device:' : 'आपके मोबाइल पर भेजा गया सिम्युलेटेड ओटीपी:'}
                  </p>
                  <p className="text-xl font-mono font-bold text-luxury-gold-light mt-1 tracking-widest">{sentOtp}</p>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-semibold text-luxury-gold-light uppercase tracking-wider">
                  {language === 'EN' ? 'Enter 4-Digit OTP' : '४-अंकों का ओटीपी दर्ज करें'}
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-luxury-gold/60">
                    <Key size={16} />
                  </span>
                  <input
                    type="text"
                    required
                    maxLength={4}
                    placeholder="xxxx"
                    value={otp}
                    onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                    className="w-full pl-10 pr-4 py-2.5 bg-luxury-black/50 border border-luxury-gold/30 rounded-lg text-luxury-ivory placeholder-luxury-ivory/30 text-center font-mono text-xl tracking-widest focus:outline-none focus:ring-1 focus:ring-luxury-gold focus:border-luxury-gold"
                  />
                </div>
              </div>

              {error && <p className="text-xs text-rose-400 font-medium">{error}</p>}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 py-2.5 bg-transparent border border-luxury-gold-light/30 text-luxury-gold-light font-bold rounded-lg tracking-wider hover:bg-white/5 transition-colors"
                >
                  {language === 'EN' ? 'Back' : 'पीछे'}
                </button>
                <button
                  type="submit"
                  className="flex-[2] py-2.5 bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-luxury-black font-bold rounded-lg tracking-wider hover:opacity-95 transition-opacity"
                >
                  {language === 'EN' ? 'VERIFY & ACCESS' : 'सत्यापित करें'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
