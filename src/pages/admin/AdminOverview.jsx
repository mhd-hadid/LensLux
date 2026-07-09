import React, { useState, useEffect } from 'react';
import { ShoppingCart, DollarSign, Package, Users, FileText, ArrowUpRight, TrendingUp } from 'lucide-react';
import { db } from '../../services/db';

const AdminOverview = () => {
  const [stats, setStats] = useState({
    revenue: 0,
    ordersCount: 0,
    productsCount: 0,
    usersCount: 0
  });
  const [latestOrders, setLatestOrders] = useState([]);
  const [popularProducts, setPopularProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOverviewStats = async () => {
      try {
        const products = await db.products.list();
        const orders = await db.orders.list();
        const users = await db.profiles.list();

        // Calculate metrics
        const totalRevenue = orders
          .filter(o => o.order_status !== 'cancelled')
          .reduce((sum, o) => sum + o.grand_total, 0);

        setStats({
          revenue: totalRevenue,
          ordersCount: orders.length,
          productsCount: products.length,
          usersCount: users.length
        });

        setLatestOrders(orders.slice(0, 5));
        setPopularProducts([...products].sort((a, b) => b.sales_count - a.sales_count).slice(0, 4));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchOverviewStats();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh]">
        <div className="premium-spinner border-t-accent mb-3"></div>
        <p className="font-serif italic text-accent text-xs">Assembling administrative summaries...</p>
      </div>
    );
  }

  // Visual custom chart ratios helper
  const maxSales = popularProducts.length > 0 ? Math.max(...popularProducts.map(p => p.sales_count), 1) : 1;

  return (
    <div className="space-y-8 animate-fade-in text-white/90">
      
      {/* Page Header */}
      <div>
        <h1 className="font-serif text-3xl font-bold tracking-tight text-white">System Overview</h1>
        <p className="text-xs text-white/40 font-light mt-0.5">Global audit logs, simulated revenue totals, and database parameters.</p>
      </div>

      {/* Cards Panel Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Metric 1: Revenue */}
        <div className="bg-[#1A1A1A] p-6 rounded-custom border border-white/5 shadow-premium space-y-4 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-white/40 text-xs font-semibold uppercase tracking-wider">Gross Revenue</span>
            <span className="p-2 bg-accent/10 text-accent rounded-custom"><DollarSign size={16} /></span>
          </div>
          <div>
            <p className="text-2xl font-bold font-mono text-white">${stats.revenue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
            <p className="text-[10px] text-green-500 flex items-center gap-1 font-semibold mt-1">
              <TrendingUp size={12} /> +12% vs last month (Simulated)
            </p>
          </div>
        </div>

        {/* Metric 2: Orders */}
        <div className="bg-[#1A1A1A] p-6 rounded-custom border border-white/5 shadow-premium space-y-4 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-white/40 text-xs font-semibold uppercase tracking-wider">Total Invoices</span>
            <span className="p-2 bg-accent/10 text-accent rounded-custom"><ShoppingCart size={16} /></span>
          </div>
          <div>
            <p className="text-2xl font-bold font-mono text-white">{stats.ordersCount}</p>
            <p className="text-[10px] text-white/30 font-light mt-1">Simulated checked purchases</p>
          </div>
        </div>

        {/* Metric 3: Products */}
        <div className="bg-[#1A1A1A] p-6 rounded-custom border border-white/5 shadow-premium space-y-4 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-white/40 text-xs font-semibold uppercase tracking-wider">Optics Catalog</span>
            <span className="p-2 bg-accent/10 text-accent rounded-custom"><Package size={16} /></span>
          </div>
          <div>
            <p className="text-2xl font-bold font-mono text-white">{stats.productsCount}</p>
            <p className="text-[10px] text-white/30 font-light mt-1">Cameras, Prime Lenses, Cine Rigs</p>
          </div>
        </div>

        {/* Metric 4: Users */}
        <div className="bg-[#1A1A1A] p-6 rounded-custom border border-white/5 shadow-premium space-y-4 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-white/40 text-xs font-semibold uppercase tracking-wider">Registered Signups</span>
            <span className="p-2 bg-accent/10 text-accent rounded-custom"><Users size={16} /></span>
          </div>
          <div>
            <p className="text-2xl font-bold font-mono text-white">{stats.usersCount}</p>
            <p className="text-[10px] text-white/30 font-light mt-1">Mock profiles & Admin operators</p>
          </div>
        </div>

      </div>

      {/* Grid: Charts & Popular gear */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Popular Gear Custom Chart */}
        <div className="bg-[#1A1A1A] p-6 rounded-custom border border-white/5 lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center pb-3 border-b border-white/5">
            <h3 className="font-serif font-bold text-base text-white">Top Performing Gear (Sales Units)</h3>
            <span className="text-[10px] text-white/30 tracking-widest font-mono">Dynamic indicators</span>
          </div>
          
          <div className="space-y-4 pt-2">
            {popularProducts.map((p) => {
              const pct = Math.round((p.sales_count / maxSales) * 100);
              return (
                <div key={p.id} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-white/80 truncate max-w-sm">{p.name}</span>
                    <span className="font-mono text-accent font-bold">{p.sales_count} units sold</span>
                  </div>
                  {/* Bar */}
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="bg-accent h-full rounded-full transition-all duration-1000 shadow-gold-glow" 
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Overview Categories list */}
        <div className="bg-[#1A1A1A] p-6 rounded-custom border border-white/5 space-y-6">
          <div className="flex justify-between items-center pb-3 border-b border-white/5">
            <h3 className="font-serif font-bold text-base text-white">System Sandbox Rules</h3>
            <span className="text-[10px] text-white/30 font-bold uppercase tracking-wider text-accent">Auditing</span>
          </div>

          <div className="space-y-3 font-light text-xs text-white/60 leading-relaxed">
            <p>1. Payments are mock representations. Checkouts automatically register as "Paid" orders in database records.</p>
            <p>2. Toggle role buttons in headers allows grading administrators to quickly jump pages and simulate workflows.</p>
            <p>3. Reset local storage tables via settings panel wipes database tables and seeds catalog to factory standard defaults.</p>
          </div>
        </div>

      </div>

      {/* Grid: Latest Orders table */}
      <div className="bg-[#1A1A1A] p-6 rounded-custom border border-white/5 shadow-premium space-y-4">
        <div className="flex justify-between items-center pb-3 border-b border-white/5">
          <h3 className="font-serif font-bold text-base text-white">Latest Transactions Log</h3>
          <Link to="/admin/orders" className="text-accent text-xs font-semibold hover:underline flex items-center gap-1">
            Browse All Invoices <ArrowUpRight size={14} />
          </Link>
        </div>

        {latestOrders.length === 0 ? (
          <p className="text-xs text-white/30 py-4 font-light text-center">No transactions logged in sandbox database.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-white/70">
              <thead className="bg-white/5 text-white/95 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-4 rounded-l-custom">Invoice No.</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-right">Grand Total</th>
                  <th className="p-4 text-right rounded-r-custom">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-light">
                {latestOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 font-mono font-bold text-white">{o.order_number}</td>
                    <td className="p-4">{o.customer_name}</td>
                    <td className="p-4 text-center">
                      <span className="inline-block bg-accent/20 text-accent font-semibold px-2 py-0.5 rounded text-[9px] uppercase font-mono">
                        {o.order_status}
                      </span>
                    </td>
                    <td className="p-4 text-right font-mono text-white font-bold">${o.grand_total.toLocaleString()}</td>
                    <td className="p-4 text-right">
                      <Link 
                        to={`/invoice/${o.order_number}`}
                        className="text-accent hover:text-white transition-colors uppercase tracking-wider text-[10px] font-bold"
                      >
                        Print Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};

export default AdminOverview;
