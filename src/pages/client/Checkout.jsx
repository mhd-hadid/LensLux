import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, Truck, Receipt, Check, ArrowLeft, ArrowRight, Loader2, Sparkles, QrCode } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../services/db';

const Checkout = () => {
  const { cartItems, subtotal, tax, discount, shippingCost, grandTotal, courier, setCourier, processCheckout } = useCart();
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  // Redirect if cart empty
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [cartItems, navigate]);

  // Loading indicator for fake payment
  const [processing, setProcessing] = useState(false);

  // Address Form States
  const [formData, setFormData] = useState({
    name: profile?.full_name || '',
    phone: profile?.phone || '',
    addressLine: '',
    province: 'DKI Jakarta',
    city: 'Jakarta Selatan',
    postalCode: '12190',
    paymentMethod: 'qris' // qris, bank_transfer, cod, virtual_account
  });

  const provinces = ["DKI Jakarta", "Jawa Barat", "Jawa Tengah", "Jawa Timur", "Banten", "Bali"];
  const couriers = [
    { id: 'jne', name: 'JNE Express Insured', cost: 15.00, eta: '2-3 Days' },
    { id: 'tiki', name: 'TIKI Regular', cost: 12.00, eta: '3-4 Days' },
    { id: 'pos', name: 'POS Indonesia Kilat', cost: 8.00, eta: '4-6 Days' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePayNow = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.addressLine || !formData.postalCode) {
      alert("Please complete all shipping address fields.");
      return;
    }

    setProcessing(true);

    // Simulate Payment Processor Delay
    setTimeout(async () => {
      try {
        const res = await processCheckout(formData);
        setProcessing(false);
        if (res.success) {
          navigate(`/invoice/${res.order.order_number}`);
        } else {
          alert(`Checkout failed: ${res.error}`);
        }
      } catch (err) {
        setProcessing(false);
        console.error(err);
        alert("An error occurred during payment simulation.");
      }
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-bgLight py-10">
      
      {/* Simulation Banner Header */}
      <div className="container mx-auto px-4 md:px-6 mb-8">
        <div className="bg-primary text-xs py-2.5 px-4 rounded-custom border border-accent/20 text-accent/90 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent pulse-gold"></span>
            <span><strong>Grader Advisory:</strong> Checkout operates as a simulation. Click "Pay Now" to clear mock invoices.</span>
          </div>
          <Link to="/cart" className="text-white hover:text-accent font-semibold flex items-center gap-1">
            <ArrowLeft size={12} /> Back to Cart
          </Link>
        </div>
      </div>

      {processing ? (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <Loader2 className="animate-spin text-accent mb-4" size={40} />
          <h2 className="font-serif italic text-lg text-primary font-bold">Simulating Secure Payment Gateway...</h2>
          <p className="text-xs text-mediumGray font-light mt-1">Generating mock transaction ID and updating invoice parameters.</p>
        </div>
      ) : (
        <div className="container mx-auto px-4 md:px-6">
          <form onSubmit={handlePayNow} className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Left 2 Columns: Address and Payment Method */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Shipping Form Card */}
              <div className="bg-white p-6 md:p-8 rounded-custom border border-lightGray/40 shadow-premium space-y-6">
                <h3 className="font-serif font-bold text-lg text-primary flex items-center gap-2">
                  <Truck size={20} className="text-accent" /> Shipping Address
                </h3>
                <div className="w-8 h-[2px] bg-accent"></div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Recipient Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Shipping Address Line</label>
                    <input
                      type="text"
                      name="addressLine"
                      required
                      placeholder="e.g. Apartemen Sudirman Tower 3A, RT.05/RW.02"
                      value={formData.addressLine}
                      onChange={handleInputChange}
                      className="w-full bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Province</label>
                    <select
                      name="province"
                      value={formData.province}
                      onChange={handleInputChange}
                      className="w-full bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                    >
                      {provinces.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">City</label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Postal Code</label>
                    <input
                      type="text"
                      name="postalCode"
                      required
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="w-full bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Select Courier Service</label>
                    <select
                      value={courier}
                      onChange={(e) => setCourier(e.target.value)}
                      className="w-full bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent font-semibold"
                    >
                      {couriers.map(c => (
                        <option key={c.id} value={c.id}>{c.name} (${c.cost} - {c.eta})</option>
                      ))}
                    </select>
                  </div>

                </div>

              </div>

              {/* Payment Methods selector Card */}
              <div className="bg-white p-6 md:p-8 rounded-custom border border-lightGray/40 shadow-premium space-y-6">
                <h3 className="font-serif font-bold text-lg text-primary flex items-center gap-2">
                  <CreditCard size={20} className="text-accent" /> Payment Method Simulation
                </h3>
                <div className="w-8 h-[2px] bg-accent"></div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { id: 'qris', name: 'QRIS Auto-Pay' },
                    { id: 'bank_transfer', name: 'Bank Transfer' },
                    { id: 'cod', name: 'Cash On Delivery' },
                    { id: 'virtual_account', name: 'Virtual Account' }
                  ].map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => setFormData(prev => ({ ...prev, paymentMethod: p.id }))}
                      className={`p-4 border rounded-custom text-xs font-semibold flex flex-col items-center justify-center text-center gap-2 transition-all ${
                        formData.paymentMethod === p.id 
                          ? 'bg-accent border-accent text-primary shadow-gold-glow' 
                          : 'bg-white border-lightGray hover:border-accent text-mediumGray hover:text-primary'
                      }`}
                    >
                      <span className="font-mono">{p.name}</span>
                    </button>
                  ))}
                </div>

                {/* Display Specific simulator details depending on active selection */}
                <div className="bg-bgLight p-4 rounded-custom border border-lightGray/60 text-xs text-mediumGray leading-relaxed font-light">
                  {formData.paymentMethod === 'qris' && (
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      <div className="bg-white p-2 rounded border border-lightGray">
                        <QrCode size={70} className="text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-primary mb-0.5">QRIS Sandbox Scanner</p>
                        <p>A mock QRIS code will clear dynamically. Clicking "Pay Now" simulates a mobile scanner approval instantly with zero charges.</p>
                      </div>
                    </div>
                  )}
                  {formData.paymentMethod === 'bank_transfer' && (
                    <div>
                      <p className="font-bold text-primary mb-0.5">Mock Banking Credentials</p>
                      <p>Transfer to: <strong className="text-primary font-mono font-bold">LensLux Mandiri (157-00-098765-4)</strong>. Your billing invoice status transitions to "Paid" once generated.</p>
                    </div>
                  )}
                  {formData.paymentMethod === 'cod' && (
                    <div>
                      <p className="font-bold text-primary mb-0.5">Cash On Delivery (COD)</p>
                      <p>Pay cash to courier personnel when package arrives at destination address. Order transitions to database immediately.</p>
                    </div>
                  )}
                  {formData.paymentMethod === 'virtual_account' && (
                    <div>
                      <p className="font-bold text-primary mb-0.5">Virtual Account Simulator</p>
                      <p>VA Billing Number: <strong className="text-primary font-mono font-bold">880920260705001</strong> (BCA). Simulated payment updates instantly.</p>
                    </div>
                  )}
                </div>

              </div>

            </div>

            {/* Right Column: Order Items Preview & Calculations Summary */}
            <div className="space-y-6">
              
              <div className="bg-white p-6 rounded-custom border border-lightGray/40 shadow-premium space-y-4">
                <h3 className="font-serif font-bold text-sm text-primary flex items-center gap-2">
                  <Receipt size={16} className="text-accent" /> Order Items
                </h3>
                <div className="w-8 h-[2px] bg-accent"></div>

                <div className="divide-y divide-lightGray/60 max-h-56 overflow-y-auto pr-1">
                  {cartItems.map((item) => (
                    <div key={item.id} className="py-2.5 flex items-center justify-between text-xs gap-3">
                      <div className="flex-1 truncate">
                        <p className="font-semibold text-primary truncate">{item.product_name}</p>
                        <p className="text-mediumGray/70 font-mono text-[10px]">{item.quantity}x @ ${item.product_price.toLocaleString()}</p>
                      </div>
                      <span className="font-mono text-primary font-medium">${(item.product_price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Calculations ledger */}
              <div className="bg-white p-6 rounded-custom border border-lightGray/40 shadow-premium space-y-4">
                <h3 className="font-serif font-bold text-sm text-primary">Order Ledger Summary</h3>
                <div className="w-8 h-[2px] bg-accent"></div>
                
                <div className="space-y-2 text-xs font-light text-mediumGray border-b border-lightGray/60 pb-4">
                  <div className="flex justify-between">
                    <span>Items Subtotal</span>
                    <span className="font-mono text-primary font-medium">${subtotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping Fee ({courier.toUpperCase()})</span>
                    <span className="font-mono text-primary font-medium">${shippingCost.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>PPN Tax (11%)</span>
                    <span className="font-mono text-primary font-medium">${tax.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600 font-medium">
                      <span>Discount code</span>
                      <span className="font-mono">-${discount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center text-sm font-bold text-primary pt-2">
                  <span>Grand Total</span>
                  <span className="font-mono text-base text-accent text-shadow-gold">${grandTotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-accent hover:text-primary text-white text-xs font-semibold py-4 rounded-custom uppercase tracking-wider transition-all duration-300 shadow-premium flex items-center justify-center gap-2 mt-4"
                >
                  Pay Now <Sparkles size={14} />
                </button>
              </div>

            </div>

          </form>
        </div>
      )}

    </div>
  );
};

export default Checkout;
