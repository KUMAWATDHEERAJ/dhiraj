import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, Plus, Minus, Tag, ChevronRight, ShoppingBag, Sparkles, AlertCircle, ShoppingCart } from 'lucide-react';

const CartView: React.FC = () => {
  const { 
    cart, 
    products, 
    offers, 
    updateCartQuantity, 
    removeFromCart, 
    getCartSummary, 
    getProductUnitPrice, 
    language, 
    setActiveTab,
    appliedCoupon,
    applyCoupon,
    removeCoupon
  } = useApp();

  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState(false);

  const summary = getCartSummary();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess(false);
    
    const success = applyCoupon(couponCode);
    if (success) {
      setCouponSuccess(true);
      setCouponCode('');
    } else {
      setCouponError(language === 'EN' ? 'Invalid code or minimum purchase not met' : 'गलत कोड या न्यूनतम खरीद सीमा कम है');
    }
  };

  const handleOfferClick = (code: string) => {
    setCouponError('');
    setCouponSuccess(false);
    const success = applyCoupon(code);
    if (success) {
      setCouponSuccess(true);
    } else {
      setCouponError(language === 'EN' ? 'Minimum order limit for this code is higher' : 'इस कोड के लिए न्यूनतम ऑर्डर सीमा अधिक है');
    }
  };

  if (summary.itemCount === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-luxury-black/35 rounded-2xl border border-luxury-gold-light/10">
        <div className="w-16 h-16 bg-luxury-gold/10 rounded-full flex items-center justify-center text-luxury-gold mb-4 border border-luxury-gold/30">
          <ShoppingBag size={28} />
        </div>
        <h3 className="text-xl font-bold text-luxury-ivory">
          {language === 'EN' ? 'Your wholesale cart is empty' : 'आपका थोक कार्ट खाली है'}
        </h3>
        <p className="text-sm text-luxury-gold-light/70 mt-2 max-w-sm">
          {language === 'EN' ? 'Browse our premium catalog of beauty supplies and place bulk orders at unbeatable wholesale rates!' : 'हमारे प्रीमियम ब्यूटी प्रोडक्ट्स ब्राउज़ करें और बेहतरीन थोक दरों पर ऑर्डर करें!'}
        </p>
        <button 
          onClick={() => setActiveTab('home')}
          className="mt-6 px-6 py-2.5 bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-luxury-black font-bold rounded-lg text-sm tracking-wider hover:opacity-95 transition-opacity"
        >
          {language === 'EN' ? 'Browse Products' : 'उत्पाद ब्राउज़ करें'}
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Cart Items List */}
      <div className="lg:col-span-2 space-y-4">
        <div className="flex justify-between items-center bg-luxury-black/30 p-4 rounded-xl border border-luxury-gold-light/10">
          <span className="text-sm font-bold text-luxury-ivory">
            {language === 'EN' ? `Wholesale Basket (${summary.itemCount} items)` : `थोक बास्केट (${summary.itemCount} नग)`}
          </span>
          <span className="text-xs text-emerald-400 font-bold flex items-center gap-1 bg-emerald-950/20 px-2 py-1 rounded border border-emerald-900/30">
            <Sparkles size={12} />
            {language === 'EN' ? `Saved ₹${summary.totalSavings} on MRP` : `एमआरपी पर ₹${summary.totalSavings} बचाए`}
          </span>
        </div>

        <div className="space-y-3">
          {(Object.entries(cart) as [string, number][]).map(([productId, qty]) => {
            const product = products.find(p => p.id === productId);
            if (!product) return null;

            const activeUnitPrice = getProductUnitPrice(product, qty);
            const totalItemCost = activeUnitPrice * qty;
            const itemSavings = (product.mrp - activeUnitPrice) * qty;

            return (
              <div key={product.id} className="bg-luxury-chocolate border border-luxury-gold-light/10 rounded-xl p-4 flex gap-4 hover:border-luxury-gold/30 transition-all">
                <img src={product.imageUrl} alt={product.name} className="w-20 h-20 object-cover rounded-lg bg-luxury-black/35" />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-black text-luxury-gold-light uppercase tracking-wider">{product.brand}</span>
                        <h4 className="text-sm font-bold text-luxury-ivory tracking-wide leading-snug">{product.name}</h4>
                        <span className="text-xs text-luxury-gold-light/70">{product.variant}</span>
                      </div>
                      <button 
                        onClick={() => removeFromCart(product.id)}
                        className="p-1 text-luxury-gold-light/40 hover:text-rose-400 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-sm font-bold text-luxury-gold-light">₹{activeUnitPrice} / pc</span>
                      <span className="text-xs text-luxury-ivory/40 line-through">₹{product.mrp}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-luxury-gold-light/5">
                    <div className="text-xs text-luxury-ivory/60">
                      {language === 'EN' ? 'Item Total:' : 'कुल योग:'} <span className="font-bold text-luxury-ivory">₹{totalItemCost}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-luxury-black/35 p-1 rounded-lg border border-luxury-gold-light/10">
                      <button 
                        disabled={qty <= product.minOrderQuantity}
                        onClick={() => updateCartQuantity(product.id, qty - 1)}
                        className="w-6 h-6 flex items-center justify-center text-xs text-luxury-gold font-bold bg-luxury-chocolate rounded hover:bg-luxury-burgundy/40 disabled:opacity-40"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-luxury-ivory">{qty}</span>
                      <button 
                        onClick={() => updateCartQuantity(product.id, qty + 1)}
                        className="w-6 h-6 flex items-center justify-center text-xs text-luxury-gold font-bold bg-luxury-chocolate rounded hover:bg-luxury-burgundy/40"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cart Summary & Coupon side panel */}
      <div className="space-y-4">
        
        {/* Coupon Codes applicator */}
        <div className="bg-luxury-chocolate border border-luxury-gold-light/10 rounded-xl p-4 space-y-4">
          <h4 className="text-sm font-bold text-luxury-ivory uppercase tracking-wider flex items-center gap-2">
            <Tag size={16} className="text-luxury-gold-light" />
            {language === 'EN' ? 'Apply Wholesale Offers' : 'थोक कूपन ऑफ़र'}
          </h4>

          {appliedCoupon ? (
            <div className="bg-emerald-950/20 text-emerald-400 p-3 rounded-lg border border-emerald-900/30 flex justify-between items-center text-xs">
              <div>
                <span className="font-bold font-mono text-sm bg-emerald-500/10 px-1.5 py-0.5 rounded">{appliedCoupon.code}</span>
                <p className="mt-1">{appliedCoupon.description}</p>
              </div>
              <button onClick={removeCoupon} className="text-[10px] uppercase font-bold text-rose-400 hover:underline">
                Remove
              </button>
            </div>
          ) : (
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input 
                type="text" 
                placeholder={language === 'EN' ? 'Enter Coupon Code' : 'कूपन कोड दर्ज करें'}
                value={couponCode}
                onChange={e => setCouponCode(e.target.value.toUpperCase())}
                className="flex-1 text-xs px-3 py-2 bg-luxury-black/40 border border-luxury-gold/30 rounded-lg text-luxury-ivory focus:outline-none focus:ring-1 focus:ring-luxury-gold"
              />
              <button type="submit" className="px-4 py-2 bg-luxury-gold text-luxury-black font-bold text-xs rounded-lg hover:opacity-90">
                {language === 'EN' ? 'Apply' : 'लागू करें'}
              </button>
            </form>
          )}

          {couponError && <p className="text-xs text-rose-400 font-medium">{couponError}</p>}
          {couponSuccess && <p className="text-xs text-emerald-400 font-medium">✓ Coupon applied successfully!</p>}

          {/* Offers list */}
          <div className="space-y-2 pt-2 border-t border-luxury-gold-light/10">
            <span className="text-[11px] text-luxury-gold-light uppercase font-bold tracking-wider block">
              {language === 'EN' ? 'Available Promo Schemes' : 'उपलब्ध कूपन योजनाएं'}
            </span>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {offers.map(offer => {
                const meetsMin = summary.subtotal >= offer.minOrder;
                return (
                  <div 
                    key={offer.code} 
                    onClick={() => meetsMin && handleOfferClick(offer.code)}
                    className={`p-2.5 rounded-lg border text-left transition-colors ${meetsMin ? 'bg-luxury-black/40 border-luxury-gold-light/20 cursor-pointer hover:border-luxury-gold' : 'bg-luxury-black/10 border-luxury-gold-light/5 opacity-50 cursor-not-allowed'}`}
                  >
                    <div className="flex justify-between items-baseline">
                      <span className="text-xs font-black text-luxury-gold-light font-mono bg-luxury-chocolate px-1.5 py-0.5 rounded">{offer.code}</span>
                      <span className="text-[10px] text-luxury-ivory/60">Min Order: ₹{offer.minOrder}</span>
                    </div>
                    <p className="text-[10px] text-luxury-ivory/80 mt-1 leading-snug">{offer.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pricing calculations */}
        <div className="bg-luxury-chocolate border border-luxury-gold-light/10 rounded-xl p-4 space-y-3">
          <h4 className="text-sm font-bold text-luxury-ivory uppercase tracking-wider">
            {language === 'EN' ? 'Bill Breakdown' : 'बिल विवरण'}
          </h4>

          <div className="space-y-2 text-xs border-b border-luxury-gold-light/10 pb-3">
            <div className="flex justify-between text-luxury-ivory/80">
              <span>{language === 'EN' ? 'Items Wholesale Total' : 'कुल थोक मूल्य'}</span>
              <span>₹{summary.subtotal}</span>
            </div>
            {summary.discount > 0 && (
              <div className="flex justify-between text-emerald-400 font-medium">
                <span>{language === 'EN' ? 'Coupon Discount' : 'कूपन छूट'}</span>
                <span>-₹{summary.discount}</span>
              </div>
            )}
            <div className="flex justify-between text-luxury-ivory/80">
              <span>GST (18% Salon Service Standard)</span>
              <span>₹{summary.gst}</span>
            </div>
            <div className="flex justify-between text-luxury-ivory/80">
              <span>{language === 'EN' ? 'Distributor Freight Shipping' : 'परिवहन भाड़ा शुल्क'}</span>
              <span>{summary.shipping === 0 ? <span className="text-emerald-400 font-bold">FREE</span> : `₹${summary.shipping}`}</span>
            </div>
            {summary.shipping > 0 && (
              <p className="text-[10px] text-luxury-gold-light/70 text-right">
                {language === 'EN' ? 'Add ₹' + (10000 - summary.subtotal) + ' more for FREE shipping' : 'मुफ़्त शिपिंग के लिए ₹' + (10000 - summary.subtotal) + ' और जोड़ें'}
              </p>
            )}
          </div>

          <div className="flex justify-between items-baseline pt-2">
            <span className="text-sm font-bold text-luxury-ivory">{language === 'EN' ? 'Grand Total (incl. GST)' : 'कुल देय राशि'}</span>
            <span className="text-xl font-black text-luxury-gold-light">₹{summary.total}</span>
          </div>

          <div className="pt-2">
            <button 
              onClick={() => setActiveTab('dashboard')} // Leads to address/checkout flow on dashboard or we can open separate checkout view!
              className="w-full py-3 bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-luxury-black font-black rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-95 transition-all"
            >
              {language === 'EN' ? 'Proceed to Salon Checkout' : 'सैलून चेकआउट के लिए आगे बढ़ें'}
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default CartView;
