import React, { useState } from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { X, ShoppingCart, Percent, ShieldCheck, HelpCircle, MessageSquare, Bell, ArrowRight } from 'lucide-react';

interface Props {
  product: Product;
  onClose: () => void;
}

const QuickViewModal: React.FC<Props> = ({ product, onClose }) => {
  const { addToCart, getProductUnitPrice, language, requestBestPrice, notifyBackInStock, activeTab, setActiveTab } = useApp();
  const [qty, setQty] = useState(product.minOrderQuantity);
  
  // Custom best price request states
  const [targetPrice, setTargetPrice] = useState('');
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  
  // Restock alert states
  const [alertContact, setAlertContact] = useState('');
  const [alertSubmitted, setAlertSubmitted] = useState(false);

  const unitPrice = getProductUnitPrice(product, qty);
  const totalPrice = unitPrice * qty;
  const savedAmount = (product.mrp - unitPrice) * qty;

  const handleAddToCart = () => {
    addToCart(product.id, qty);
    onClose();
    setActiveTab('cart');
  };

  const handleRequestPrice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetPrice) return;
    await requestBestPrice(product.id, qty, parseFloat(targetPrice));
    setRequestSubmitted(true);
    setTimeout(() => {
      setTargetPrice('');
    }, 3000);
  };

  const handleNotifyMe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertContact) return;
    await notifyBackInStock(product.id, alertContact);
    setAlertSubmitted(true);
    setTimeout(() => {
      setAlertContact('');
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-2xl bg-luxury-chocolate border border-luxury-gold-light/20 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-luxury-black/40 text-luxury-ivory hover:bg-luxury-burgundy/50 transition-colors z-10"
        >
          <X size={18} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image */}
          <div className="p-6 bg-luxury-black/35 flex flex-col justify-between border-r border-luxury-gold-light/10">
            <div>
              <img src={product.imageUrl} alt={product.name} className="w-full h-64 object-cover rounded-xl border border-luxury-gold-light/10" />
              <div className="mt-4 p-3 bg-luxury-burgundy/20 rounded-lg border border-luxury-gold-light/10">
                <span className="text-xs font-bold text-luxury-gold-light tracking-wide uppercase block">
                  {language === 'EN' ? 'Authorized Wholesaler' : 'अधिकृत थोक व्यापारी'}
                </span>
                <p className="text-[11px] text-luxury-ivory/80 mt-1">
                  {language === 'EN' ? 'Guaranteed 100% genuine products with GST invoices issued directly.' : '100% प्रामाणिक उत्पाद और तत्काल जीएसटी बिल सुविधा।'}
                </p>
              </div>
            </div>

            {/* Back in stock notification if stock is low or 0 */}
            {product.stock <= 0 && (
              <div className="mt-4 p-3 bg-luxury-black/50 rounded-lg border border-rose-900/30">
                <div className="flex items-center gap-2 text-rose-300">
                  <Bell size={16} />
                  <span className="text-xs font-bold uppercase">{language === 'EN' ? 'Out of Stock Alert' : 'स्टॉक में नहीं है'}</span>
                </div>
                {alertSubmitted ? (
                  <p className="text-xs text-emerald-400 mt-1 font-semibold">✓ {language === 'EN' ? 'We will notify you instantly!' : 'हम आपको सूचित करेंगे!'}</p>
                ) : (
                  <form onSubmit={handleNotifyMe} className="mt-2 flex gap-2">
                    <input 
                      type="text" 
                      required
                      placeholder={language === 'EN' ? 'Email or Mobile' : 'ईमेल या मोबाइल'}
                      value={alertContact}
                      onChange={e => setAlertContact(e.target.value)}
                      className="flex-1 text-[11px] px-2 py-1 bg-luxury-chocolate border border-luxury-gold/30 rounded text-luxury-ivory focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                    />
                    <button type="submit" className="px-2 py-1 bg-luxury-gold text-luxury-black text-[11px] font-bold rounded hover:opacity-90">
                      {language === 'EN' ? 'Notify' : 'अलर्ट'}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <div>
              <span className="text-xs font-extrabold text-luxury-gold-light uppercase tracking-widest">{product.brand}</span>
              <h3 className="text-xl font-bold text-luxury-ivory mt-0.5 tracking-wide leading-tight">{product.name}</h3>
              <p className="text-xs text-luxury-gold-light/70 mt-1">{language === 'EN' ? 'Variant/Size:' : 'आकार:'} {product.variant} | SKU: <span className="font-mono">{product.sku}</span></p>
            </div>

            <p className="text-xs text-luxury-ivory/80 leading-relaxed border-b border-luxury-gold-light/10 pb-3">{product.description}</p>

            {/* Price Slabs Matrix */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-luxury-gold-light uppercase tracking-wider block">
                {language === 'EN' ? 'Wholesale Quantity-Based Slab Rates' : 'थोक मात्रा-आधारित स्लैब दरें'}
              </span>
              <div className="grid grid-cols-4 gap-1.5 text-center">
                {product.priceSlabs?.map((slab, i) => (
                  <div key={i} className={`p-2 rounded border transition-colors ${qty >= slab.minQty && (slab.maxQty === null || qty <= slab.maxQty) ? 'bg-luxury-gold/10 border-luxury-gold' : 'bg-luxury-black/35 border-luxury-gold-light/10'}`}>
                    <span className="text-[10px] text-luxury-gold-light block font-semibold">{slab.minQty}{slab.maxQty ? `–${slab.maxQty}` : '+'} pcs</span>
                    <span className="text-xs font-bold text-luxury-ivory">₹{slab.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dynamic Quantity & Price Calculator */}
            <div className="bg-luxury-black/30 rounded-xl p-4 border border-luxury-gold-light/10 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-luxury-gold-light/80">{language === 'EN' ? 'Set Order Quantity:' : 'ऑर्डर मात्रा:'}</span>
                <div className="flex items-center gap-2">
                  <button 
                    disabled={qty <= product.minOrderQuantity}
                    onClick={() => setQty(prev => prev - 1)}
                    className="w-7 h-7 flex items-center justify-center border border-luxury-gold/40 text-luxury-gold rounded bg-luxury-black/40 hover:bg-luxury-burgundy/40 disabled:opacity-40"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-bold text-luxury-ivory text-sm">{qty}</span>
                  <button 
                    onClick={() => setQty(prev => prev + 1)}
                    className="w-7 h-7 flex items-center justify-center border border-luxury-gold/40 text-luxury-gold rounded bg-luxury-black/40 hover:bg-luxury-burgundy/40"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Instant Savings Feedback */}
              <div className="flex justify-between items-baseline pt-2 border-t border-luxury-gold-light/5">
                <div>
                  <span className="text-xs text-luxury-gold-light block">{language === 'EN' ? 'Unit Price' : 'प्रति नग दर'}</span>
                  <span className="text-lg font-extrabold text-luxury-gold-light">₹{unitPrice}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-luxury-gold-light block">{language === 'EN' ? 'Wholesale Total' : 'कुल थोक मूल्य'}</span>
                  <span className="text-xl font-black text-luxury-ivory">₹{totalPrice}</span>
                </div>
              </div>

              {savedAmount > 0 && (
                <div className="bg-emerald-950/20 text-emerald-400 text-xs px-3 py-1.5 rounded-lg border border-emerald-900/30 flex justify-between items-center">
                  <span className="font-medium">{language === 'EN' ? 'You Save on MRP:' : 'एमआरपी पर आपकी बचत:'}</span>
                  <span className="font-extrabold">₹{savedAmount}</span>
                </div>
              )}
            </div>

            {/* Best Price Request */}
            <div className="border-t border-luxury-gold-light/10 pt-3">
              {requestSubmitted ? (
                <p className="text-xs text-emerald-400 font-semibold text-center">✓ {language === 'EN' ? 'Your special price request has been sent to our managers!' : 'विशेष मूल्य अनुरोध प्रबंधकों को भेजा गया है!'}</p>
              ) : (
                <form onSubmit={handleRequestPrice} className="flex gap-2 items-center">
                  <span className="text-[11px] text-luxury-gold-light/80 whitespace-nowrap">{language === 'EN' ? 'Request best rate:' : 'सर्वश्रेष्ठ दर मांगें:'}</span>
                  <input 
                    type="number" 
                    required
                    placeholder={language === 'EN' ? 'Target Price (₹)' : 'लक्षित मूल्य (₹)'}
                    value={targetPrice}
                    onChange={e => setTargetPrice(e.target.value)}
                    className="flex-1 text-xs px-3 py-1.5 bg-luxury-black/40 border border-luxury-gold/30 rounded text-luxury-ivory focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                  />
                  <button type="submit" className="text-xs font-bold px-3 py-1.5 bg-luxury-burgundy/40 border border-luxury-gold/30 text-luxury-gold-light rounded hover:bg-luxury-burgundy">
                    {language === 'EN' ? 'Request' : 'अनुरोध'}
                  </button>
                </form>
              )}
            </div>

            <div className="flex gap-3">
              <button 
                onClick={onClose}
                className="flex-1 py-3 border border-luxury-gold-light/30 text-luxury-gold-light font-bold rounded-xl text-xs uppercase tracking-wider hover:bg-white/5 transition-colors"
              >
                {language === 'EN' ? 'Continue' : 'जारी रखें'}
              </button>
              <button 
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="flex-[2] py-3 bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-luxury-black font-black rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-95 transition-opacity disabled:opacity-40"
              >
                <ShoppingCart size={15} />
                {language === 'EN' ? 'Add Bulk Order' : 'बल्क ऑर्डर जोड़ें'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
