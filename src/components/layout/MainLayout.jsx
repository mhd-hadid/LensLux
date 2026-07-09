import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, User, Search, Menu, X, LogOut, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const MainLayout = () => {
  const { user, profile, logout, toggleRole, isSandbox } = useAuth();
  const { itemCount, subtotal } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  // Scroll effect for navbar glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Blog', path: '/blog' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-bgLight">
      {/* Sandbox Mode / Grading Banner */}
      {isSandbox && (
        <div className="bg-primary text-xs py-2 px-4 border-b border-accent/20 flex flex-wrap justify-between items-center z-50">
          <div className="flex items-center gap-2 text-white">
            <span className="inline-block w-2 h-2 rounded-full bg-accent pulse-gold"></span>
            <span><strong>Development Sandbox:</strong> Running on simulated localStorage database. No real Supabase config detected.</span>
          </div>
          <div className="flex items-center gap-3">
            {profile && (
              <button 
                onClick={toggleRole}
                className="bg-accent/10 hover:bg-accent text-accent hover:text-primary transition-colors duration-300 font-semibold px-2 py-0.5 rounded border border-accent/30"
              >
                Toggle Role: Current ({profile.role})
              </button>
            )}
            {profile?.role === 'admin' && (
              <Link to="/admin" className="text-white hover:text-accent font-semibold flex items-center gap-1 transition-colors">
                <ShieldAlert size={14} /> Go to Admin Panel
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Header Sticky Navbar */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-primary/95 shadow-premium border-b border-white/5 py-3' 
          : 'bg-primary py-5'
      }`}>
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between gap-4">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <span className="font-serif text-2xl font-bold tracking-widest text-white group-hover:text-accent transition-colors duration-300">
                LENS<span className="text-accent">LUX</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`text-sm tracking-widest font-medium uppercase transition-all duration-300 ${
                      isActive 
                        ? 'text-accent border-b border-accent pb-1' 
                        : 'text-white/80 hover:text-accent hover:translate-y-[-1px]'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Search Bar & Actions */}
            <div className="hidden lg:flex items-center flex-1 max-w-xs mx-4">
              <form onSubmit={handleSearchSubmit} className="relative w-full">
                <input
                  type="text"
                  placeholder="Instant search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-custom text-white text-xs px-4 py-2 pr-8 focus:outline-none focus:border-accent focus:bg-white/10 transition-all duration-300 font-light"
                />
                <button type="submit" className="absolute right-2.5 top-2.5 text-white/40 hover:text-accent">
                  <Search size={14} />
                </button>
              </form>
            </div>

            {/* Action Items */}
            <div className="flex items-center space-x-3 md:space-x-5">
              
              {/* Wishlist Link */}
              <Link to="/dashboard/wishlist" className="relative text-white hover:text-accent p-1.5 transition-colors">
                <Heart size={20} />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-accent text-primary text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart Drawer Toggle Link */}
              <Link to="/cart" className="relative text-white hover:text-accent p-1.5 transition-colors flex items-center gap-1 group">
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-accent text-primary text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>

              {/* User Dropdown / Auth Link */}
              {user ? (
                <div className="flex items-center space-x-1 group relative">
                  <Link to="/dashboard" className="flex items-center gap-1.5 text-white hover:text-accent p-1.5 transition-colors">
                    {profile?.avatar_url ? (
                      <img src={profile.avatar_url} alt="avatar" className="w-6 h-6 rounded-full object-cover border border-accent" />
                    ) : (
                      <User size={20} />
                    )}
                    <span className="text-xs max-w-[80px] truncate hidden sm:inline text-white/70">
                      {profile?.full_name?.split(' ')[0] || 'User'}
                    </span>
                  </Link>
                  <button 
                    onClick={logout}
                    title="Logout"
                    className="text-white/40 hover:text-red-400 p-1.5 transition-colors"
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="text-white hover:text-accent p-1.5 transition-colors flex items-center gap-1">
                  <User size={20} />
                  <span className="text-xs font-semibold uppercase tracking-wider hidden sm:inline">Login</span>
                </Link>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-white hover:text-accent p-1 transition-colors"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>

            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-primary border-t border-white/5 py-4 px-4 flex flex-col space-y-4 animate-fade-in shadow-premium">
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                placeholder="Search premium products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-custom text-white text-sm px-4 py-2.5 pr-10 focus:outline-none focus:border-accent"
              />
              <button type="submit" className="absolute right-3 top-3 text-white/50">
                <Search size={18} />
              </button>
            </form>
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white/80 hover:text-accent text-sm font-medium tracking-widest uppercase py-1 border-b border-white/5"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Page Body Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer Section */}
      <footer className="bg-primary text-white pt-16 pb-8 border-t border-accent/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            
            {/* Column 1: Brand Info */}
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-bold tracking-widest text-white">
                LENS<span className="text-accent">LUX</span>
              </h3>
              <p className="text-white/60 text-sm font-light leading-relaxed">
                Capture Every Moment with Professional Quality. We supply award-winning camera gear, pristine optical glass, and video stabilization gear to visual content creators.
              </p>
              <div className="flex space-x-4">
                {['instagram', 'youtube', 'facebook', 'twitter'].map((social) => (
                  <a key={social} href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-accent hover:border-accent transition-all duration-300 uppercase text-[10px] font-bold">
                    {social.substring(0,2)}
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Navigation links */}
            <div className="space-y-4">
              <h4 className="text-accent uppercase tracking-widest font-semibold text-xs">Navigation</h4>
              <ul className="space-y-2 text-sm text-white/60 font-light">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="hover:text-accent transition-colors duration-200">
                      {link.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/login" className="hover:text-accent transition-colors duration-200">Member Sign In</Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact details */}
            <div className="space-y-4">
              <h4 className="text-accent uppercase tracking-widest font-semibold text-xs">LensLux Boutique</h4>
              <ul className="space-y-2 text-sm text-white/60 font-light">
                <li>Sudirman Central Business District (SCBD)</li>
                <li>Jakarta Selatan, 12190</li>
                <li>Indonesia</li>
                <li className="pt-2 text-white">Call: +62 21 555 9090</li>
                <li className="text-white">Email: hello@lenslux.com</li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className="space-y-4">
              <h4 className="text-accent uppercase tracking-widest font-semibold text-xs">Newsletter</h4>
              <p className="text-white/60 text-sm font-light">
                Subscribe to receive notifications of exclusive sales, product reviews, and guide releases.
              </p>
              <form onSubmit={(e) => { e.preventDefault(); alert('Newsletter subscribed successfully!'); }} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="bg-white/5 border border-white/10 rounded-custom text-white text-xs px-4 py-2.5 focus:outline-none focus:border-accent flex-grow"
                />
                <button type="submit" className="bg-accent hover:bg-accent-dark text-primary text-xs font-semibold px-4 py-2.5 rounded-custom transition-all duration-300 shadow-gold-glow">
                  Subscribe
                </button>
              </form>
            </div>

          </div>

          <div className="border-t border-white/5 pt-8 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
            <p>© {new Date().getFullYear()} LensLux Premium Camera Store. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-accent transition-colors">University UAS Assignment Disclaimer</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
