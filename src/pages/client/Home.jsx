import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, ShieldCheck, Truck, RefreshCw, Star } from 'lucide-react';
import { db } from '../../services/db';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [flashSaleProducts, setFlashSaleProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(15745); // countdown initial seconds (about 4h 22m)

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 15745));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}h : ${m.toString().padStart(2, '0')}m : ${s.toString().padStart(2, '0')}s`;
  };

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const prods = await db.products.list();
        const cats = await db.categories.list();
        const blogList = await db.blogs.list();
        
        setFeaturedProducts(prods.filter(p => p.is_featured).slice(0, 3));
        setFlashSaleProducts(prods.filter(p => p.is_flash_sale).slice(0, 4));
        setCategories(cats);
        setBlogs(blogList.slice(0, 2));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadHomeData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] bg-bgLight">
        <div className="premium-spinner mb-4"></div>
        <p className="font-serif italic text-accent font-medium tracking-wide">Loading Premium Gallery...</p>
      </div>
    );
  }

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. Large Hero Banner */}
      <section className="relative h-[90vh] bg-primary flex items-center overflow-hidden">
        {/* Background Image Overlay with parallax feeling */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-45 scale-105 transition-transform duration-10000"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1495707902641-75cac588d2e9?q=80&w=1600&auto=format&fit=crop')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/70 to-transparent" />
        
        <div className="container mx-auto px-4 md:px-6 z-10 relative">
          <div className="max-w-2xl space-y-6 animate-fade-in">
            <span className="text-accent uppercase tracking-[0.3em] font-semibold text-xs inline-block border border-accent/20 px-3 py-1 bg-accent/5 backdrop-blur-sm rounded">
              Premium Optics & Gear
            </span>
            <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight text-white leading-none">
              Capture Every <br />
              Moment in <span className="text-accent italic font-normal text-shadow-gold">Luxury</span>
            </h1>
            <p className="text-white/70 text-base md:text-lg font-light leading-relaxed max-w-lg">
              LensLux offers the world's finest cameras, medium format bodies, and premium glass engineered for professional photographers, filmmakers, and content creators.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <Link 
                to="/shop" 
                className="bg-accent hover:bg-accent-dark text-primary px-8 py-3.5 rounded-custom text-sm font-semibold tracking-wider uppercase transition-all duration-300 shadow-gold-glow flex items-center gap-2"
              >
                Explore Shop <ArrowRight size={16} />
              </Link>
              <Link 
                to="/blog" 
                className="bg-white/5 hover:bg-white/10 text-white border border-white/20 hover:border-accent px-8 py-3.5 rounded-custom text-sm font-semibold tracking-wider uppercase transition-all duration-300 backdrop-blur-sm"
              >
                Read Guides
              </Link>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/40 text-[10px] uppercase tracking-widest gap-2">
          <span className="animate-bounce">↓</span> Scroll Down
        </div>
      </section>

      {/* 2. Premium Benefits Section */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-white p-8 md:p-10 rounded-custom shadow-premium border border-white/60">
          
          <div className="flex gap-4 items-start">
            <div className="bg-accent/10 p-3.5 rounded-custom text-accent">
              <Truck size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-sm tracking-wide uppercase text-primary mb-1">Simulated Free Shipping</h3>
              <p className="text-xs text-mediumGray leading-relaxed font-light">
                We simulate insured global express deliveries through JNE, POS, and TIKI services completely free of charge.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start border-t md:border-t-0 md:border-x border-lightGray/60 md:px-8 py-6 md:py-0">
            <div className="bg-accent/10 p-3.5 rounded-custom text-accent">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-sm tracking-wide uppercase text-primary mb-1">LensLux Warranty Protection</h3>
              <p className="text-xs text-mediumGray leading-relaxed font-light">
                All camera bodies are protected under a 2-Year Full Manufacturer Warranty + LensLux Care accident insurance support.
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start border-t md:border-t-0 md:px-4 pt-6 md:pt-0">
            <div className="bg-accent/10 p-3.5 rounded-custom text-accent">
              <RefreshCw size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-sm tracking-wide uppercase text-primary mb-1">Risk-Free Mock Refund</h3>
              <p className="text-xs text-mediumGray leading-relaxed font-light">
                Since all transactions are mock payments, you can refund or cancel mock invoices at any time inside your dashboard.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Top Categories Section */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <span className="text-accent uppercase tracking-widest text-[10px] font-bold">Curated Collections</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-primary">Browse By Categories</h2>
          <div className="w-12 h-[2px] bg-accent mx-auto mt-3"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link 
              key={cat.id} 
              to={`/shop?category=${cat.id}`}
              className="relative group h-72 rounded-custom overflow-hidden shadow-premium"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${cat.image_url}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/45 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <h3 className="font-serif text-lg font-bold text-white group-hover:text-accent transition-colors">{cat.name}</h3>
                <p className="text-[11px] text-white/70 line-clamp-2 font-light leading-relaxed">{cat.description}</p>
                <span className="text-accent text-xs font-semibold uppercase tracking-widest flex items-center gap-1.5 pt-1">
                  View Items <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Flash Sale (Ticking Timer) */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="bg-primary text-white rounded-custom p-8 md:p-12 shadow-premium relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-1"></div>
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10 pb-6 border-b border-white/10">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-accent">
                <Flame size={20} className="animate-pulse" />
                <span className="uppercase tracking-widest text-xs font-bold font-mono">Special Promotion</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight">LensLux Flash Sale</h2>
            </div>
            
            {/* Timer Display */}
            <div className="bg-white/5 border border-white/10 px-6 py-3.5 rounded-custom flex flex-col sm:flex-row items-center gap-4">
              <span className="text-xs uppercase text-white/50 tracking-widest">Offers expire in:</span>
              <span className="font-mono text-lg md:text-xl font-bold text-accent tracking-wider text-shadow-gold">
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {flashSaleProducts.map((p) => {
              const discountPercent = Math.round(((p.price - p.discount_price) / p.price) * 100);
              return (
                <div key={p.id} className="bg-white/5 border border-white/5 rounded-custom p-4 flex flex-col group relative">
                  
                  {/* Badge */}
                  <span className="absolute top-6 left-6 bg-red-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded tracking-wider z-10">
                    -{discountPercent}% OFF
                  </span>

                  {/* Thumbnail */}
                  <Link to={`/product/${p.slug}`} className="h-44 rounded-custom overflow-hidden mb-4 relative block bg-primary/20">
                    <img 
                      src={p.images[0]} 
                      alt={p.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xs text-white/50 uppercase tracking-widest mb-1">PROMOTION</h3>
                      <Link to={`/product/${p.slug}`} className="text-sm font-semibold text-white hover:text-accent transition-colors line-clamp-1">
                        {p.name}
                      </Link>
                      
                      {/* Rating */}
                      <div className="flex items-center gap-1 mt-1 text-accent text-xs">
                        <Star size={12} fill="currentColor" />
                        <span className="font-semibold text-white/90 font-mono text-[11px]">{p.rating}</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                      <div>
                        <p className="text-[11px] text-white/40 line-through font-mono font-light">${p.price.toLocaleString()}</p>
                        <p className="text-base font-bold text-accent font-mono">${p.discount_price.toLocaleString()}</p>
                      </div>
                      <Link 
                        to={`/product/${p.slug}`}
                        className="bg-accent text-primary px-3 py-1.5 rounded-custom text-xs font-semibold tracking-wider uppercase transition-all hover:bg-accent-dark"
                      >
                        Details
                      </Link>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Featured Products Selection */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <span className="text-accent uppercase tracking-widest text-[10px] font-bold">Boutique Selection</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-primary">Featured Gear Arrivals</h2>
          <div className="w-12 h-[2px] bg-accent mx-auto mt-3"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((p) => (
            <div key={p.id} className="bg-white rounded-custom border border-lightGray/40 overflow-hidden shadow-premium group flex flex-col h-full hover:shadow-premium-hover transition-all duration-300">
              
              {/* Product Cover */}
              <div className="relative h-64 bg-bgLight overflow-hidden">
                <img 
                  src={p.images[0]} 
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-primary text-accent text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded">
                  FEATURED
                </span>
              </div>

              {/* Description */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-accent uppercase tracking-widest text-[10px] font-semibold">{p.category?.name || 'Optics'}</span>
                  <Link to={`/product/${p.slug}`} className="block">
                    <h3 className="font-serif text-lg font-bold text-primary hover:text-accent transition-colors line-clamp-1">{p.name}</h3>
                  </Link>
                  <p className="text-xs text-mediumGray font-light leading-relaxed line-clamp-2">{p.description}</p>
                </div>
                
                <div className="pt-4 border-t border-lightGray/40 flex items-center justify-between">
                  <span className="text-lg font-bold text-primary font-mono">${p.price.toLocaleString()}</span>
                  <Link 
                    to={`/product/${p.slug}`} 
                    className="text-xs font-semibold text-primary group-hover:text-accent transition-colors flex items-center gap-1.5 uppercase tracking-wider"
                  >
                    View Details <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 6. Photography Blog Snippets */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10 pb-4 border-b border-lightGray">
          <div className="space-y-1.5">
            <span className="text-accent uppercase tracking-widest text-[10px] font-bold">LensLux Academy</span>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-primary">Photography Reviews & Tips</h2>
          </div>
          <Link to="/blog" className="text-xs font-semibold text-accent hover:text-primary transition-colors flex items-center gap-1.5 uppercase tracking-widest">
            View All Guides <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {blogs.map((b) => (
            <div key={b.id} className="bg-white rounded-custom border border-lightGray/40 overflow-hidden shadow-premium flex flex-col sm:flex-row gap-6 p-5 group hover:shadow-premium-hover transition-all duration-300">
              <div className="w-full sm:w-44 h-44 rounded-custom overflow-hidden flex-shrink-0 bg-primary/10">
                <img 
                  src={b.image_url} 
                  alt={b.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <div className="flex gap-3 text-[10px] text-mediumGray font-light tracking-wide">
                    <span>{b.date}</span>
                    <span>•</span>
                    <span>{b.read_time}</span>
                  </div>
                  <Link to={`/blog/${b.slug}`} className="block">
                    <h3 className="font-serif font-bold text-base text-primary hover:text-accent transition-colors line-clamp-2 leading-snug">{b.title}</h3>
                  </Link>
                  <p className="text-xs text-mediumGray font-light line-clamp-2 leading-relaxed">{b.summary}</p>
                </div>
                <Link to={`/blog/${b.slug}`} className="text-xs font-semibold text-accent hover:text-accent-dark flex items-center gap-1 uppercase tracking-widest pt-2">
                  Read Article →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
