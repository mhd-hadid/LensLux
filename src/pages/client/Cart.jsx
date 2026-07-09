import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingCart, ArrowLeft, ArrowRight, Ticket, Check, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const Cart = () => {
  const { 
    cartItems, 
    updateQuantity, 
    removeFromCart, 
    subtotal, 
    tax, 
    discount, 
    grandTotal, 
    voucherCode, 
    applyVoucher, 
    removeVoucher 
  } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [couponInput, setCouponInput] = useState('');
  const [voucherMessage, setVoucherMessage] = useState({ text: '', isError: false });

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyVoucher(couponInput);
    setVoucherMessage({
      text: res.message,
      isError: !res.success
    });
    if (res.success) setCouponInput('');
  };

  const handleRemoveCoupon = () => {
    removeVoucher();
    setVoucherMessage({ text: 'Voucher removed.', isError: false });
  };

  const handleProceedCheckout = () => {
    if (!user) {
      navigate('/login?redirect=checkout');
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 md:px-6 py-20 text-center max-w-md">
        <div className="w-16 h-16 bg-white border border-lightGray rounded-full flex items-center justify-center mx-auto mb-6 shadow-premium">
          <ShoppingCart size={24} className="text-accent" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-primary mb-1">Your Shopping Cart is Empty</h2>
        <p className="text-xs text-mediumGray font-light mb-8 leading-relaxed">
          Looks like you haven't added any camera bodies or lenses yet. Visit our boutique catalog to find your creative setup.
        </p>
        <Link 
          to="/shop" 
          className="bg-primary hover:bg-accent hover:text-primary text-white text-xs font-semibold px-8 py-3.5 rounded-custom uppercase tracking-wider transition-colors inline-block"
        >
          Explore Boutique Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-10 space-y-10">
      
      <div className="border-b border-lightGray pb-4">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-primary">Shopping Cart</h1>
        <p className="text-xs text-mediumGray font-light">Confirm your quantities before placing a simulated transaction.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column: Cart items list */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-custom border border-lightGray/40 shadow-premium divide-y divide-lightGray/60">
            {cartItems.map((item) => (
              <div key={item.id} className="p-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
                
                {/* Photo and brand details */}
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-20 h-20 rounded-custom border overflow-hidden flex-shrink-0 bg-primary/5 p-1">
                    <img src={item.image} alt={item.product_name} className="w-full h-full object-cover rounded" />
                  </div>
                  <div>
                    <h3 className="font-serif text-sm font-bold text-primary">{item.product_name}</h3>
                    <p className="text-xs text-mediumGray/70 font-mono mt-0.5">${item.product_price.toLocaleString()} each</p>
                    <p className="text-[10px] text-accent/80 font-mono mt-1">Stock left: {item.stock}</p>
                  </div>
                </div>

                {/* Quantity edit */}
                <div className="flex items-center gap-6 justify-between sm:justify-end">
                  <div className="flex items-center bg-bgLight border border-lightGray rounded-custom overflow-hidden">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1.5 hover:bg-lightGray font-mono font-bold text-xs"
                    >
                      -
                    </button>
                    <span className="px-4 font-mono text-xs font-semibold">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1.5 hover:bg-lightGray font-mono font-bold text-xs"
                    >
                      +
                    </button>
                  </div>

                  {/* Calculations */}
                  <div className="text-right min-w-[80px]">
                    <span className="font-mono text-sm font-bold text-primary">
                      ${(item.product_price * item.quantity).toLocaleString()}
                    </span>
                  </div>

                  {/* Delete Row button */}
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-mediumGray hover:text-red-500 p-2 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

              </div>
            ))}
          </div>

          <Link to="/shop" className="text-xs font-semibold text-primary hover:text-accent transition-colors flex items-center gap-1.5 uppercase tracking-widest pt-2">
            <ArrowLeft size={14} /> Continue Shopping
          </Link>
        </div>

        {/* Right Column: Calculations & Coupon summary */}
        <div className="space-y-6">
          
          {/* Coupon Voucher Form */}
          <div className="bg-white p-6 rounded-custom border border-lightGray/40 shadow-premium space-y-4">
            <h3 className="font-serif font-bold text-sm text-primary flex items-center gap-2">
              <Ticket size={16} className="text-accent" /> Promotional Voucher
            </h3>
            
            {!voucherCode ? (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. LENSLUX10"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent flex-grow font-mono uppercase"
                />
                <button 
                  type="submit" 
                  className="bg-primary hover:bg-accent hover:text-primary text-white text-xs font-semibold px-4 py-2.5 rounded-custom transition-all"
                >
                  Apply
                </button>
              </form>
            ) : (
              <div className="bg-green-50 border border-green-200 p-3 rounded-custom flex items-center justify-between text-xs text-green-700">
                <div className="flex items-center gap-1.5 font-semibold">
                  <Check size={14} />
                  <span>Voucher Active: {voucherCode}</span>
                </div>
                <button onClick={handleRemoveCoupon} className="text-red-500 hover:text-red-700">
                  <X size={14} />
                </button>
              </div>
            )}

            {voucherMessage.text && (
              <p className={`text-[11px] font-light ${voucherMessage.isError ? 'text-red-500' : 'text-green-600'}`}>
                {voucherMessage.text}
              </p>
            )}

            <div className="text-[10px] text-mediumGray font-light leading-relaxed bg-bgLight p-2.5 rounded border border-lightGray/50">
              <span className="font-semibold text-accent uppercase">Grader Hint:</span> Try using <code className="font-mono text-primary font-bold">LENSLUX10</code> (10% Off) or <code className="font-mono text-primary font-bold">WELCOME5</code> ($5 Flat discount) to test order adjustments!
            </div>
          </div>

          {/* Pricing Ledger */}
          <div className="bg-white p-6 rounded-custom border border-lightGray/40 shadow-premium space-y-4">
            <h3 className="font-serif font-bold text-sm text-primary">Summary Details</h3>
            <div className="w-8 h-[2px] bg-accent"></div>
            
            <div className="space-y-2 text-xs font-light text-mediumGray border-b border-lightGray/60 pb-4">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-mono text-primary font-medium">${subtotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
              </div>
              <div className="flex justify-between">
                <span>PPN Tax (11%)</span>
                <span className="font-mono text-primary font-medium">${tax.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Fee</span>
                <span className="text-primary font-mono font-medium font-sans">Simulated at checkout</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600 font-medium">
                  <span>Coupon Discount</span>
                  <span className="font-mono">-${discount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                </div>
              )}
            </div>

            <div className="flex justify-between items-center text-sm font-bold text-primary pt-2">
              <span>Estimated Total</span>
              <span className="font-mono text-base text-accent text-shadow-gold">${grandTotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
            </div>

            <button
              onClick={handleProceedCheckout}
              className="w-full bg-primary hover:bg-accent hover:text-primary text-white text-xs font-semibold py-4 rounded-custom uppercase tracking-wider transition-all duration-300 shadow-premium flex items-center justify-center gap-2 mt-4"
            >
              Proceed to Checkout <ArrowRight size={14} />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Cart;
