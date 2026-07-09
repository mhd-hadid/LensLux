import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { User, ShoppingBag, Heart, Settings, Plus, Trash2, MapPin, Printer } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { db } from '../../services/db';

const UserDashboard = () => {
  const { profile, updateProfile } = useAuth();
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  // Tab navigation states
  const [activeTab, setActiveTab] = useState('profile'); // profile, orders, wishlist, settings

  // Database lists
  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // Edit profiles states
  const [fullName, setFullName] = useState(profile?.full_name || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [avatarUrl, setAvatarUrl] = useState(profile?.avatar_url || '');

  // Address add form states
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressForm, setAddressForm] = useState({
    recipient_name: '',
    phone: '',
    address_line: '',
    province: 'DKI Jakarta',
    city: '',
    postal_code: '',
    is_default: true
  });

  useEffect(() => {
    // Determine active tab from URL path
    const path = location.pathname.split('/').pop();
    if (['orders', 'wishlist', 'settings'].includes(path)) {
      setActiveTab(path);
    } else {
      setActiveTab('profile');
    }
  }, [location]);

  const loadUserData = async () => {
    if (!profile) return;
    setOrdersLoading(true);
    try {
      const orderList = await db.orders.listByUser(profile.id);
      setOrders(orderList);

      const addressList = await db.addresses.listByUser(profile.id);
      setAddresses(addressList);
    } catch (e) {
      console.error(e);
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    loadUserData();
  }, [profile]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    const res = await updateProfile({
      full_name: fullName,
      phone: phone,
      avatar_url: avatarUrl
    });
    if (res.success) {
      alert("Profile updated successfully!");
    } else {
      alert(`Update failed: ${res.error}`);
    }
  };

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    try {
      await db.addresses.save(profile.id, addressForm);
      setShowAddressForm(false);
      setAddressForm({
        recipient_name: '',
        phone: '',
        address_line: '',
        province: 'DKI Jakarta',
        city: '',
        postal_code: '',
        is_default: true
      });
      loadUserData();
      alert("Address saved successfully!");
    } catch (e) {
      alert("Failed to save address.");
    }
  };

  const handleDeleteAddress = async (id) => {
    if (confirm("Are you sure you want to delete this address?")) {
      await db.addresses.delete(id);
      loadUserData();
    }
  };

  const menuItems = [
    { id: 'profile', name: 'Profile Summary', icon: User, path: '/dashboard' },
    { id: 'orders', name: 'Simulated Orders', icon: ShoppingBag, path: '/dashboard/orders' },
    { id: 'wishlist', name: 'My Wishlist', icon: Heart, path: '/dashboard/wishlist' },
    { id: 'settings', name: 'Preferences Settings', icon: Settings, path: '/dashboard/settings' },
  ];

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 space-y-8">
      
      <div className="border-b border-lightGray pb-4">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-primary">Member Center</h1>
        <p className="text-xs text-mediumGray font-light">Monitor simulated orders, bookmark wishlist cameras, and tweak preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-custom border border-lightGray/40 shadow-premium p-6 text-center space-y-3">
            <img 
              src={profile?.avatar_url || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop"} 
              alt="avatar" 
              className="w-20 h-20 rounded-full object-cover border border-accent/40 mx-auto"
            />
            <div>
              <h3 className="font-serif text-base font-bold text-primary">{profile?.full_name || 'Member Guest'}</h3>
              <p className="text-[10px] text-accent uppercase tracking-widest font-semibold mt-0.5">{profile?.role} account</p>
            </div>
          </div>

          <nav className="bg-white rounded-custom border border-lightGray/40 shadow-premium p-3 space-y-1">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              const Icon = item.icon;
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-custom text-xs font-semibold uppercase tracking-wider transition-colors ${
                    isActive 
                      ? 'bg-accent text-primary' 
                      : 'text-mediumGray hover:text-primary hover:bg-bgLight'
                  }`}
                >
                  <Icon size={16} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Dynamic Panels */}
        <div className="lg:col-span-3">
          
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="space-y-8">
              
              {/* Profile Details Edit */}
              <div className="bg-white p-6 md:p-8 rounded-custom border border-lightGray/40 shadow-premium space-y-6">
                <h3 className="font-serif font-bold text-lg text-primary">Personal Details</h3>
                <div className="w-8 h-[2px] bg-accent"></div>

                <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-xl">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Full Name</label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                      />
                    </div>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Profile Photo URL</label>
                      <input
                        type="url"
                        value={avatarUrl}
                        onChange={(e) => setAvatarUrl(e.target.value)}
                        className="w-full bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent font-mono"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="bg-primary hover:bg-accent hover:text-primary text-white text-xs font-semibold px-6 py-2.5 rounded-custom uppercase tracking-wider transition-colors shadow-premium"
                  >
                    Save Alterations
                  </button>
                </form>
              </div>

              {/* Address book summary list */}
              <div className="bg-white p-6 md:p-8 rounded-custom border border-lightGray/40 shadow-premium space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif font-bold text-lg text-primary">Shipping Address Book</h3>
                  <button 
                    onClick={() => setShowAddressForm(!showAddressForm)}
                    className="text-xs font-bold text-accent hover:underline flex items-center gap-1 uppercase tracking-wider"
                  >
                    <Plus size={14} /> Add Address
                  </button>
                </div>
                <div className="w-8 h-[2px] bg-accent"></div>

                {showAddressForm && (
                  <form onSubmit={handleSaveAddress} className="bg-bgLight p-6 rounded-custom border border-lightGray/60 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Recipient Name</label>
                      <input
                        type="text"
                        required
                        value={addressForm.recipient_name}
                        onChange={(e) => setAddressForm({...addressForm, recipient_name: e.target.value})}
                        className="w-full bg-white border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={addressForm.phone}
                        onChange={(e) => setAddressForm({...addressForm, phone: e.target.value})}
                        className="w-full bg-white border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Address Line</label>
                      <input
                        type="text"
                        required
                        value={addressForm.address_line}
                        onChange={(e) => setAddressForm({...addressForm, address_line: e.target.value})}
                        className="w-full bg-white border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Province</label>
                      <input
                        type="text"
                        required
                        value={addressForm.province}
                        onChange={(e) => setAddressForm({...addressForm, province: e.target.value})}
                        className="w-full bg-white border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">City</label>
                      <input
                        type="text"
                        required
                        value={addressForm.city}
                        onChange={(e) => setAddressForm({...addressForm, city: e.target.value})}
                        className="w-full bg-white border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Postal Code</label>
                      <input
                        type="text"
                        required
                        value={addressForm.postal_code}
                        onChange={(e) => setAddressForm({...addressForm, postal_code: e.target.value})}
                        className="w-full bg-white border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                      />
                    </div>
                    
                    <div className="sm:col-span-2 flex justify-end gap-3 pt-2">
                      <button 
                        type="button" 
                        onClick={() => setShowAddressForm(false)}
                        className="text-xs font-semibold px-4 py-2 border rounded hover:bg-white text-mediumGray transition-colors"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit" 
                        className="text-xs font-semibold px-6 py-2.5 bg-primary text-white hover:bg-accent hover:text-primary transition-all rounded"
                      >
                        Save Address
                      </button>
                    </div>
                  </form>
                )}

                {addresses.length === 0 ? (
                  <p className="text-xs text-mediumGray font-light">No saved shipping addresses detected. Fill forms during checkout or click add address above.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {addresses.map((a) => (
                      <div key={a.id} className="border border-lightGray/60 p-4 rounded-custom space-y-3 relative group shadow-premium bg-bgLight/20">
                        <button 
                          onClick={() => handleDeleteAddress(a.id)}
                          className="absolute top-4 right-4 text-mediumGray hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 size={14} />
                        </button>
                        <div className="flex items-start gap-2">
                          <MapPin size={16} className="text-accent mt-0.5" />
                          <div className="text-xs leading-relaxed text-mediumGray font-light">
                            <p className="font-bold text-primary">{a.recipient_name} ({a.phone})</p>
                            <p>{a.address_line}</p>
                            <p>{a.city}, {a.province}, {a.postal_code}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div className="bg-white p-6 md:p-8 rounded-custom border border-lightGray/40 shadow-premium space-y-6">
              <h3 className="font-serif font-bold text-lg text-primary">Simulation Orders Database</h3>
              <div className="w-8 h-[2px] bg-accent"></div>

              {ordersLoading ? (
                <div className="py-10 text-center font-light text-xs text-mediumGray">
                  <div className="premium-spinner mx-auto mb-3"></div>
                  <p>Loading invoice records...</p>
                </div>
              ) : orders.length === 0 ? (
                <p className="text-xs text-mediumGray font-light py-4 text-center">You have not completed any transaction simulations yet.</p>
              ) : (
                <div className="space-y-6">
                  {orders.map((ord) => (
                    <div key={ord.id} className="border border-lightGray/60 rounded-custom p-5 space-y-4 bg-bgLight/20 shadow-premium">
                      
                      {/* Order main meta */}
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs">
                        <div>
                          <p className="font-bold text-primary font-mono">Invoice Number: {ord.order_number}</p>
                          <p className="text-mediumGray/70 font-light font-mono mt-0.5">Created: {new Date(ord.created_at).toLocaleDateString()}</p>
                        </div>
                        <div className="flex gap-2">
                          <Link 
                            to={`/invoice/${ord.order_number}`}
                            className="bg-white border hover:border-accent font-semibold px-3 py-1.5 rounded text-[10px] uppercase tracking-wider flex items-center gap-1 text-primary hover:text-accent"
                          >
                            <Printer size={12} /> View Invoice
                          </Link>
                          <span className="inline-block bg-accent/20 text-accent font-bold px-3 py-1 rounded text-[10px] uppercase font-mono">
                            {ord.order_status}
                          </span>
                        </div>
                      </div>

                      {/* Progress Stepper indicator */}
                      <div className="grid grid-cols-4 gap-2 pt-2 text-center text-[9px] uppercase tracking-wider font-semibold border-t border-lightGray/60">
                        {[
                          { status: 'paid', label: 'Paid' },
                          { status: 'processing', label: 'Processing' },
                          { status: 'shipped', label: 'Shipped' },
                          { status: 'completed', label: 'Delivered' }
                        ].map((step, idx) => {
                          const steps = ['paid', 'processing', 'shipped', 'completed'];
                          const currentIdx = steps.indexOf(ord.order_status);
                          const stepIdx = steps.indexOf(step.status);
                          const isActive = stepIdx <= currentIdx;
                          return (
                            <div key={idx} className="space-y-1">
                              <div className={`h-1.5 rounded-full ${isActive ? 'bg-accent shadow-premium' : 'bg-lightGray'}`}></div>
                              <span className={isActive ? 'text-primary font-bold' : 'text-mediumGray/60'}>{step.label}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Items previews details */}
                      <div className="text-xs text-mediumGray font-light border-t border-lightGray/60 pt-3">
                        <span className="font-semibold text-primary">Summary details:</span>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 font-mono text-[11px]">
                          <span>Courier: {ord.shipping_details?.courier?.toUpperCase()}</span>
                          <span>Method: {ord.payment_method?.toUpperCase()}</span>
                          <span>Grand Total: ${ord.grand_total?.toLocaleString()}</span>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* WISHLIST TAB */}
          {activeTab === 'wishlist' && (
            <div className="bg-white p-6 md:p-8 rounded-custom border border-lightGray/40 shadow-premium space-y-6">
              <h3 className="font-serif font-bold text-lg text-primary">My Wishlist Bookmarks</h3>
              <div className="w-8 h-[2px] bg-accent"></div>

              {wishlist.length === 0 ? (
                <div className="text-center py-10 text-mediumGray font-light text-xs">
                  <Heart size={32} className="mx-auto text-lightGray mb-3" />
                  <p>No gear items bookmarked. Browse our cameras catalog to bookmark products.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {wishlist.map((item) => {
                    const p = item.product;
                    if (!p) return null;
                    return (
                      <div key={item.id} className="border border-lightGray/60 rounded-custom overflow-hidden shadow-premium group flex flex-col justify-between hover:shadow-premium-hover transition-all bg-white relative">
                        
                        <div className="h-44 bg-bgLight overflow-hidden relative">
                          <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                          <button
                            onClick={() => toggleWishlist(p.id)}
                            className="absolute top-3 right-3 p-2 bg-red-50 text-red-500 rounded-full hover:bg-red-100 transition-colors"
                            title="Remove bookmark"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>

                        <div className="p-4 space-y-3">
                          <div className="space-y-0.5">
                            <h4 className="font-serif font-bold text-xs text-primary line-clamp-1">{p.name}</h4>
                            <p className="font-mono text-xs font-semibold text-accent">${(p.discount_price || p.price).toLocaleString()}</p>
                          </div>

                          <div className="pt-2 border-t border-lightGray/40 flex gap-2">
                            <button
                              onClick={() => { addToCart(p, 1); alert(`${p.name} added to cart!`); }}
                              className="w-full bg-primary hover:bg-accent hover:text-primary text-white text-[10px] py-2 rounded-custom uppercase tracking-wider font-semibold transition-all"
                            >
                              Add Cart
                            </button>
                            <Link
                              to={`/product/${p.slug}`}
                              className="text-[10px] border border-lightGray text-center w-full py-2 rounded hover:bg-bgLight font-semibold text-primary uppercase"
                            >
                              Detail
                            </Link>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <div className="bg-white p-6 md:p-8 rounded-custom border border-lightGray/40 shadow-premium space-y-6">
              <h3 className="font-serif font-bold text-lg text-primary">Member Security Preferences</h3>
              <div className="w-8 h-[2px] bg-accent"></div>

              <div className="max-w-md space-y-4 text-xs font-light text-mediumGray">
                <div className="p-4 bg-bgLight rounded-custom border border-lightGray/60 space-y-2">
                  <p className="font-bold text-primary">Account Details Audit</p>
                  <p>Email Registered: <code className="font-mono text-primary font-bold">{profile?.email || 'N/A'}</code></p>
                  <p>Profile ID Code: <code className="font-mono text-primary">{profile?.id || 'N/A'}</code></p>
                </div>
                
                <div className="p-4 bg-accent/5 rounded-custom border border-accent/20 space-y-2">
                  <p className="font-bold text-accent">Simulation Security Sandbox Rules</p>
                  <p>All database tables reside locally inside the browser localStorage cache (or Supabase dynamic connectors). Account deletion will wipe simulated address books and orders instantly.</p>
                  <button 
                    onClick={() => {
                      if (confirm("Reset local cache tables? This deletes all mock orders, addresses, and wishlist logs.")) {
                        localStorage.clear();
                        alert("Cache tables cleared. Reloading page...");
                        window.location.href = "/";
                      }
                    }}
                    className="bg-red-600 text-white font-semibold px-4 py-2 rounded uppercase tracking-wider text-[10px]"
                  >
                    Reset Sandboxes Cache
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default UserDashboard;
