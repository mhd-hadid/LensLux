import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Edit3, Printer, Truck, CheckCircle, AlertCircle, FileSpreadsheet } from 'lucide-react';
import { db } from '../../services/db';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const data = await db.orders.list();
      setOrders(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (id, status) => {
    setUpdatingId(id);
    try {
      await db.orders.updateStatus(id, status);
      await loadOrders();
      alert(`Order status updated to: ${status}`);
    } catch (e) {
      alert("Failed to update order status.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-white/90">
      
      {/* Header */}
      <div>
        <h1 className="font-serif text-3xl font-bold tracking-tight text-white">Invoices & Shipments</h1>
        <p className="text-xs text-white/40 font-light mt-0.5 font-sans">Manage transaction fulfillment pipelines, print official invoices, or dispatch courier statuses.</p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-xs font-light text-white/40">
          <div className="premium-spinner border-t-accent mx-auto mb-3"></div>
          <p>Assembling shipment pipelines...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-[#1A1A1A] p-8 text-center rounded border border-white/5 font-light text-white/40 text-xs">
          <AlertCircle size={28} className="mx-auto text-accent mb-2" />
          <p>No orders logged in sandbox database.</p>
        </div>
      ) : (
        <div className="bg-[#1A1A1A] rounded-custom border border-white/5 overflow-hidden shadow-premium">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-white/70">
              <thead className="bg-white/5 text-white/95 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-4">Invoice details</th>
                  <th className="p-4">Customer Name</th>
                  <th className="p-4 text-center">Fulfillment Status</th>
                  <th className="p-4 text-right">Grand Total</th>
                  <th className="p-4 text-right">Fulfillment Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-light">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-white/5 transition-colors">
                    
                    {/* Invoice Meta */}
                    <td className="p-4">
                      <p className="font-semibold text-white font-mono">{o.order_number}</p>
                      <p className="text-[10px] text-white/30 font-mono mt-0.5">{new Date(o.created_at).toLocaleDateString()}</p>
                      <p className="text-[9px] text-accent/80 font-mono mt-0.5">Payment: {o.payment_method?.toUpperCase()}</p>
                    </td>

                    {/* Customer Info */}
                    <td className="p-4">
                      <p className="font-semibold text-white">{o.customer_name}</p>
                      <p className="text-[10px] text-white/40 font-mono mt-0.5">Phone: {o.phone}</p>
                    </td>

                    {/* Status badge */}
                    <td className="p-4 text-center">
                      <span className={`inline-block font-mono font-bold px-2.5 py-0.5 rounded text-[10px] uppercase border ${
                        o.order_status === 'paid' ? 'bg-green-950/20 text-green-400 border-green-900/30' :
                        o.order_status === 'processing' ? 'bg-blue-950/20 text-blue-400 border-blue-900/30' :
                        o.order_status === 'shipped' ? 'bg-purple-950/20 text-purple-400 border-purple-900/30' :
                        o.order_status === 'completed' ? 'bg-accent/10 text-accent border-accent/20' :
                        'bg-red-950/20 text-red-400 border-red-900/30'
                      }`}>
                        {o.order_status}
                      </span>
                    </td>

                    {/* Grand Total */}
                    <td className="p-4 text-right font-mono text-white font-bold text-sm">
                      ${o.grand_total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </td>

                    {/* Status modifier buttons */}
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-3">
                        
                        {/* Printable invoice details link */}
                        <Link
                          to={`/invoice/${o.order_number}`}
                          className="bg-white/5 border border-white/10 hover:border-accent text-white hover:text-accent p-1.5 rounded transition-colors"
                          title="Print official invoice"
                        >
                          <Printer size={12} />
                        </Link>

                        {/* Status Select dropdown */}
                        <select
                          disabled={updatingId === o.id}
                          value={o.order_status}
                          onChange={(e) => handleStatusChange(o.id, e.target.value)}
                          className="bg-[#2A2A2A] border border-white/10 rounded px-2.5 py-1 text-[11px] font-semibold text-white focus:outline-none focus:border-accent"
                        >
                          <option value="paid">Paid</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminOrders;
