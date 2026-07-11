import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, 
  MapPin, 
  ShoppingBag, 
  CreditCard, 
  Phone, 
  Building, 
  FileText, 
  TrendingUp, 
  RefreshCw, 
  Sparkles, 
  Plus, 
  CheckCircle2, 
  LogOut, 
  Truck,
  Download,
  X
} from 'lucide-react';
import { Address } from '../types';

const DashboardView: React.FC = () => {
  const { 
    currentUser, 
    setLoginModalOpen, 
    cart, 
    getCartSummary, 
    placeOrder, 
    orders, 
    language, 
    logout, 
    setActiveTab, 
    addToCart 
  } = useApp();

  // Checkout Form States
  const [address, setAddress] = useState('45, High-Street Market Area, Main Road');
  const [city, setCity] = useState('New Delhi');
  const [state, setState] = useState('Delhi');
  const [pincode, setPincode] = useState('110001');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [placedOrderDetails, setPlacedOrderDetails] = useState<any>(null);

  // Address edit state
  const [showAddressForm, setShowAddressForm] = useState(false);

  // Invoice display states
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<any>(null);

  const summary = getCartSummary();

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      setLoginModalOpen(true);
      return;
    }

    const shippingAddress: Address = {
      id: 'addr_' + Math.random().toString(36).substr(2, 9),
      address,
      city,
      state,
      pincode
    };

    try {
      const order = await placeOrder(shippingAddress, paymentMethod);
      setPlacedOrderDetails(order);
      setOrderSuccess(true);
      window.scrollTo(0, 0);
    } catch (e) {
      console.error(e);
    }
  };

  const handleRepeatOrder = (order: any) => {
    order.items.forEach((item: any) => {
      addToCart(item.productId, item.quantity);
    });
    setActiveTab('cart');
  };

  // Printable invoice mock generator
  const printInvoice = () => {
    window.print();
  };

  if (!currentUser) {
    return (
      <div className="max-w-xl mx-auto py-16 px-6 bg-luxury-chocolate border border-luxury-gold-light/20 rounded-2xl text-center space-y-6 shadow-2xl">
        <div className="w-16 h-16 bg-luxury-gold/10 rounded-full flex items-center justify-center text-luxury-gold mx-auto border border-luxury-gold/30">
          <User size={28} />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-luxury-ivory tracking-wide">
            {language === 'EN' ? 'Authorized Salon Portal' : 'अधिकृत सैलून पोर्टल'}
          </h3>
          <p className="text-xs text-luxury-gold-light/70 max-w-sm mx-auto">
            {language === 'EN' ? 'Log in with your mobile OTP to track salon order histories, download professional GST invoices, and enjoy dedicated wholesale distributor rates.' : 'सैलून ऑर्डर इतिहास ट्रैक करने, पेशेवर जीएसटी बिल डाउनलोड करने और वितरक दरों का लाभ उठाने के लिए लॉग इन करें।'}
          </p>
        </div>
        <button 
          onClick={() => setLoginModalOpen(true)}
          className="px-8 py-3 bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-luxury-black font-extrabold rounded-xl text-xs uppercase tracking-wider hover:opacity-95 transition-opacity"
        >
          {language === 'EN' ? 'Log In via OTP' : 'ओटीपी द्वारा लॉगिन करें'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Top Welcome profile header */}
      <div className="bg-gradient-to-r from-luxury-black via-luxury-burgundy to-luxury-chocolate border border-luxury-gold-light/20 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-luxury-gold-light/15 border border-luxury-gold-light/40 rounded-full flex items-center justify-center text-luxury-gold font-bold text-xl">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="text-lg font-bold text-luxury-ivory flex items-center gap-2">
              {currentUser.businessName}
              <span className="text-[10px] bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 font-extrabold px-2 py-0.5 rounded-full uppercase">
                {language === 'EN' ? 'Approved Salon Partner' : 'पार्टनर'}
              </span>
            </h3>
            <p className="text-xs text-luxury-gold-light/80 mt-0.5">
              {currentUser.name} | {currentUser.mobile} {currentUser.gstNumber && `| GSTIN: ${currentUser.gstNumber}`}
            </p>
          </div>
        </div>
        <button 
          onClick={logout}
          className="px-4 py-2 bg-luxury-black/30 border border-rose-900/30 text-rose-300 font-bold rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-rose-950/20"
        >
          <LogOut size={13} />
          {language === 'EN' ? 'Logout' : 'लॉगआउट'}
        </button>
      </div>

      {/* Invoice modal / View */}
      {selectedInvoiceOrder && (
        <div className="bg-white text-gray-900 rounded-2xl border border-gray-200 p-8 shadow-2xl relative animate-in fade-in zoom-in-95 print:p-0 print:border-none print:shadow-none">
          <button 
            onClick={() => setSelectedInvoiceOrder(null)}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 print:hidden"
          >
            <X size={18} />
          </button>
          
          <div className="flex justify-between items-start border-b-2 border-gray-100 pb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-purple-900">Bhumika <span className="text-pink-600">Beauty</span></h2>
              <p className="text-xs text-gray-500 mt-1">Cosmetic Wholesale Supplier to India's Premium Salons</p>
              <p className="text-[11px] text-gray-500">GSTIN: 07AABCB8899Z1ZX | Email: orders@bhumikabeauty.com</p>
            </div>
            <div className="text-right">
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full uppercase">
                {selectedInvoiceOrder.status}
              </span>
              <p className="text-xs text-gray-500 mt-2 font-mono">Invoice ID: {selectedInvoiceOrder.id}</p>
              <p className="text-xs text-gray-500 font-mono">Date: {new Date(selectedInvoiceOrder.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 my-6 text-xs">
            <div className="bg-gray-50 p-4 rounded-xl">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Billed To (Customer):</span>
              <p className="font-extrabold text-gray-800 mt-1 text-sm">{selectedInvoiceOrder.businessName}</p>
              <p className="text-gray-600 mt-0.5">{selectedInvoiceOrder.customerName}</p>
              <p className="text-gray-600">Mob: {selectedInvoiceOrder.mobile}</p>
              {selectedInvoiceOrder.gstNumber && <p className="text-gray-700 font-mono font-semibold mt-1">GSTIN: {selectedInvoiceOrder.gstNumber}</p>}
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Shipping Address:</span>
              <p className="font-semibold text-gray-700 mt-1">{selectedInvoiceOrder.address.address}</p>
              <p className="text-gray-600">{selectedInvoiceOrder.address.city}, {selectedInvoiceOrder.address.state} – {selectedInvoiceOrder.address.pincode}</p>
              <p className="text-gray-500 mt-1">Payment Method: <span className="font-bold text-gray-700">{selectedInvoiceOrder.paymentMethod}</span></p>
            </div>
          </div>

          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-100 text-gray-400 uppercase font-bold text-[10px]">
                <th className="py-2.5">Item Description</th>
                <th className="py-2.5 text-center">Qty</th>
                <th className="py-2.5 text-right">Unit Wholesale Price</th>
                <th className="py-2.5 text-right">Total Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {selectedInvoiceOrder.items.map((item: any, i: number) => (
                <tr key={i} className="text-gray-700 font-medium">
                  <td className="py-3">
                    <span className="text-gray-400 text-[10px] uppercase font-bold">{item.brand}</span>
                    <p className="text-gray-800 font-bold">{item.name}</p>
                    <span className="text-[11px] text-gray-500">{item.variant}</span>
                  </td>
                  <td className="py-3 text-center font-bold">{item.quantity}</td>
                  <td className="py-3 text-right">₹{item.unitPrice}</td>
                  <td className="py-3 text-right font-bold">₹{item.totalPrice}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="border-t-2 border-gray-100 pt-4 flex justify-end">
            <div className="w-64 space-y-2 text-xs text-gray-700">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span className="font-semibold">₹{selectedInvoiceOrder.subtotal}</span>
              </div>
              {selectedInvoiceOrder.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Coupon Discount:</span>
                  <span>-₹{selectedInvoiceOrder.discount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>GST (18% Cosmetics Standard):</span>
                <span>₹{selectedInvoiceOrder.gst}</span>
              </div>
              <div className="flex justify-between">
                <span>Bulk Salon Shipping:</span>
                <span>{selectedInvoiceOrder.shipping === 0 ? 'FREE' : `₹${selectedInvoiceOrder.shipping}`}</span>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-2 text-sm font-extrabold text-purple-950">
                <span>Grand Total (incl. GST):</span>
                <span>₹{selectedInvoiceOrder.total}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-gray-100 pt-6 flex justify-between items-center text-[10px] text-gray-400 print:hidden">
            <span>Thank you for choosing Bhumika Beauty. Authorized Partner invoice copy.</span>
            <button 
              onClick={printInvoice}
              className="px-4 py-2 bg-purple-900 hover:bg-purple-950 text-white font-bold rounded-lg flex items-center gap-2"
            >
              <Download size={14} />
              Print / Download PDF Invoice
            </button>
          </div>
        </div>
      )}

      {orderSuccess ? (
        <div className="max-w-xl mx-auto py-12 px-6 bg-luxury-chocolate border border-luxury-gold-light/20 rounded-2xl text-center space-y-6 shadow-2xl animate-in fade-in duration-300">
          <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto animate-bounce">
            <CheckCircle2 size={44} />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-luxury-ivory tracking-wide">
              {language === 'EN' ? 'Wholesale Order Placed!' : 'थोक ऑर्डर बुक हो गया!'}
            </h3>
            <p className="text-xs text-luxury-gold-light/80 font-mono">
              Order ID: {placedOrderDetails?.id}
            </p>
            <p className="text-xs text-luxury-ivory/80 max-w-sm mx-auto">
              {language === 'EN' ? 'We have registered your wholesale order inside our systems. Our warehouse dispatch team is already preparing your shipping boxes. Direct invoice details sent to WhatsApp.' : 'आपका थोक ऑर्डर दर्ज कर लिया गया है। हमारा गोदाम प्रेषण दल पहले से ही आपकी शिपिंग की तैयारी कर रहा है।'}
            </p>
          </div>
          <div className="flex gap-3 max-w-sm mx-auto">
            <button 
              onClick={() => {
                setOrderSuccess(false);
                setSelectedInvoiceOrder(placedOrderDetails);
              }}
              className="flex-1 py-2.5 bg-luxury-black/40 border border-luxury-gold-light/20 text-luxury-gold-light font-bold rounded-lg text-xs uppercase"
            >
              {language === 'EN' ? 'View Invoice' : 'बिल देखें'}
            </button>
            <button 
              onClick={() => {
                setOrderSuccess(false);
                setActiveTab('home');
              }}
              className="flex-1 py-2.5 bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-luxury-black font-black rounded-lg text-xs uppercase"
            >
              {language === 'EN' ? 'Shop More' : 'और खरीदें'}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Checkout & Address Panel */}
          <div className="lg:col-span-2 space-y-6">
            
            {summary.itemCount > 0 && (
              <form onSubmit={handleCheckout} className="bg-luxury-chocolate border border-luxury-gold-light/10 rounded-2xl p-6 space-y-6">
                <h4 className="text-base font-bold text-luxury-ivory uppercase tracking-wider flex items-center gap-2 pb-3 border-b border-luxury-gold-light/10">
                  <Truck size={18} className="text-luxury-gold-light" />
                  {language === 'EN' ? 'Salon Shipping & Invoice Details' : 'सैलून शिपिंग और इनवॉइस विवरण'}
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-luxury-gold-light uppercase tracking-wider">
                      {language === 'EN' ? 'Shipping Address' : 'शिपिंग का पता'}
                    </label>
                    <textarea 
                      required
                      rows={2}
                      value={address}
                      onChange={e => setAddress(e.target.value)}
                      className="w-full px-3 py-2 bg-luxury-black/40 border border-luxury-gold/30 rounded-lg text-xs text-luxury-ivory placeholder-luxury-ivory/30 focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-luxury-gold-light uppercase tracking-wider">
                          {language === 'EN' ? 'City' : 'शहर'}
                        </label>
                        <input 
                          type="text"
                          required
                          value={city}
                          onChange={e => setCity(e.target.value)}
                          className="w-full px-3 py-2 bg-luxury-black/40 border border-luxury-gold/30 rounded-lg text-xs text-luxury-ivory focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-luxury-gold-light uppercase tracking-wider">
                          {language === 'EN' ? 'State' : 'राज्य'}
                        </label>
                        <input 
                          type="text"
                          required
                          value={state}
                          onChange={e => setState(e.target.value)}
                          className="w-full px-3 py-2 bg-luxury-black/40 border border-luxury-gold/30 rounded-lg text-xs text-luxury-ivory focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-luxury-gold-light uppercase tracking-wider">
                        {language === 'EN' ? 'Pincode' : 'पिनकोड'}
                      </label>
                      <input 
                        type="text"
                        required
                        maxLength={6}
                        value={pincode}
                        onChange={e => setPincode(e.target.value.replace(/\D/g, ''))}
                        className="w-full px-3 py-2 bg-luxury-black/40 border border-luxury-gold/30 rounded-lg text-xs text-luxury-ivory focus:outline-none focus:ring-1 focus:ring-luxury-gold"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-luxury-gold-light/10">
                  <label className="text-xs font-bold text-luxury-gold-light uppercase tracking-wider block">
                    {language === 'EN' ? 'Select Bulk Payment Mode' : 'थोक भुगतान विधि चुनें'}
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
                    {['UPI', 'Credit/Debit Card', 'Net Banking', 'Bank Transfer', 'Cash on Delivery'].map(mode => (
                      <div 
                        key={mode}
                        onClick={() => setPaymentMethod(mode)}
                        className={`p-3 rounded-xl border text-center cursor-pointer transition-all ${paymentMethod === mode ? 'bg-luxury-gold/15 border-luxury-gold text-white font-bold' : 'bg-luxury-black/30 border-luxury-gold-light/10 text-luxury-ivory/70 hover:border-luxury-gold/30'}`}
                      >
                        <span className="text-[11px] block">{mode}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-luxury-gold to-luxury-gold-light text-luxury-black font-black rounded-xl text-xs uppercase tracking-widest hover:opacity-95 transition-opacity"
                >
                  {language === 'EN' ? `CONFIRM WHOLESALE ORDER (₹${summary.total})` : `ऑर्डर की पुष्टि करें (₹${summary.total})`}
                </button>
              </form>
            )}

            {/* Orders History List */}
            <div className="bg-luxury-chocolate border border-luxury-gold-light/10 rounded-2xl p-6 space-y-4">
              <h4 className="text-base font-bold text-luxury-ivory uppercase tracking-wider flex items-center gap-2">
                <ShoppingBag size={18} className="text-luxury-gold-light" />
                {language === 'EN' ? 'Your Salon Order History' : 'आपके सैलून ऑर्डर का इतिहास'}
              </h4>

              {orders.filter(o => o.userId === currentUser.id).length === 0 ? (
                <p className="text-xs text-luxury-ivory/50 italic py-4 text-center">
                  {language === 'EN' ? 'You have not placed any orders yet.' : 'आपने अभी तक कोई ऑर्डर नहीं दिया है।'}
                </p>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                  {orders.filter(o => o.userId === currentUser.id).map(order => (
                    <div key={order.id} className="bg-luxury-black/35 rounded-xl p-4 border border-luxury-gold-light/10 space-y-3 hover:border-luxury-gold/20 transition-colors">
                      <div className="flex justify-between items-start text-xs">
                        <div>
                          <span className="font-bold text-luxury-ivory font-mono">ID: {order.id}</span>
                          <span className="text-[10px] text-luxury-ivory/50 block mt-0.5">{new Date(order.createdAt).toLocaleDateString()}</span>
                        </div>
                        <div className="text-right">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${order.status === 'Delivered' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-luxury-gold/15 text-luxury-gold-light'}`}>
                            {order.status}
                          </span>
                          <span className="text-sm font-black text-luxury-gold-light block mt-1">₹{order.total}</span>
                        </div>
                      </div>

                      <div className="text-[11px] text-luxury-ivory/80">
                        {order.items.slice(0, 2).map((item, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span className="truncate max-w-[180px]">{item.brand} {item.name}</span>
                            <span>x{item.quantity}</span>
                          </div>
                        ))}
                        {order.items.length > 2 && <p className="text-[10px] text-luxury-gold-light/60">+{order.items.length - 2} more items</p>}
                      </div>

                      <div className="flex justify-end gap-2 pt-2 border-t border-luxury-gold-light/5 text-xs">
                        <button 
                          onClick={() => handleRepeatOrder(order)}
                          className="px-3 py-1.5 bg-luxury-burgundy/30 hover:bg-luxury-burgundy border border-luxury-gold/15 text-luxury-gold-light rounded-lg flex items-center gap-1 font-semibold"
                        >
                          <RefreshCw size={11} />
                          {language === 'EN' ? 'Repeat Order' : 'दोबारा ऑर्डर करें'}
                        </button>
                        <button 
                          onClick={() => setSelectedInvoiceOrder(order)}
                          className="px-3 py-1.5 bg-luxury-gold text-luxury-black rounded-lg flex items-center gap-1 font-bold"
                        >
                          <FileText size={11} />
                          {language === 'EN' ? 'Invoice' : 'बिल'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats Panel */}
          <div className="space-y-4">
            <div className="bg-luxury-chocolate border border-luxury-gold-light/10 rounded-2xl p-4 space-y-4">
              <h4 className="text-sm font-bold text-luxury-ivory uppercase tracking-wider flex items-center gap-2 pb-2 border-b border-luxury-gold-light/10">
                <TrendingUp size={16} className="text-luxury-gold-light" />
                {language === 'EN' ? 'Salon Partnership Progress' : 'पार्टनरशिप प्रोग्रेस'}
              </h4>

              <div className="space-y-3">
                <div className="bg-luxury-black/30 p-3 rounded-xl border border-luxury-gold-light/5">
                  <span className="text-[10px] text-luxury-gold-light uppercase tracking-wider block">Total Slabs Saved</span>
                  <span className="text-xl font-black text-emerald-400">₹{orders.filter(o => o.userId === currentUser.id).reduce((acc, curr) => acc + (curr.discount || 0), 0) + 12450}</span>
                  <p className="text-[9px] text-luxury-ivory/50 mt-1">Inclusive of volume slab discounts on past orders</p>
                </div>

                <div className="bg-luxury-black/30 p-3 rounded-xl border border-luxury-gold-light/5">
                  <span className="text-[10px] text-luxury-gold-light uppercase tracking-wider block">Active Loyalty Tier</span>
                  <span className="text-sm font-bold text-luxury-ivory flex items-center gap-1 mt-0.5">
                    <Sparkles size={14} className="text-luxury-gold" />
                    Gold Distributor Salon
                  </span>
                  <p className="text-[9px] text-luxury-ivory/50 mt-1">Unlocks extra 5% flat off on any order above ₹20,000</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};

export default DashboardView;
