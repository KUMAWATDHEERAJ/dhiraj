import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Scale, ShoppingCart, HelpCircle } from 'lucide-react';

const CompareModal: React.FC = () => {
  const { compareList, toggleCompare, clearCompare, addToCart, language, activeTab, setActiveTab } = useApp();

  if (activeTab !== 'compare' || compareList.length === 0) return null;

  return (
    <div className="bg-luxury-black/90 rounded-2xl border border-luxury-gold-light/20 p-6 shadow-2xl mt-4">
      <div className="flex justify-between items-center mb-6 border-b border-luxury-gold-light/10 pb-4">
        <div className="flex items-center gap-3">
          <Scale className="text-luxury-gold-light" size={24} />
          <div>
            <h3 className="text-lg font-bold text-luxury-ivory tracking-wide">
              {language === 'EN' ? 'Product Wholesale Comparison' : 'थोक उत्पाद तुलना'}
            </h3>
            <p className="text-xs text-luxury-gold-light/80">
              {language === 'EN' ? `Comparing ${compareList.length} premium salon supplies` : `${compareList.length} प्रीमियम सैलून उत्पादों की तुलना`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={clearCompare}
            className="text-xs font-semibold px-3 py-1.5 rounded bg-luxury-burgundy/40 text-rose-300 hover:bg-luxury-burgundy transition-colors"
          >
            {language === 'EN' ? 'Clear All' : 'सभी हटाएं'}
          </button>
          <button 
            onClick={() => setActiveTab('home')}
            className="text-luxury-ivory hover:text-luxury-gold transition-colors"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-x-auto">
        {compareList.map(product => (
          <div key={product.id} className="relative rounded-xl bg-luxury-chocolate border border-luxury-gold-light/20 overflow-hidden flex flex-col justify-between">
            <button 
              onClick={() => toggleCompare(product)}
              className="absolute top-2 right-2 p-1 bg-luxury-black/70 rounded-full text-rose-300 hover:bg-rose-500 hover:text-white transition-colors"
            >
              <X size={14} />
            </button>
            <div>
              <div className="p-4 bg-luxury-black/35 flex justify-center">
                <img src={product.imageUrl} alt={product.name} className="w-full h-44 object-cover rounded-lg" />
              </div>
              <div className="p-4 space-y-3">
                <div>
                  <span className="text-[10px] font-bold text-luxury-gold-light uppercase tracking-wider">{product.brand}</span>
                  <h4 className="font-bold text-luxury-ivory text-sm mt-0.5">{product.name}</h4>
                  <span className="text-xs text-luxury-gold-light/70">{product.variant}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs border-y border-luxury-gold-light/10 py-2">
                  <div>
                    <span className="text-luxury-gold-light/60 block">{language === 'EN' ? 'MRP' : 'एमआरपी'}</span>
                    <span className="text-luxury-ivory font-semibold line-through">₹{product.mrp}</span>
                  </div>
                  <div>
                    <span className="text-luxury-gold-light/60 block">{language === 'EN' ? 'Base Wholesale' : 'मूल थोक दर'}</span>
                    <span className="text-luxury-gold-light font-bold">₹{product.wholesalePrice}</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-luxury-gold-light tracking-wide block uppercase">
                    {language === 'EN' ? 'Quantity Slabs & Pricing' : 'मात्रा स्लैब और मूल्य'}
                  </span>
                  <div className="bg-luxury-black/40 rounded p-2 text-[11px] space-y-1">
                    {product.priceSlabs?.map((slab, i) => (
                      <div key={i} className="flex justify-between text-luxury-ivory/90">
                        <span>{slab.minQty}{slab.maxQty ? `–${slab.maxQty}` : '+'} pcs:</span>
                        <span className="font-semibold text-luxury-gold-light">₹{slab.price}</span>
                      </div>
                    )) || (
                      <div className="text-luxury-ivory/60 italic text-center">
                        {language === 'EN' ? 'Standard wholesale flat rate' : 'मानक थोक फ्लैट दर'}
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] bg-luxury-black/25 p-2 rounded border border-luxury-gold-light/5">
                  <div>
                    <span className="text-luxury-gold-light/60 block">SKU</span>
                    <span className="text-luxury-ivory font-mono">{product.sku}</span>
                  </div>
                  <div>
                    <span className="text-luxury-gold-light/60 block">MOQ</span>
                    <span className="text-luxury-gold-light font-bold">{product.minOrderQuantity} pcs</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-luxury-gold-light/10 bg-luxury-black/20">
              <button
                onClick={() => {
                  addToCart(product.id, product.minOrderQuantity);
                  setActiveTab('cart');
                }}
                className="w-full py-2 bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-luxury-black font-bold rounded text-xs flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
              >
                <ShoppingCart size={14} />
                {language === 'EN' ? 'Add Min Qty to Cart' : 'न्यूनतम मात्रा कार्ट में जोड़ें'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompareModal;
