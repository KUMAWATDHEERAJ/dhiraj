import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MessageSquare, MapPin, Clock, ShieldCheck, Send, Sparkles } from 'lucide-react';

const ContactView: React.FC = () => {
  const { language, bulkEnquiry } = useApp();
  
  // Bulk enquiry state
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile) return;
    await bulkEnquiry(name, mobile, message);
    setSuccess(true);
    setName('');
    setMobile('');
    setMessage('');
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="space-y-8">
      
      {/* Visual Header card */}
      <div className="bg-gradient-to-r from-luxury-black via-luxury-burgundy to-luxury-chocolate border border-luxury-gold-light/25 rounded-2xl p-6 md:p-10 text-center space-y-3 shadow-xl">
        <span className="text-xs font-black text-luxury-gold uppercase tracking-widest block">
          {language === 'EN' ? 'Direct Distributor Relations' : 'सीधा वितरक संबंध'}
        </span>
        <h2 className="text-2xl md:text-3xl font-black text-luxury-ivory tracking-wide leading-tight">
          {language === 'EN' ? 'Bulk Salon Assistance & Sourcing' : 'थोक सैलून सहायता और सोर्सिंग'}
        </h2>
        <p className="text-xs text-luxury-gold-light/80 max-w-lg mx-auto">
          {language === 'EN' ? 'Connecting directly with parlor owners, cosmetologists, and salon networks across India.' : 'भारत भर के पार्लर मालिकों, कॉस्मेटोलॉजिस्ट और सैलून नेटवर्क से सीधे संपर्क।'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Contact info channels */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-luxury-chocolate border border-luxury-gold-light/10 rounded-2xl p-5 space-y-4 shadow-lg">
            <h4 className="text-sm font-extrabold text-luxury-ivory uppercase tracking-wider">
              {language === 'EN' ? 'Corporate Headquarters' : 'कॉर्पोरेट मुख्यालय'}
            </h4>
            
            <div className="space-y-3 text-xs text-luxury-ivory/80">
              <div className="flex gap-3">
                <MapPin className="text-luxury-gold shrink-0" size={16} />
                <p>
                  <strong>Bhumika Beauty Wholesale</strong><br />
                  A-4, Main Market Area, Rajouri Garden, New Delhi, India – 110027
                </p>
              </div>

              <div className="flex gap-3">
                <Phone className="text-luxury-gold shrink-0" size={16} />
                <p>
                  <strong>Phone / Support:</strong><br />
                  +91 97841 05240 (Toll Free)<br />
                  +91 88990 12345 (Sales Support)
                </p>
              </div>

              <div className="flex gap-3">
                <Mail className="text-luxury-gold shrink-0" size={16} />
                <p>
                  <strong>Inquiries / Quotes:</strong><br />
                  partners@bhumikabeauty.com<br />
                  support@bhumikabeauty.com
                </p>
              </div>

              <div className="flex gap-3">
                <Clock className="text-luxury-gold shrink-0" size={16} />
                <p>
                  <strong>Business Hours:</strong><br />
                  Monday – Saturday: 10:00 AM – 7:30 PM (IST)<br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>

          <div className="bg-luxury-chocolate border border-luxury-gold-light/10 rounded-2xl p-5 space-y-3 shadow-lg">
            <h4 className="text-sm font-extrabold text-luxury-ivory uppercase tracking-wider">
              {language === 'EN' ? 'WhatsApp Salon Desk' : 'व्हाट्सएप सैलून डेस्क'}
            </h4>
            <p className="text-xs text-luxury-ivory/70 leading-relaxed">
              {language === 'EN' ? 'Need immediate customized price lists for a premium salon franchise? Text our bulk procurement desk directly on WhatsApp.' : 'त्वरित मूल्य सूची के लिए सीधे व्हाट्सएप सैलून डेस्क पर संपर्क करें।'}
            </p>
            <a 
              href="https://wa.me/919784105240?text=Hello%20Bhumika%20Beauty%2C%20I%20want%20to%20get%20bulk%20quotes%20for%20my%20beauty%20salon."
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 bg-[#25D366] text-luxury-black font-extrabold rounded-xl text-xs uppercase flex items-center justify-center gap-2 hover:opacity-90"
            >
              <MessageSquare size={14} />
              {language === 'EN' ? 'Start WhatsApp Chat' : 'व्हाट्सएप चैट शुरू करें'}
            </a>
          </div>
        </div>

        {/* Working Bulk enquiry form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-luxury-chocolate border border-luxury-gold-light/10 rounded-2xl p-6 space-y-4 shadow-lg">
            <h4 className="text-sm font-extrabold text-luxury-ivory uppercase tracking-wider flex items-center gap-2 pb-2 border-b border-luxury-gold-light/10">
              <Sparkles className="text-luxury-gold" size={16} />
              {language === 'EN' ? 'Submit Wholesale Sourcing Request' : 'थोक मूल्य और सोर्सिंग अनुरोध'}
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-luxury-gold-light">
                  {language === 'EN' ? 'Contact Name' : 'संपर्क व्यक्ति का नाम'}
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Bhumika Sharma"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3 py-2 bg-luxury-black/40 border border-luxury-gold/30 rounded-lg text-xs text-luxury-ivory placeholder-luxury-ivory/30 focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-luxury-gold-light">
                  {language === 'EN' ? 'Mobile Number' : 'मोबाइल नंबर'}
                </label>
                <input 
                  type="tel" 
                  required
                  maxLength={10}
                  placeholder="98765xxxxx"
                  value={mobile}
                  onChange={e => setMobile(e.target.value.replace(/\D/g, ''))}
                  className="w-full px-3 py-2 bg-luxury-black/40 border border-luxury-gold/30 rounded-lg text-xs text-luxury-ivory placeholder-luxury-ivory/30 focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-luxury-gold-light">
                {language === 'EN' ? 'Describe your bulk salon requirements' : 'अपने बल्क ऑर्डर विवरण का वर्णन करें'}
              </label>
              <textarea 
                rows={4}
                required
                placeholder={language === 'EN' ? 'Specify brands (L\'Oreal, Rica, O3+, etc.) and monthly requirements to unlock enterprise rates...' : 'ब्रांड्स और हर महीने की आवश्यकताएं स्पष्ट करें...'}
                value={message}
                onChange={e => setMessage(e.target.value)}
                className="w-full px-3 py-2 bg-luxury-black/40 border border-luxury-gold/30 rounded-lg text-xs text-luxury-ivory placeholder-luxury-ivory/30 focus:outline-none focus:ring-1 focus:ring-luxury-gold"
              />
            </div>

            {success && (
              <p className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                <ShieldCheck size={14} />
                {language === 'EN' ? '✓ Your request has been registered in Firestore. We will contact you shortly!' : '✓ आपका अनुरोध दर्ज कर लिया गया है। हम जल्द ही आपसे संपर्क करेंगे!'}
              </p>
            )}

            <button 
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-luxury-black font-black rounded-lg text-xs uppercase flex items-center gap-2 hover:opacity-95 transition-opacity"
            >
              <Send size={13} />
              {language === 'EN' ? 'Submit Procurement Form' : 'प्रोक्योरमेंट फ़ॉर्म भेजें'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default ContactView;
