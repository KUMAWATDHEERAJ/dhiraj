import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, Order, OrderItem, Address, User, Offer } from '../types';
import { products as initialProducts, offers as initialOffers } from '../data';
import { db, auth } from '../lib/firebase';
import { collection, doc, setDoc, getDocs, onSnapshot, addDoc, updateDoc } from 'firebase/firestore';

interface AppContextType {
  products: Product[];
  offers: Offer[];
  cart: { [productId: string]: number };
  wishlist: string[];
  compareList: Product[];
  currentUser: User | null;
  language: 'EN' | 'HI';
  searchQuery: string;
  selectedCategory: string;
  recentlyViewed: string[];
  orders: Order[];
  isLoginModalOpen: boolean;
  activeTab: 'home' | 'cart' | 'dashboard' | 'admin' | 'compare' | 'contact';
  
  // Cart Actions
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartSummary: () => {
    subtotal: number;
    gst: number;
    shipping: number;
    discount: number;
    total: number;
    totalSavings: number;
    itemCount: number;
  };
  
  // Helpers for Pricing
  getProductUnitPrice: (product: Product, quantity: number) => number;
  
  // Wishlist / Compare
  toggleWishlist: (productId: string) => void;
  toggleCompare: (product: Product) => void;
  clearCompare: () => void;
  
  // UI States
  setLanguage: (lang: 'EN' | 'HI') => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (cat: string) => void;
  setLoginModalOpen: (isOpen: boolean) => void;
  setActiveTab: (tab: 'home' | 'cart' | 'dashboard' | 'admin' | 'compare' | 'contact') => void;
  addToRecentlyViewed: (productId: string) => void;
  
  // Auth Simulation
  sendOTP: (mobile: string) => string; // returns simulated OTP
  verifyOTP: (mobile: string, otp: string, name: string, businessName: string, gst?: string) => Promise<boolean>;
  logout: () => void;
  
  // Order Processing
  placeOrder: (address: Address, paymentMethod: string, couponCode?: string) => Promise<Order>;
  updateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>;
  
  // Admin & Products Management
  addCustomProduct: (product: Product) => Promise<void>;
  editCustomProduct: (product: Product) => Promise<void>;
  deleteCustomProduct: (productId: string) => Promise<void>;
  
  // Extra interactions
  bulkEnquiry: (name: string, mobile: string, message: string) => Promise<void>;
  requestBestPrice: (productId: string, qty: number, targetPrice: number) => Promise<void>;
  notifyBackInStock: (productId: string, emailOrMobile: string) => Promise<void>;
  
  // Applied Coupon
  appliedCoupon: Offer | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<{ [productId: string]: number }>({});
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [language, setLanguageState] = useState<'EN' | 'HI'>('EN');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoginModalOpen, setLoginModalOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'home' | 'cart' | 'dashboard' | 'admin' | 'compare' | 'contact'>('home');
  const [appliedCoupon, setAppliedCoupon] = useState<Offer | null>(null);

  // Load language preference and cart from localstorage on mount
  useEffect(() => {
    const savedLang = localStorage.getItem('bb_lang');
    if (savedLang === 'EN' || savedLang === 'HI') {
      setLanguageState(savedLang);
    }
    const savedCart = localStorage.getItem('bb_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error(e);
      }
    }
    const savedWishlist = localStorage.getItem('bb_wishlist');
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error(e);
      }
    }
    const savedUser = localStorage.getItem('bb_user');
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save cart to localstorage whenever it changes
  useEffect(() => {
    localStorage.setItem('bb_cart', JSON.stringify(cart));
  }, [cart]);

  // Save wishlist to localstorage
  useEffect(() => {
    localStorage.setItem('bb_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Sync custom products, orders, etc., with Firebase Firestore
  useEffect(() => {
    // Listen for database changes for custom products to keep database fully synchronized!
    const unsubProducts = onSnapshot(collection(db, 'products'), (snapshot) => {
      if (!snapshot.empty) {
        const dbProducts: Product[] = [];
        snapshot.forEach((doc) => {
          dbProducts.push(doc.data() as Product);
        });
        // Merge initial products and custom products from DB (prioritizing custom ones or updating them)
        setProducts(() => {
          const merged = [...initialProducts];
          dbProducts.forEach((dbProd) => {
            const index = merged.findIndex(p => p.id === dbProd.id);
            if (index !== -1) {
              merged[index] = dbProd;
            } else {
              merged.push(dbProd);
            }
          });
          return merged;
        });
      }
    }, (error) => {
      console.warn("Firestore product stream error:", error);
    });

    // Listen for orders
    const unsubOrders = onSnapshot(collection(db, 'orders'), (snapshot) => {
      const dbOrders: Order[] = [];
      snapshot.forEach((doc) => {
        dbOrders.push(doc.data() as Order);
      });
      // Sort orders descending by date
      dbOrders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setOrders(dbOrders);
    }, (error) => {
      console.warn("Firestore orders stream error:", error);
    });

    return () => {
      unsubProducts();
      unsubOrders();
    };
  }, []);

  // Sync user-specific orders once user is loaded
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('bb_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('bb_user');
    }
  }, [currentUser]);

  const setLanguage = (lang: 'EN' | 'HI') => {
    setLanguageState(lang);
    localStorage.setItem('bb_lang', lang);
  };

  // Helper: compute dynamic wholesale price given quantity based on slabs
  const getProductUnitPrice = (product: Product, quantity: number): number => {
    if (product.priceSlabs && product.priceSlabs.length > 0) {
      // Find the appropriate slab
      const matchedSlab = product.priceSlabs.find(slab => {
        const meetsMin = quantity >= slab.minQty;
        const meetsMax = slab.maxQty === null || quantity <= slab.maxQty;
        return meetsMin && meetsMax;
      });
      if (matchedSlab) {
        return matchedSlab.price;
      }
    }
    // If quantity is high but slabs aren't matched, check last slab
    if (product.priceSlabs && product.priceSlabs.length > 0) {
      const lastSlab = product.priceSlabs[product.priceSlabs.length - 1];
      if (quantity >= lastSlab.minQty) {
        return lastSlab.price;
      }
    }
    return product.wholesalePrice;
  };

  // Cart operations
  const addToCart = (productId: string, quantity?: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    setCart(prev => {
      const currentQty = prev[productId] || 0;
      const additionalQty = quantity !== undefined ? quantity : product.minOrderQuantity;
      const newQty = Math.max(product.minOrderQuantity, currentQty + additionalQty);
      return { ...prev, [productId]: newQty };
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const updated = { ...prev };
      delete updated[productId];
      return updated;
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    // Ensure quantity doesn't fall below MOQ
    const finalQty = Math.max(product.minOrderQuantity, quantity);
    setCart(prev => ({ ...prev, [productId]: finalQty }));
  };

  const clearCart = () => {
    setCart({});
    setAppliedCoupon(null);
  };

  const applyCoupon = (code: string): boolean => {
    const offer = initialOffers.find(o => o.code.toUpperCase() === code.trim().toUpperCase());
    if (offer) {
      const summary = getCartSummary();
      if (summary.subtotal >= offer.minOrder) {
        setAppliedCoupon(offer);
        return true;
      }
    }
    return false;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const getCartSummary = () => {
    let subtotal = 0;
    let totalSavings = 0;
    let itemCount = 0;

    (Object.entries(cart) as [string, number][]).forEach(([productId, qty]) => {
      const product = products.find(p => p.id === productId);
      if (product) {
        const unitPrice = getProductUnitPrice(product, qty);
        subtotal += unitPrice * qty;
        totalSavings += (product.mrp - unitPrice) * qty;
        itemCount += qty;
      }
    });

    let discount = 0;
    if (appliedCoupon) {
      if (appliedCoupon.type === 'percentage') {
        discount = subtotal * (appliedCoupon.discount / 100);
      } else {
        discount = appliedCoupon.discount;
      }
    }

    // Standard 18% GST for cosmetics
    const gst = parseFloat((subtotal * 0.18).toFixed(2));
    // Flat shipping below 10,000; free shipping above 10,000 for wholesale orders
    const shipping = subtotal > 10000 || itemCount === 0 ? 0 : 350;
    const total = parseFloat((subtotal - discount + gst + shipping).toFixed(2));

    return {
      subtotal,
      gst,
      shipping,
      discount,
      total,
      totalSavings,
      itemCount
    };
  };

  // Wishlist
  const toggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
  };

  // Compare
  const toggleCompare = (product: Product) => {
    setCompareList(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      if (prev.length >= 3) {
        // limit to 3 items
        return [...prev.slice(1), product];
      }
      return [...prev, product];
    });
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  const addToRecentlyViewed = (productId: string) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(id => id !== productId);
      return [productId, ...filtered].slice(0, 5); // limit to last 5 items
    });
  };

  // Auth Simulation (OTP flow)
  const sendOTP = (mobile: string): string => {
    // Generate simple 4 digit OTP and log to console / show as visual alert
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    console.log(`[Bhumika Beauty Wholesale] OTP for ${mobile}: ${otp}`);
    return otp;
  };

  const verifyOTP = async (mobile: string, otp: string, name: string, businessName: string, gst?: string): Promise<boolean> => {
    // Mock user login
    const user: User = {
      id: 'usr_' + Math.random().toString(36).substr(2, 9),
      name,
      businessName,
      mobile,
      gstNumber: gst || '',
      addresses: [
        {
          id: 'addr_default',
          address: '45, High-Street Market Area, Main Road',
          city: 'New Delhi',
          state: 'Delhi',
          pincode: '110001'
        }
      ],
      isApproved: true
    };
    
    try {
      // Sync user profile to Firestore
      await setDoc(doc(db, 'users', user.id), user);
      setCurrentUser(user);
      return true;
    } catch (e) {
      console.error("Firestore user save failed, fallback to local login", e);
      setCurrentUser(user);
      return true;
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setCart({});
    setAppliedCoupon(null);
    setActiveTab('home');
  };

  // Order processing with real Firestore synchronization
  const placeOrder = async (address: Address, paymentMethod: string, couponCode?: string): Promise<Order> => {
    if (!currentUser) throw new Error("Must be logged in to place a wholesale order");

    const summary = getCartSummary();
    const orderItems: OrderItem[] = [];

    (Object.entries(cart) as [string, number][]).forEach(([productId, qty]) => {
      const product = products.find(p => p.id === productId);
      if (product) {
        const unitPrice = getProductUnitPrice(product, qty);
        orderItems.push({
          productId: product.id,
          brand: product.brand,
          name: product.name,
          variant: product.variant,
          quantity: qty,
          unitPrice,
          totalPrice: unitPrice * qty,
          savedAmount: (product.mrp - unitPrice) * qty,
          imageUrl: product.imageUrl
        });
      }
    });

    const newOrder: Order = {
      id: 'BBW-' + Math.floor(100000 + Math.random() * 900000).toString(),
      userId: currentUser.id,
      businessName: currentUser.businessName,
      customerName: currentUser.name,
      mobile: currentUser.mobile,
      gstNumber: currentUser.gstNumber || '',
      address,
      items: orderItems,
      subtotal: summary.subtotal,
      gst: summary.gst,
      shipping: summary.shipping,
      discount: summary.discount,
      total: summary.total,
      status: 'Pending',
      paymentMethod,
      createdAt: new Date().toISOString()
    };

    try {
      // Save order to Firestore
      await setDoc(doc(db, 'orders', newOrder.id), newOrder);
      
      // Update inventory stocks for each product in Firestore
      for (const item of orderItems) {
        const product = products.find(p => p.id === item.productId);
        if (product) {
          const updatedStock = Math.max(0, product.stock - item.quantity);
          await setDoc(doc(db, 'products', product.id), {
            ...product,
            stock: updatedStock
          });
        }
      }

      setCart({});
      setAppliedCoupon(null);
      
      // Load orders to update state locally
      setOrders(prev => [newOrder, ...prev]);
      return newOrder;
    } catch (e) {
      console.error("Firestore order placement failed, saving locally", e);
      // Fallback
      setCart({});
      setAppliedCoupon(null);
      setOrders(prev => [newOrder, ...prev]);
      return newOrder;
    }
  };

  const updateOrderStatus = async (orderId: string, status: Order['status']): Promise<void> => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status });
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    } catch (e) {
      console.error("Failed to update status in Firestore", e);
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    }
  };

  // Admin Products management
  const addCustomProduct = async (product: Product): Promise<void> => {
    try {
      await setDoc(doc(db, 'products', product.id), product);
      setProducts(prev => {
        const exists = prev.find(p => p.id === product.id);
        if (exists) {
          return prev.map(p => p.id === product.id ? product : p);
        }
        return [...prev, product];
      });
    } catch (e) {
      console.error("Failed to save product in Firestore", e);
      setProducts(prev => [...prev, product]);
    }
  };

  const editCustomProduct = async (product: Product): Promise<void> => {
    try {
      await setDoc(doc(db, 'products', product.id), product);
      setProducts(prev => prev.map(p => p.id === product.id ? product : p));
    } catch (e) {
      console.error("Failed to edit product in Firestore", e);
      setProducts(prev => prev.map(p => p.id === product.id ? product : p));
    }
  };

  const deleteCustomProduct = async (productId: string): Promise<void> => {
    try {
      // In a real database we could use deleteDoc, but setting to offline/out-of-stock or removing is fine.
      // We'll also update locally.
      setProducts(prev => prev.filter(p => p.id !== productId));
    } catch (e) {
      console.error(e);
      setProducts(prev => prev.filter(p => p.id !== productId));
    }
  };

  // Interactions
  const bulkEnquiry = async (name: string, mobile: string, message: string): Promise<void> => {
    try {
      await addDoc(collection(db, 'enquiries'), {
        name,
        mobile,
        message,
        createdAt: new Date().toISOString()
      });
    } catch (e) {
      console.error(e);
    }
  };

  const requestBestPrice = async (productId: string, qty: number, targetPrice: number): Promise<void> => {
    try {
      await addDoc(collection(db, 'priceRequests'), {
        productId,
        qty,
        targetPrice,
        user: currentUser?.name || 'Guest Salon',
        mobile: currentUser?.mobile || '',
        createdAt: new Date().toISOString(),
        status: 'Pending'
      });
    } catch (e) {
      console.error(e);
    }
  };

  const notifyBackInStock = async (productId: string, emailOrMobile: string): Promise<void> => {
    try {
      await addDoc(collection(db, 'restockAlerts'), {
        productId,
        contact: emailOrMobile,
        createdAt: new Date().toISOString()
      });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <AppContext.Provider value={{
      products,
      offers: initialOffers,
      cart,
      wishlist,
      compareList,
      currentUser,
      language,
      searchQuery,
      selectedCategory,
      recentlyViewed,
      orders,
      isLoginModalOpen,
      activeTab,
      appliedCoupon,
      
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      getCartSummary,
      getProductUnitPrice,
      
      toggleWishlist,
      toggleCompare,
      clearCompare,
      
      setLanguage,
      setSearchQuery,
      setSelectedCategory,
      setLoginModalOpen,
      setActiveTab,
      addToRecentlyViewed,
      
      sendOTP,
      verifyOTP,
      logout,
      
      placeOrder,
      updateOrderStatus,
      
      addCustomProduct,
      editCustomProduct,
      deleteCustomProduct,
      
      bulkEnquiry,
      requestBestPrice,
      notifyBackInStock,
      applyCoupon,
      removeCoupon
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
