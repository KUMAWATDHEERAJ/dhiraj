import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import CompareModal from '../components/CompareModal';

interface ProductGridProps {
  products: Product[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" id="bhumika-product-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
import { 
  Sparkles, 
  MapPin, 
  TrendingDown, 
  ShieldCheck, 
  Truck, 
  Users, 
  Star, 
  ChevronRight,
  Bookmark,
  Activity,
  Award
} from 'lucide-react';

const HomePage: React.FC = () => {
  const { products, searchQuery, setSearchQuery, language, compareList, setActiveTab } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('All Brands');
  const [sortBy, setSortBy] = useState<string>('featured');

  // Categories list
  const categories = useMemo(() => {
    const cats = new Set<string>();
    products.forEach(p => {
      if (p.category) cats.add(p.category);
    });
    return ['All', ...Array.from(cats)];
  }, [products]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;

      let matchesSubCategory = true;
      if (selectedCategory === 'Wax' && selectedSubCategory !== 'All Brands') {
        if (selectedSubCategory === 'Rica') {
          matchesSubCategory = product.brand === 'Rica';
        } else if (selectedSubCategory === 'Alves Premium') {
          matchesSubCategory = product.brand === 'Alves Premium' || product.brand === 'Alves';
        } else if (selectedSubCategory === 'Rich Up') {
          matchesSubCategory = product.brand === 'Rich Up';
        } else if (selectedSubCategory === 'Bhugod') {
          matchesSubCategory = product.brand === 'Bhugod' || product.brand === 'Bhugol';
        } else if (selectedSubCategory === 'Wax Beans & Stripless') {
          matchesSubCategory = product.name.toLowerCase().includes('bean') || product.name.toLowerCase().includes('stripless') || product.name.toLowerCase().includes('film');
        } else if (selectedSubCategory === 'Strips & Accessories') {
          matchesSubCategory = product.name.toLowerCase().includes('strip') || product.name.toLowerCase().includes('spatula') || product.name.toLowerCase().includes('heater');
        }
      } else if (selectedCategory === 'Facial Kits' && selectedSubCategory !== 'All Brands') {
        if (selectedSubCategory === 'Rich Up') {
          matchesSubCategory = product.brand === 'Rich Up';
        } else if (selectedSubCategory === 'Alvis') {
          matchesSubCategory = product.brand === 'Alvis';
        } else if (selectedSubCategory === 'La-Blonde') {
          matchesSubCategory = product.brand === 'La-Blonde';
        } else if (selectedSubCategory === 'O3+ & Emos') {
          matchesSubCategory = product.brand === 'O3+' || product.brand === 'Emos';
        }
      }

      return matchesSearch && matchesCategory && matchesSubCategory;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.wholesalePrice - b.wholesalePrice;
      if (sortBy === 'price-high') return b.wholesalePrice - a.wholesalePrice;
      if (sortBy === 'discount') return b.discountPercentage - a.discountPercentage;
      if (sortBy === 'bestseller') return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      return 0; // featured default
    });
  }, [products, searchQuery, selectedCategory, selectedSubCategory, sortBy]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setSelectedSubCategory('All Brands');
  };

  const handleShopWholesaleClick = () => {
    const catalogEl = document.getElementById('wholesale-catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-10">
      
      {/* Hero Banner Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-luxury-black via-luxury-burgundy to-luxury-chocolate border border-luxury-gold-light/25 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-luxury-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-luxury-burgundy/20 rounded-full blur-3xl"></div>
        
        <div className="relative px-6 py-12 md:py-20 md:px-12 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-luxury-gold/10 border border-luxury-gold/30 rounded-full text-[10px] md:text-xs text-luxury-gold-light font-black uppercase tracking-wider animate-pulse">
            <Award size={13} />
            {language === 'EN' ? "India's Premier B2B Sourcing Hub" : "भारत का मुख्य थोक स्रोत"}
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl md:text-5xl font-black text-luxury-ivory tracking-wide leading-tight">
              India's Trusted Cosmetic<br />
              <span className="text-luxury-gold">Wholesale Supplier</span>
            </h2>
            <p className="text-sm md:text-lg text-luxury-gold-light/85 font-medium">
              Bulk Orders at Wholesale Prices for Salons, Parlours, and Distributors.
            </p>
          </div>

          <div className="flex flex-wrap gap-3.5 pt-2">
            <button 
              onClick={handleShopWholesaleClick}
              className="px-6 py-3 bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-luxury-black font-black rounded-xl text-xs uppercase tracking-widest hover:opacity-95 shadow-lg shadow-luxury-gold/10 transition-all transform hover:-translate-y-0.5"
            >
              {language === 'EN' ? 'Shop Wholesale' : 'थोक खरीदारी करें'}
            </button>
            <button 
              onClick={() => setActiveTab('contact')}
              className="px-6 py-3 bg-luxury-black/35 border border-luxury-gold-light/35 text-luxury-gold-light font-bold rounded-xl text-xs uppercase tracking-wider hover:bg-white/5 transition-colors"
            >
              {language === 'EN' ? 'Request Sourcing Call' : 'कॉल अनुरोध'}
            </button>
          </div>
        </div>
      </div>

      {/* Popular Brands Scrolling Ribbon */}
      <div className="space-y-3">
        <span className="text-[10px] font-black text-luxury-gold-light tracking-widest uppercase text-center block">
          {language === 'EN' ? 'Authorized Sourcing Distribution Brands' : 'अधिकृत वितरण ब्रांड्स'}
        </span>
        <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6 bg-luxury-chocolate/35 p-4 rounded-2xl border border-luxury-gold-light/10">
          {['L\'Oreal Professional', 'Rica Brazilian', 'O3+ Professional', 'VLCC', 'Lotus Herbals', 'Matrix Biolage', 'Streax Professional'].map(brand => (
            <div key={brand} className="px-4 py-2 rounded-xl bg-luxury-black/30 border border-luxury-gold-light/5 text-xs font-black text-luxury-ivory/80 tracking-wide">
              {brand}
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic Slabs Sourcing Explanation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: language === 'EN' ? 'Flexible Volume Slabs' : 'लचीला वॉल्यूम स्लैब',
            desc: language === 'EN' ? 'Purchase higher quantities to automatically unlock massive drops in unit rates.' : 'इकाई दरों में बड़ी छूट अनलॉक करने के लिए अधिक मात्रा में खरीदें।',
            icon: TrendingDown
          },
          {
            title: language === 'EN' ? '100% Genuine Direct' : '100% असली सीधे निर्माता से',
            desc: language === 'EN' ? 'Every cosmetics batch is supplied with an official GST invoice matching manufacturer specifications.' : 'हर कॉस्मेटिक्स बैच आधिकारिक जीएसटी चालान के साथ सीधे प्रदान किया जाता है।',
            icon: ShieldCheck
          },
          {
            title: language === 'EN' ? 'Free Logistics Hub' : 'मुफ़्त परिवहन हब',
            desc: language === 'EN' ? 'Enjoy free dispatch logistics on bulk beauty supplies above ₹10,000 across India.' : 'भारत भर में ₹10,000 से ऊपर के थोक ऑर्डर पर मुफ्त डिलीवरी का आनंद लें।',
            icon: Truck
          }
        ].map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <div key={idx} className="bg-luxury-chocolate border border-luxury-gold-light/10 p-5 rounded-2xl flex gap-4 items-start shadow-md hover:border-luxury-gold/20 transition-all">
              <div className="p-2.5 bg-luxury-gold/15 rounded-xl border border-luxury-gold/30 text-luxury-gold shrink-0">
                <Icon size={18} />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-extrabold text-luxury-ivory tracking-wide">{feat.title}</h4>
                <p className="text-xs text-luxury-ivory/70 leading-relaxed">{feat.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating comparison notice */}
      {compareList.length > 0 && (
        <div className="bg-luxury-gold-light/15 border border-luxury-gold p-4 rounded-xl flex justify-between items-center text-xs animate-bounce">
          <span className="text-luxury-ivory font-bold">
            {language === 'EN' ? `You have selected ${compareList.length} products to compare side-by-side!` : `आपने तुलना करने के लिए ${compareList.length} उत्पाद चुने हैं!`}
          </span>
          <button 
            onClick={() => { setActiveTab('compare'); }}
            className="px-3.5 py-1.5 bg-luxury-gold text-luxury-black font-extrabold rounded hover:opacity-95 text-[11px]"
          >
            {language === 'EN' ? 'Compare Now' : 'तुलना करें'}
          </button>
        </div>
      )}

      {/* Product Catalog Section */}
      <div id="wholesale-catalog" className="space-y-6 scroll-mt-24">
        
        {/* Filters and controls row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-luxury-gold-light/10">
          <div>
            <h3 className="text-lg font-bold text-luxury-ivory tracking-wide flex items-center gap-2">
              <Activity className="text-luxury-gold" size={18} />
              {language === 'EN' ? 'Wholesale Sourcing Catalogue' : 'थोक स्रोत कैटलॉग'}
            </h3>
            <p className="text-xs text-luxury-gold-light/80 mt-0.5">
              {filteredProducts.length} {language === 'EN' ? 'beauty products match filters' : 'सौंदर्य उत्पाद उपलब्ध हैं'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            {/* Sort selector */}
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="px-3 py-1.5 bg-luxury-chocolate border border-luxury-gold/25 rounded-lg text-xs text-luxury-gold-light font-bold focus:outline-none"
            >
              <option value="featured" className="bg-luxury-chocolate">Featured</option>
              <option value="bestseller" className="bg-luxury-chocolate">Bestseller First</option>
              <option value="price-low" className="bg-luxury-chocolate">Price: Low to High</option>
              <option value="price-high" className="bg-luxury-chocolate">Price: High to Low</option>
              <option value="discount" className="bg-luxury-chocolate">Volume Discount %</option>
            </select>
          </div>
        </div>

        {/* Dynamic Category Tabs */}
        <div className="flex gap-2 pb-2 overflow-x-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${selectedCategory === cat ? 'bg-luxury-gold text-luxury-black font-extrabold' : 'bg-luxury-black/35 text-luxury-ivory hover:bg-luxury-burgundy/25'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Wax Sub-category Tabs */}
        {selectedCategory === 'Wax' && (
          <div className="flex gap-2 p-2.5 bg-luxury-chocolate/45 rounded-2xl border border-luxury-gold-light/10 overflow-x-auto animate-in fade-in slide-in-from-top-1 duration-250">
            {['All Brands', 'Rica', 'Alves Premium', 'Rich Up', 'Bhugod', 'Wax Beans & Stripless', 'Strips & Accessories'].map(subCat => (
              <button
                key={subCat}
                onClick={() => setSelectedSubCategory(subCat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all whitespace-nowrap border ${selectedSubCategory === subCat ? 'bg-luxury-gold/15 border-luxury-gold text-luxury-gold-light font-black shadow-inner shadow-luxury-gold/5' : 'bg-transparent border-transparent text-luxury-ivory/65 hover:text-luxury-ivory hover:bg-white/5'}`}
              >
                {subCat}
              </button>
            ))}
          </div>
        )}

        {/* Dynamic Facial Kits Sub-category Tabs */}
        {selectedCategory === 'Facial Kits' && (
          <div className="flex gap-2 p-2.5 bg-luxury-chocolate/45 rounded-2xl border border-luxury-gold-light/10 overflow-x-auto animate-in fade-in slide-in-from-top-1 duration-250">
            {['All Brands', 'Rich Up', 'Alvis', 'La-Blonde', 'O3+ & Emos'].map(subCat => (
              <button
                key={subCat}
                onClick={() => setSelectedSubCategory(subCat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all whitespace-nowrap border ${selectedSubCategory === subCat ? 'bg-luxury-gold/15 border-luxury-gold text-luxury-gold-light font-black shadow-inner shadow-luxury-gold/5' : 'bg-transparent border-transparent text-luxury-ivory/65 hover:text-luxury-ivory hover:bg-white/5'}`}
              >
                {subCat}
              </button>
            ))}
          </div>
        )}

        {/* Catalog Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-12 text-center text-luxury-ivory/50 bg-luxury-chocolate/30 rounded-2xl border border-luxury-gold-light/10">
            {language === 'EN' ? 'No cosmetic products found matching that query.' : 'इस खोज के लिए कोई उत्पाद नहीं मिला।'}
          </div>
        ) : (
          <ProductGrid products={filteredProducts} />
        )}
      </div>

      {/* Customer Testimonials Carousels */}
      <div className="space-y-4">
        <span className="text-[10px] font-black text-luxury-gold-light tracking-widest uppercase text-center block">
          {language === 'EN' ? 'Trusted by 5,000+ Beauty Parlours & Salons in India' : '५,००० से अधिक पार्लर मालिकों का विश्वास'}
        </span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              name: 'Neha Parlours',
              loc: 'Rajouri Garden, Delhi',
              text: language === 'EN' ? 'Sourcing Rica Brazil Wax from Bhumika Beauty saved us ₹14,000 last month alone! The slab pricing works perfectly for our franchise.' : 'रीका वैक्स भूमिका ब्यूटी से थोक में मंगाने पर हमें पिछले महीने ₹14,000 की बचत हुई!',
              rating: 5
            },
            {
              name: 'Glow Unisex Salon',
              loc: 'Jaipur, Rajasthan',
              text: language === 'EN' ? 'Direct delivery is extremely fast and reliable. Authentic L\'Oreal professional range invoices help us file GST without problems.' : 'सीधी डिलीवरी बहुत तेज़ और विश्वसनीय है। असली लोरियल रेंज जीएसटी चालान के साथ मिलती है।',
              rating: 5
            },
            {
              name: 'Bhumika Cosmetology Hub',
              loc: 'Noida, UP',
              text: language === 'EN' ? 'Their restock notifications and custom price requests are amazing. Very cooperative team and direct factory rates!' : 'स्टॉक सूचनाएं और लक्षित मूल्य अनुकूलन बहुत ही शानदार हैं। बहुत ही सहयोगी टीम!',
              rating: 5
            }
          ].map((testi, index) => (
            <div key={index} className="bg-luxury-chocolate/85 border border-luxury-gold-light/15 p-5 rounded-2xl space-y-3">
              <div className="flex gap-1 text-luxury-gold">
                {[...Array(testi.rating)].map((_, i) => (
                  <Star key={i} size={13} fill="currentColor" />
                ))}
              </div>
              <p className="text-xs text-luxury-ivory/80 italic leading-relaxed">"{testi.text}"</p>
              <div>
                <h5 className="text-xs font-extrabold text-luxury-ivory">{testi.name}</h5>
                <span className="text-[10px] text-luxury-gold-light">{testi.loc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* delivery and logistics coverage map banner */}
      <div className="bg-luxury-chocolate/90 border border-luxury-gold-light/20 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl">
        <div className="space-y-2 text-center md:text-left">
          <h4 className="text-base font-extrabold text-luxury-ivory tracking-wide flex items-center justify-center md:justify-start gap-2">
            <MapPin className="text-rose-400" size={18} />
            {language === 'EN' ? 'Dispatch Logistics Coverage Across India' : 'भारत भर में त्वरित प्रेषण लॉजिस्टिक्स'}
          </h4>
          <p className="text-xs text-luxury-gold-light/80 leading-relaxed max-w-xl">
            {language === 'EN' ? 'Daily freight logistics dispatching to Delhi-NCR, Haryana, Punjab, UP, Rajasthan, Maharashtra, Karnataka, Gujarat, and West Bengal.' : 'दिल्ली-एनसीआर, हरियाणा, पंजाब, यूपी, राजस्थान, महाराष्ट्र, गुजरात और पश्चिम बंगाल के लिए रोज़ाना थोक प्रेषण।'}
          </p>
        </div>
        <div className="flex gap-3 bg-luxury-black/35 px-4 py-2.5 rounded-xl border border-luxury-gold-light/5 text-xs text-luxury-gold-light/95 font-bold whitespace-nowrap">
          <span>{language === 'EN' ? 'Free Transit Insurance Included' : 'मुफ़्त पारगमन बीमा शामिल'}</span>
        </div>
      </div>

    </div>
  );
};

export default HomePage;
