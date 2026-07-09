import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Printer, CheckCircle, ArrowLeft, Clipboard, Copy } from 'lucide-react';
import { db } from '../../services/db';

const Invoice = () => {
  const { orderNumber } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        const data = await db.orders.get(orderNumber);
        if (!data) {
          navigate('/');
          return;
        }
        setOrder(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchOrderDetails();
  }, [orderNumber, navigate]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] bg-bgLight">
        <div className="premium-spinner mb-4"></div>
        <p className="font-serif italic text-accent font-medium text-sm">Drafting invoice receipt...</p>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const handleCopyTransaction = () => {
    navigator.clipboard.writeText(order.transaction_id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-bgLight py-12 print:bg-white print:py-0">
      
      <div className="container mx-auto px-4 md:px-6 max-w-3xl space-y-8">
        
        {/* Printable Control Actions */}
        <div className="flex justify-between items-center print:hidden">
          <Link to="/" className="text-xs font-semibold text-mediumGray hover:text-primary transition-colors flex items-center gap-1.5 uppercase tracking-wider">
            <ArrowLeft size={14} /> Back to Store
          </Link>
          <div className="flex gap-3">
            <Link to="/dashboard" className="text-xs font-semibold border border-lightGray bg-white text-primary hover:border-primary transition-colors px-4 py-2 rounded-custom uppercase tracking-wider">
              Dashboard Orders
            </Link>
            <button 
              onClick={handlePrint}
              className="text-xs font-semibold bg-primary hover:bg-accent hover:text-primary text-white transition-all px-4 py-2 rounded-custom uppercase tracking-wider flex items-center gap-1.5 shadow-premium"
            >
              <Printer size={14} /> Print Invoice
            </button>
          </div>
        </div>

        {/* Invoice Main Ticket Box */}
        <div className="bg-white rounded-custom border border-lightGray/40 shadow-premium p-6 md:p-10 space-y-8 print:border-0 print:shadow-none print:p-0">
          
          {/* Confirmed Success Header */}
          <div className="text-center space-y-3 pb-6 border-b border-lightGray/60 print:hidden">
            <CheckCircle className="text-green-500 mx-auto" size={44} />
            <h2 className="font-serif text-2xl font-bold text-primary">Simulated Invoice Paid!</h2>
            <p className="text-xs text-mediumGray font-light">Thank you for your purchase. Transaction logged inside sandbox database tables.</p>
          </div>

          {/* Boutique Brand & Invoice Details */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div>
              <h1 className="font-serif text-3xl font-bold tracking-widest text-primary">LENS<span className="text-accent">LUX</span></h1>
              <p className="text-[10px] text-mediumGray uppercase tracking-widest font-light mt-0.5">Premium Camera & Optics Store</p>
            </div>
            
            <div className="space-y-1 text-right sm:text-right font-light text-xs text-mediumGray">
              <p className="font-bold text-primary font-mono text-sm uppercase">Invoice: {order.order_number}</p>
              <p className="font-mono">Date: {new Date(order.created_at).toLocaleDateString()}</p>
              <p className="font-mono">Payment: {order.payment_method.toUpperCase()}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-6 border-y border-lightGray/60 text-xs">
            
            {/* Customer Details */}
            <div className="space-y-2">
              <h4 className="font-bold uppercase tracking-widest text-accent text-[10px]">Recipient Billing Details</h4>
              <ul className="space-y-1 text-mediumGray font-light">
                <li className="font-semibold text-primary">{order.customer_name}</li>
                <li>Phone: {order.phone}</li>
                <li className="leading-relaxed">{order.shipping_address}</li>
              </ul>
            </div>

            {/* Courier and transaction metadata */}
            <div className="space-y-2 sm:text-right">
              <h4 className="font-bold uppercase tracking-widest text-accent text-[10px] sm:text-right">Receipt Tracking Metadata</h4>
              <ul className="space-y-1 text-mediumGray font-light">
                <li>Courier: <span className="font-bold text-primary uppercase font-mono">{order.shipping_details?.courier}</span></li>
                <li>Billing status: <span className="inline-block bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded text-[10px] uppercase">{order.payment_status}</span></li>
                <li className="flex items-center justify-end gap-1.5 pt-1">
                  <span className="font-mono text-[10px] truncate max-w-[150px]">TX: {order.transaction_id}</span>
                  <button onClick={handleCopyTransaction} className="text-mediumGray hover:text-accent print:hidden" title="Copy transaction ID">
                    {copied ? <CheckCircle size={12} className="text-green-500" /> : <Copy size={12} />}
                  </button>
                </li>
              </ul>
            </div>

          </div>

          {/* Items grid table */}
          <div className="space-y-4">
            <h4 className="font-bold uppercase tracking-widest text-accent text-[10px]">Purchase Order Details</h4>
            
            <div className="border border-lightGray/60 rounded-custom overflow-hidden shadow-premium">
              <table className="w-full text-xs text-left">
                <thead className="bg-bgLight text-primary uppercase tracking-wider font-semibold text-[10px]">
                  <tr>
                    <th className="p-4">Item Name</th>
                    <th className="p-4 text-center">Qty</th>
                    <th className="p-4 text-right">Price</th>
                    <th className="p-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-lightGray/60 font-light text-mediumGray">
                  {order.items?.map((item, idx) => (
                    <tr key={idx}>
                      <td className="p-4 font-semibold text-primary">{item.product_name}</td>
                      <td className="p-4 text-center font-mono">{item.quantity}</td>
                      <td className="p-4 text-right font-mono">${item.product_price.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                      <td className="p-4 text-right font-mono text-primary font-semibold">${item.total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pricing Ledger summary card */}
          <div className="flex justify-end pt-4">
            <div className="w-full sm:w-64 space-y-2.5 text-xs text-mediumGray font-light">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono text-primary">${order.subtotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping cost</span>
                <span className="font-mono text-primary">${order.shipping_cost.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
              </div>
              <div className="flex justify-between">
                <span>PPN Tax (11%)</span>
                <span className="font-mono text-primary">${order.tax.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-green-600 font-medium">
                  <span>Discount discount</span>
                  <span className="font-mono">-${order.discount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                </div>
              )}
              <div className="flex justify-between items-center text-sm font-bold text-primary pt-3 border-t border-lightGray/60">
                <span>Grand Total</span>
                <span className="font-mono text-base text-accent">${order.grand_total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Invoice;
