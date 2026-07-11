import React, { useState } from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { Heart, Scale, Eye, ShoppingCart, MessageSquare, Share2, AlertCircle, Sparkles } from 'lucide-react';
import QuickViewModal from './QuickViewModal';

interface Props {
  product: Product;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  const { 
    cart, 
    wishlist, 
    compareList, 
    addToCart, 
    updateCartQuantity, 
    toggleWishlist, 
    toggleCompare, 
    getProductUnitPrice, 
    language,
    addToRecentlyViewed
  } = useApp();

  const [qty, setQty] = useState(product.minOrderQuantity);
  const [showQuickView, setShowQuickView] = useState(false);
  const [copied, setCopied] = useState(false);

  // Calculate dynamic pricing based on slabs
  const activeUnitPrice = getProductUnitPrice(product, qty);
  const totalAmount = activeUnitPrice * qty;
  const savings = (product.mrp - activeUnitPrice) * qty;

  // Check if item is in wishlist or compare list
  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareList.some(p => p.id === product.id);

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}/product/${product.id}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `*Bhumika Beauty Wholesale Inquiry*\n\n` +
      `*Brand:* ${product.brand}\n` +
      `*Product:* ${product.name}\n` +
      `*Variant:* ${product.variant}\n` +
      `*SKU:* ${product.sku}\n` +
      `*Quantity:* ${qty} units\n` +
      `*Wholesale Rate:* ₹${activeUnitPrice} each\n` +
      `*Estimated Total:* ₹${totalAmount}\n` +
      `*Savings:* ₹${savings}\n\n` +
      `Please confirm stock availability and dispatch time. Thank you!`
    );
    window.open(`https://wa.me/919876543210?text=${text}`, '_blank');
  };

  const handleOpenQuickView = () => {
    addToRecentlyViewed(product.id);
    setShowQuickView(true);
  };

  return (
    <>
      <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-luxury-chocolate/95 border border-luxury-gold-light/10 p-3 shadow-md hover:border-luxury-gold/50 hover:shadow-xl transition-all duration-300">
        
        {/* Wishlist and Compare Badges */}
        <div className="absolute top-3 left-3 right-3 z-10 flex justify-between items-center pointer-events-none">
          <div className="flex flex-col gap-1.5 items-start">
            {product.isBestSeller && (
              <span className="bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-luxury-black text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider shadow flex items-center gap-1 pointer-events-auto">
                <Sparkles size={8} />
                Bestseller
              </span>
            )}
            {product.isNewArrival && (
              <span className="bg-luxury-burgundy border border-luxury-gold/30 text-luxury-gold-light text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider shadow pointer-events-auto">
                New
              </span>
            )}
          </div>
          <div className="flex gap-1.5 pointer-events-auto">
            <button 
              onClick={() => toggleWishlist(product.id)}
              className={`p-1.5 rounded-full backdrop-blur-md shadow-md transition-all ${isWishlisted ? 'bg-rose-600 text-white' : 'bg-luxury-black/60 text-luxury-ivory hover:text-rose-400'}`}
            >
              <Heart size={14} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
            <button 
              onClick={() => toggleCompare(product)}
              className={`p-1.5 rounded-full backdrop-blur-md shadow-md transition-all ${isCompared ? 'bg-luxury-gold text-luxury-black' : 'bg-luxury-black/60 text-luxury-ivory hover:text-luxury-gold'}`}
            >
              <Scale size={14} />
            </button>
          </div>
        </div>

        {/* Product image with quick hover preview button */}
        <div className="relative aspect-square overflow-hidden rounded-xl bg-luxury-black/40 border border-luxury-gold-light/5">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-200">
            <button 
              onClick={handleOpenQuickView}
              className="px-3.5 py-1.5 bg-luxury-gold text-luxury-black rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all"
            >
              <Eye size={14} />
              {language === 'EN' ? 'Quick View' : 'त्वरित दर्शन'}
            </button>
          </div>
        </div>

        {/* Info & pricing */}
        <div className="mt-3.5 flex-1 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black text-luxury-gold-light uppercase tracking-wider">{product.brand}</span>
            <h4 className="mt-0.5 line-clamp-1 text-sm font-bold text-luxury-ivory tracking-wide">{product.name}</h4>
            <div className="flex justify-between items-center text-[11px] text-luxury-ivory/60 mt-0.5">
              <span>{product.variant}</span>
              <span className="font-mono text-[10px] text-luxury-gold-light/80">SKU: {product.sku}</span>
            </div>
            
            {/* Real MRP & Wholesale dynamic price display */}
            <div className="mt-2.5 flex items-baseline gap-2">
              <div>
                <span className="text-[9px] text-luxury-gold-light/50 block leading-none">{language === 'EN' ? 'Wholesale rate' : 'थोक मूल्य'}</span>
                <span className="text-base font-extrabold text-luxury-gold-light">₹{activeUnitPrice}</span>
              </div>
              <div className="line-through text-xs text-luxury-ivory/50">
                ₹{product.mrp}
              </div>
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[9px] font-black px-1.5 py-0.5 rounded uppercase">
                {product.discountPercentage}% OFF
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-luxury-gold-light/10 space-y-2">
            {/* Dynamic Slabs Preview banner */}
            {product.priceSlabs && product.priceSlabs.length > 0 && (
              <div className="bg-luxury-black/35 rounded p-1.5 text-[9px] text-center text-luxury-gold-light border border-luxury-gold/5 flex justify-around">
                {product.priceSlabs.slice(0, 3).map((slab, index) => (
                  <span key={index} className={qty >= slab.minQty && (slab.maxQty === null || qty <= slab.maxQty) ? 'font-black text-white underline' : 'opacity-70'}>
                    {slab.minQty}+{language === 'EN' ? 'pcs' : 'नग'}: ₹{slab.price}
                  </span>
                ))}
              </div>
            )}

            {/* Quantity Selector with dynamic totals */}
            <div className="flex justify-between items-center">
              <span className="text-[10px] text-luxury-ivory/50">
                {language === 'EN' ? `MOQ: ${product.minOrderQuantity} pcs` : `न्यूनतम: ${product.minOrderQuantity} नग`}
              </span>
              <div className="flex items-center gap-1.5 bg-luxury-black/40 rounded-lg p-0.5 border border-luxury-gold-light/10">
                <button 
                  onClick={() => setQty(prev => Math.max(product.minOrderQuantity, prev - 1))}
                  className="w-5 h-5 flex items-center justify-center text-xs text-luxury-gold font-bold bg-luxury-chocolate rounded hover:bg-luxury-burgundy/40"
                >
                  -
                </button>
                <span className="w-6 text-center text-xs font-bold text-luxury-ivory">{qty}</span>
                <button 
                  onClick={() => setQty(prev => prev + 1)}
                  className="w-5 h-5 flex items-center justify-center text-xs text-luxury-gold font-bold bg-luxury-chocolate rounded hover:bg-luxury-burgundy/40"
                >
                  +
                </button>
              </div>
            </div>

            {/* Live Saved status */}
            {savings > 0 && (
              <div className="text-[10px] text-emerald-400 text-center font-bold">
                {language === 'EN' ? `You Save: ₹${savings}` : `आपकी बचत: ₹${savings}`}
              </div>
            )}

            {/* Low Stock check */}
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-luxury-ivory/50">{language === 'EN' ? 'Stock:' : 'स्टॉक:'}</span>
              {product.stock > 0 ? (
                <span className="text-emerald-400 font-semibold">{product.stock} {language === 'EN' ? 'units left' : 'नग उपलब्ध'}</span>
              ) : (
                <span className="text-rose-400 font-semibold">{language === 'EN' ? 'Out of Stock' : 'स्टॉक समाप्त'}</span>
              )}
            </div>

            {/* Actions Grid */}
            <div className="grid grid-cols-3 gap-1 pt-1.5">
              <button 
                onClick={handleShare}
                title={language === 'EN' ? 'Copy Link' : 'लिंक कॉपी करें'}
                className="py-2 bg-luxury-black/35 text-luxury-gold-light border border-luxury-gold-light/10 rounded-lg flex items-center justify-center hover:bg-luxury-burgundy/25"
              >
                <Share2 size={13} className={copied ? "text-emerald-400 animate-ping" : ""} />
              </button>

              <button 
                onClick={handleWhatsApp}
                title={language === 'EN' ? 'WhatsApp Order' : 'व्हाट्सएप ऑर्डर'}
                className="py-2 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/30 rounded-lg flex items-center justify-center hover:bg-[#25D366]/20"
              >
                <MessageSquare size={13} />
              </button>

              <button 
                disabled={product.stock <= 0}
                onClick={() => addToCart(product.id, qty)}
                className="py-2 bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-luxury-black font-extrabold rounded-lg text-xs flex items-center justify-center gap-1 hover:opacity-95 disabled:opacity-40"
              >
                <ShoppingCart size={12} />
                Add
              </button>
            </div>
          </div>
        </div>
      </div>

      {showQuickView && (
        <QuickViewModal product={product} onClose={() => setShowQuickView(false)} />
      )}
    </>
  );
};

export default ProductCard;
