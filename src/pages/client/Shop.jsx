import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, Grid, List, Heart, Star, ShoppingCart, RefreshCw } from 'lucide-react';
import { db } from '../../services/db';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Data states
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter UI states
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('newest'); // newest, price-asc, price-desc, popular, rating-desc
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Synchronize URL search parameter changes
  useEffect(() => {
    const urlSearch = searchParams.get('search');
    if (urlSearch !== null) setSearchQuery(urlSearch);
    
    const urlCat = searchParams.get('category');
    if (urlCat !== null) setSelectedCategory(urlCat);
  }, [searchParams]);

  useEffect(() => {
    const loadCatalog = async () => {
      try {
        const prodData = await db.products.list();
        const catData = await db.categories.list();
        const brandData = await db.brands.list();

        setProducts(prodData);
        setCategories(catData);
        setBrands(brandData);
        
        // Compute max price from products to set initial filter max
        const prices = prodData.map(p => p.discount_price || p.price);
        const maxPrice = prices.length > 0 ? Math.max(...prices) : 10000;
        setPriceRange(prev => ({ ...prev, max: Math.ceil(maxPrice) }));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadCatalog();
  }, []);

  // Filtering & Sorting application
  useEffect(() => {
    let result = [...products];

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        (p.brand?.name && p.brand.name.toLowerCase().includes(q)) ||
        (p.category?.name && p.category.name.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (selectedCategory) {
      result = result.filter(p => p.category_id === selectedCategory);
    }

    // Brand filter
    if (selectedBrand) {
      result = result.filter(p => p.brand_id === selectedBrand);
    }

    // Price range filter
    result = result.filter(p => {
      const actualPrice = p.discount_price || p.price;
      return actualPrice >= priceRange.min && actualPrice <= priceRange.max;
    });

    // Rating filter
    if (minRating > 0) {
      result = result.filter(p => p.rating >= minRating);
    }

    // Sort order application
    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    } else if (sortBy === 'price-asc') {
      result.sort((a, b) => (a.discount_price || a.price) - (b.discount_price || b.price));
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => (b.discount_price || b.price) - (a.discount_price || a.price));
    } else if (sortBy === 'popular') {
      result.sort((a, b) => b.sales_count - a.sales_count);
    } else if (sortBy === 'rating-desc') {
      result.sort((a, b) => b.rating - a.rating);
    }

    setFilteredProducts(result);
  }, [products, searchQuery, selectedCategory, selectedBrand, priceRange, minRating, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedBrand('');
    setMinRating(0);
    setSortBy('newest');
    
    // reset price
    const prices = products.map(p => p.discount_price || p.price);
    const maxPrice = prices.length > 0 ? Math.max(...prices) : 10000;
    setPriceRange({ min: 0, max: Math.ceil(maxPrice) });
    setSearchParams({});
  };

  const handleWishlistToggle = async (productId) => {
    const res = await toggleWishlist(productId);
    if (!res.success) {
      alert(res.error);
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-10">
      
      {/* Search Header Banner */}
      <div className="bg-primary text-white rounded-custom p-8 md:p-12 mb-10 shadow-premium flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 z-10">
          <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-tight">LensLux Catalog</h1>
          <p className="text-white/60 text-sm font-light max-w-md">Filter premium gear, carbon supports, and luxury mirrorless options to match your creative needs.</p>
        </div>
        
        {/* Large Input search */}
        <div className="w-full md:max-w-md relative z-10">
          <input
            type="text"
            placeholder="Type brand, camera name or keywords..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchParams(prev => {
                if (e.target.value) prev.set('search', e.target.value);
                else prev.delete('search');
                return prev;
              });
            }}
            className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-custom text-white text-sm px-5 py-3.5 pr-12 focus:outline-none focus:border-accent transition-all placeholder:text-white/40"
          />
          <Search className="absolute right-4 top-4 text-white/40" size={18} />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Filter Sidebar - Desktop */}
        <aside className="hidden lg:block w-64 flex-shrink-0 space-y-8">
          
          <div className="flex items-center justify-between pb-4 border-b border-lightGray">
            <h3 className="font-semibold text-sm tracking-widest uppercase flex items-center gap-2">
              <SlidersHorizontal size={16} /> Filters
            </h3>
            <button onClick={resetFilters} className="text-xs text-accent hover:text-primary font-medium transition-colors">
              Reset All
            </button>
          </div>

          {/* Categories Filter */}
          <div className="space-y-3">
            <h4 className="font-semibold text-xs tracking-wider uppercase text-primary">Categories</h4>
            <div className="space-y-2">
              <button 
                onClick={() => { setSelectedCategory(''); setSearchParams({}); }}
                className={`block text-xs font-light transition-colors ${!selectedCategory ? 'text-accent font-medium' : 'text-mediumGray hover:text-primary'}`}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => { setSelectedCategory(cat.id); setSearchParams({ category: cat.id }); }}
                  className={`block text-xs text-left font-light transition-colors ${selectedCategory === cat.id ? 'text-accent font-medium' : 'text-mediumGray hover:text-primary'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Brands Filter */}
          <div className="space-y-3">
            <h4 className="font-semibold text-xs tracking-wider uppercase text-primary">Brands</h4>
            <div className="space-y-2">
              <button 
                onClick={() => setSelectedBrand('')}
                className={`block text-xs font-light transition-colors ${!selectedBrand ? 'text-accent font-medium' : 'text-mediumGray hover:text-primary'}`}
              >
                All Brands
              </button>
              {brands.map((b) => (
                <button
                  key={b.id}
                  onClick={() => setSelectedBrand(b.id)}
                  className={`block text-xs text-left font-light transition-colors ${selectedBrand === b.id ? 'text-accent font-medium' : 'text-mediumGray hover:text-primary'}`}
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-3">
            <h4 className="font-semibold text-xs tracking-wider uppercase text-primary">Max Price: ${priceRange.max.toLocaleString()}</h4>
            <input
              type="range"
              min="0"
              max="10000"
              step="100"
              value={priceRange.max}
              onChange={(e) => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) }))}
              className="w-full accent-accent bg-lightGray rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex items-center justify-between text-[11px] text-mediumGray font-mono">
              <span>$0</span>
              <span>$10,000+</span>
            </div>
          </div>

          {/* Ratings Filter */}
          <div className="space-y-3">
            <h4 className="font-semibold text-xs tracking-wider uppercase text-primary">Minimum Rating</h4>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setMinRating(star === minRating ? 0 : star)}
                  className={`p-2 rounded border text-xs font-semibold flex items-center justify-center flex-1 transition-all ${
                    minRating === star 
                      ? 'bg-accent border-accent text-primary' 
                      : 'bg-white border-lightGray hover:border-accent text-primary'
                  }`}
                >
                  {star}★
                </button>
              ))}
            </div>
          </div>

        </aside>

        {/* Catalog Main Viewport */}
        <div className="flex-grow space-y-6">
          
          {/* Controls Header */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-custom border border-lightGray/40 shadow-premium">
            <div className="text-xs text-mediumGray">
              Showing <span className="font-semibold text-primary">{filteredProducts.length}</span> premium items
            </div>
            
            <div className="flex items-center justify-between sm:justify-end gap-4">
              {/* Mobile Filter Button */}
              <button 
                onClick={() => setShowFiltersMobile(true)}
                className="lg:hidden text-xs font-semibold tracking-wider uppercase border border-lightGray px-3 py-2 rounded-custom flex items-center gap-1.5 hover:border-accent"
              >
                <SlidersHorizontal size={14} /> Filters
              </button>

              {/* Sorting Selection */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2 focus:outline-none focus:border-accent"
              >
                <option value="newest">Sort By: Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="popular">Best Selling</option>
                <option value="rating-desc">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Mobile Filter Drawer Overlay */}
          {showFiltersMobile && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-end animate-fade-in">
              <div className="w-80 bg-white h-full p-6 overflow-y-auto flex flex-col justify-between">
                <div className="space-y-8">
                  <div className="flex justify-between items-center pb-4 border-b border-lightGray">
                    <h3 className="font-bold text-sm uppercase tracking-wider">Filter Options</h3>
                    <button onClick={() => setShowFiltersMobile(false)} className="text-xs text-mediumGray font-bold">Close</button>
                  </div>
                  
                  {/* Category select */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase text-primary">Categories</h4>
                    <select
                      value={selectedCategory}
                      onChange={(e) => { setSelectedCategory(e.target.value); setSearchParams(e.target.value ? { category: e.target.value } : {}); }}
                      className="w-full p-2 border rounded text-sm"
                    >
                      <option value="">All Categories</option>
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>

                  {/* Brand select */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase text-primary">Brands</h4>
                    <select
                      value={selectedBrand}
                      onChange={(e) => setSelectedBrand(e.target.value)}
                      className="w-full p-2 border rounded text-sm"
                    >
                      <option value="">All Brands</option>
                      {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                    </select>
                  </div>

                  {/* Price */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase text-primary">Max Price (${priceRange.max})</h4>
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) }))}
                      className="w-full accent-accent"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t">
                  <button 
                    onClick={() => { resetFilters(); setShowFiltersMobile(false); }}
                    className="w-full py-2 bg-lightGray text-primary rounded text-xs uppercase tracking-wider mb-2 font-semibold"
                  >
                    Reset
                  </button>
                  <button 
                    onClick={() => setShowFiltersMobile(false)}
                    className="w-full py-3.5 bg-primary text-white rounded text-xs uppercase tracking-wider font-bold"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Product Grid */}
          {loading ? (
            <div className="flex flex-col items-center justify-center min-h-[40vh]">
              <div className="premium-spinner mb-4"></div>
              <p className="font-serif italic text-accent text-sm">Reviewing inventory shelves...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white rounded-custom p-16 text-center border border-lightGray/40 shadow-premium">
              <SlidersHorizontal size={40} className="mx-auto text-lightGray mb-4" />
              <h3 className="font-serif text-lg font-bold text-primary mb-1">No products match filters</h3>
              <p className="text-xs text-mediumGray font-light mb-6">Try resetting search keywords or sliding price scales higher.</p>
              <button 
                onClick={resetFilters}
                className="bg-accent text-primary px-6 py-2.5 rounded-custom text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-accent-dark"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((p) => {
                const isFavorite = isInWishlist(p.id);
                const hasDiscount = p.discount_price !== null;
                const finalPrice = hasDiscount ? p.discount_price : p.price;
                const isOutOfStock = p.stock === 0;

                return (
                  <div 
                    key={p.id} 
                    className="bg-white rounded-custom border border-lightGray/40 overflow-hidden shadow-premium group flex flex-col justify-between hover:shadow-premium-hover hover:border-accent/15 transition-all duration-300 relative"
                  >
                    
                    {/* Image cover & tags */}
                    <div className="relative h-60 bg-bgLight overflow-hidden">
                      <img 
                        src={p.images[0]} 
                        alt={p.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      
                      {/* Favorite Toggle button */}
                      <button
                        onClick={() => handleWishlistToggle(p.id)}
                        className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md shadow-premium border border-white/20 transition-all z-10 ${
                          isFavorite 
                            ? 'bg-accent text-primary' 
                            : 'bg-white/80 text-mediumGray hover:text-red-500 hover:bg-white'
                        }`}
                      >
                        <Heart size={14} fill={isFavorite ? "currentColor" : "none"} />
                      </button>

                      {/* Stock warning */}
                      {isOutOfStock ? (
                        <span className="absolute bottom-4 left-4 bg-red-600 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded">
                          SOLD OUT
                        </span>
                      ) : p.stock <= 3 ? (
                        <span className="absolute bottom-4 left-4 bg-orange-500 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded animate-pulse">
                          ONLY {p.stock} LEFT
                        </span>
                      ) : null}

                      {/* Discount badge */}
                      {hasDiscount && !isOutOfStock && (
                        <span className="absolute top-4 left-4 bg-red-600 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded">
                          SALE
                        </span>
                      )}
                    </div>

                    {/* Metadata summary */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center text-[10px] uppercase font-semibold text-accent tracking-widest">
                          <span>{p.brand?.name || 'Leica'}</span>
                          <span className="text-mediumGray font-light">{p.category?.name}</span>
                        </div>
                        <Link to={`/product/${p.slug}`} className="block">
                          <h3 className="font-serif font-bold text-sm text-primary hover:text-accent transition-colors line-clamp-1 leading-snug">
                            {p.name}
                          </h3>
                        </Link>
                        
                        {/* Rating row */}
                        <div className="flex items-center gap-1 mt-0.5 text-accent text-xs">
                          <Star size={11} fill="currentColor" />
                          <span className="font-mono text-[10px] font-semibold text-primary">{p.rating}</span>
                          <span className="text-[9px] text-mediumGray">({p.sales_count + 12} reviews)</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-lightGray/40 flex items-center justify-between">
                        <div>
                          {hasDiscount ? (
                            <div className="flex items-center gap-1.5">
                              <span className="text-base font-bold font-mono text-primary">${p.discount_price.toLocaleString()}</span>
                              <span className="text-xs text-mediumGray line-through font-mono font-light">${p.price.toLocaleString()}</span>
                            </div>
                          ) : (
                            <span className="text-base font-bold font-mono text-primary">${p.price.toLocaleString()}</span>
                          )}
                        </div>

                        {/* Cart CTA */}
                        <button
                          onClick={() => { addToCart(p, 1); alert(`${p.name} added to cart!`); }}
                          disabled={isOutOfStock}
                          className={`p-2.5 rounded-custom border transition-all ${
                            isOutOfStock 
                              ? 'bg-lightGray border-lightGray text-mediumGray cursor-not-allowed' 
                              : 'bg-primary border-primary hover:bg-accent hover:border-accent hover:text-primary text-white shadow-premium'
                          }`}
                          title="Add to shopping cart"
                        >
                          <ShoppingCart size={14} />
                        </button>
                      </div>

                    </div>

                  </div>
                );
              })}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default Shop;
