import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, FolderKanban, Award, Users, FileText, LogOut, ArrowLeft, Menu, X, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminLayout = () => {
  const { profile, logout, toggleRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { name: 'Overview', path: '/admin', icon: LayoutDashboard },
    { name: 'Products', path: '/admin/products', icon: ShoppingCart },
    { name: 'Categories', path: '/admin/categories', icon: FolderKanban },
    { name: 'Brands', path: '/admin/brands', icon: Award },
    { name: 'Users', path: '/admin/users', icon: Users },
    { name: 'Orders', path: '/admin/orders', icon: FileText },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-[#0E0E0E] text-white overflow-hidden font-sans">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-primary border-r border-white/5 flex-shrink-0">
        {/* Brand */}
        <div className="flex items-center gap-2 px-6 py-6 border-b border-white/5">
          <ShieldCheck className="text-accent" size={24} />
          <span className="font-serif text-lg font-bold tracking-widest text-white">
            LENS<span className="text-accent">LUX</span> <span className="text-[10px] font-sans px-1.5 py-0.5 bg-accent/20 text-accent rounded uppercase">Admin</span>
          </span>
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-custom text-sm font-medium tracking-wide transition-all duration-200 ${
                  isActive 
                    ? 'bg-accent text-primary font-semibold' 
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* User Footer */}
        <div className="p-4 border-t border-white/5 space-y-3">
          <div className="flex items-center gap-3">
            <img 
              src={profile?.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"} 
              alt="avatar" 
              className="w-9 h-9 rounded-full object-cover border border-accent/40"
            />
            <div className="truncate flex-1">
              <p className="text-sm font-semibold truncate text-white">{profile?.full_name || 'Admin User'}</p>
              <p className="text-xs text-white/40 truncate">System Operator</p>
            </div>
          </div>
          
          <button 
            onClick={toggleRole}
            className="w-full text-center bg-white/5 hover:bg-white/10 text-white/80 hover:text-white text-xs py-2 rounded-custom transition-all"
          >
            Leave Admin Workspace
          </button>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-red-950/20 hover:bg-red-900/40 text-red-400 hover:text-red-300 text-xs py-2 rounded-custom transition-all border border-red-900/30"
          >
            <LogOut size={14} /> Log Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 w-full overflow-hidden">
        
        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-4 sm:px-6 bg-primary/40 border-b border-white/5">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1 text-white hover:text-accent"
            >
              <Menu size={24} />
            </button>
            <Link to="/" className="flex items-center gap-1.5 text-xs text-white/60 hover:text-accent font-medium uppercase tracking-wider transition-colors">
              <ArrowLeft size={14} /> Back to Store
            </Link>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs text-white/40 font-mono">Server Status: online</span>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden bg-black/60 backdrop-blur-sm">
            <div className="relative w-64 max-w-xs flex flex-col bg-primary h-full border-r border-white/10 p-5 animate-fade-in">
              <button 
                onClick={() => setSidebarOpen(false)}
                className="absolute top-4 right-4 text-white hover:text-accent"
              >
                <X size={24} />
              </button>
              
              <div className="flex items-center gap-2 py-4 mb-6 border-b border-white/5">
                <ShieldCheck className="text-accent" size={24} />
                <span className="font-serif text-lg font-bold tracking-widest text-white">LENS<span className="text-accent">LUX</span></span>
              </div>
              
              <nav className="flex-1 space-y-1">
                {menuItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-custom text-sm font-medium transition-all ${
                        isActive 
                          ? 'bg-accent text-primary font-semibold' 
                          : 'text-white/70 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Icon size={18} />
                      {item.name}
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-4 border-t border-white/5 space-y-2">
                <button 
                  onClick={() => { toggleRole(); setSidebarOpen(false); navigate('/'); }}
                  className="w-full text-center bg-white/5 py-2 rounded-custom text-xs"
                >
                  Leave Admin View
                </button>
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 bg-red-950/20 text-red-400 py-2 rounded-custom text-xs"
                >
                  <LogOut size={14} /> Log Out
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Viewport content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 bg-[#121212]">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
