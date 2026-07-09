import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Heart, ShoppingBag, ShieldCheck, Truck, RefreshCw, MessageSquare, ChevronRight } from 'lucide-react';
import { db } from '../../services/db';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Load states
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Interaction states
  const [activeImage, setActiveImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specifications'); // specifications, reviews

  // New review form states
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    const fetchProductDetails = async () => {
      setLoading(true);
      try {
        const item = await db.products.get(slug);
        if (!item) {
          navigate('/shop');
          return;
        }
        setProduct(item);
        setActiveImage(item.images[0]);
        setQuantity(1);

        // Fetch related products
        const catalog = await db.products.list();
        const related = catalog
          .filter(p => p.category_id === item.category_id && p.id !== item.id)
          .slice(0, 4);
        setRelatedProducts(related);

        // Fetch product reviews
        const reviewList = await db.reviews.listForProduct(item.id);
        setReviews(reviewList);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchProductDetails();
  }, [slug, navigate]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] bg-bgLight">
        <div className="premium-spinner mb-4"></div>
        <p className="font-serif italic text-accent font-medium tracking-wide">Reviewing specifications...</p>
      </div>
    );
  }

  const isFavorite = isInWishlist(product.id);
  const isOutOfStock = product.stock === 0;
  const hasDiscount = product.discount_price !== null;
  const finalPrice = hasDiscount ? product.discount_price : product.price;

  const handleQuantityChange = (val) => {
    const clamped = Math.max(1, Math.min(val, product.stock));
    setQuantity(clamped);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please log in to submit a review.");
      return;
    }
    if (!reviewComment.trim()) return;

    setSubmittingReview(true);
    try {
      const payload = {
        product_id: product.id,
        user_id: user.id,
        user_name: profile?.full_name || "LensLux Customer",
        rating: reviewRating,
        comment: reviewComment
      };
      
      const newRev = await db.reviews.create(payload);
      setReviews(prev => [newRev, ...prev]);
      
      // Update rating in current UI state
      const newTotalRating = ((product.rating * reviews.length) + reviewRating) / (reviews.length + 1);
      setProduct(prev => ({ ...prev, rating: parseFloat(newTotalRating.toFixed(2)) }));
      
      setReviewComment('');
      setReviewRating(5);
      alert("Review posted successfully!");
    } catch (e) {
      console.error(e);
      alert("Failed to submit review.");
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-10 space-y-16">
      
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs text-mediumGray font-light">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
        <ChevronRight size={12} />
        <span className="text-primary font-normal truncate max-w-[200px]">{product.name}</span>
      </div>

      {/* Main product summary info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left Column: Image Gallery */}
        <div className="space-y-4">
          <div className="h-[480px] bg-white rounded-custom border border-lightGray/40 overflow-hidden shadow-premium flex items-center justify-center p-6 relative">
            <img 
              src={activeImage} 
              alt={product.name}
              className="w-full h-full object-cover rounded-custom"
            />
            {/* Wishlist overlay */}
            <button
              onClick={async () => {
                const res = await toggleWishlist(product.id);
                if (!res.success) alert(res.error);
              }}
              className={`absolute top-6 right-6 p-3 rounded-full backdrop-blur-md shadow-premium border border-white/20 transition-all ${
                isFavorite 
                  ? 'bg-accent text-primary' 
                  : 'bg-white/80 text-mediumGray hover:text-red-500 hover:bg-white'
              }`}
            >
              <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
            </button>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-4 overflow-x-auto pb-2">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`w-20 h-20 rounded-custom border flex-shrink-0 overflow-hidden bg-white p-1 transition-all ${
                  activeImage === img ? 'border-accent ring-1 ring-accent' : 'border-lightGray hover:border-accent'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover rounded" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Pricing & Purchasing */}
        <div className="space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-center text-xs uppercase font-semibold tracking-widest">
              <span className="text-accent">{product.brand?.name}</span>
              <span className="text-mediumGray font-light">{product.category?.name}</span>
            </div>

            <h1 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-primary leading-tight">
              {product.name}
            </h1>

            {/* Ratings summary */}
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1 text-accent">
                {[1,2,3,4,5].map((star) => (
                  <Star 
                    key={star} 
                    size={14} 
                    fill={star <= Math.round(product.rating) ? "currentColor" : "none"} 
                    className="flex-shrink-0"
                  />
                ))}
                <span className="font-mono font-bold text-primary ml-1.5">{product.rating}</span>
              </div>
              <span className="text-lightGray">|</span>
              <span className="text-mediumGray font-light font-mono">{reviews.length} Client Reviews</span>
            </div>

            {/* Pricing block */}
            <div className="bg-white p-5 rounded-custom border border-lightGray/40 shadow-premium flex items-center justify-between">
              <div>
                {hasDiscount ? (
                  <div className="space-y-0.5">
                    <p className="text-xs text-mediumGray/80 font-light">Original price: <span className="line-through font-mono">${product.price.toLocaleString()}</span></p>
                    <p className="text-2xl font-bold font-mono text-accent">${product.discount_price.toLocaleString()}</p>
                  </div>
                ) : (
                  <div className="space-y-0.5">
                    <p className="text-xs text-mediumGray/80 font-light">Boutique Retailing Price</p>
                    <p className="text-2xl font-bold font-mono text-primary">${product.price.toLocaleString()}</p>
                  </div>
                )}
              </div>
              
              {/* Stock status indicator */}
              <div className="text-right">
                {isOutOfStock ? (
                  <span className="inline-block bg-red-100 border border-red-200 text-red-700 text-xs px-3 py-1 rounded font-semibold">
                    Out of Stock
                  </span>
                ) : (
                  <span className="inline-block bg-green-100 border border-green-200 text-green-700 text-xs px-3 py-1 rounded font-semibold">
                    In Stock: {product.stock} units
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm text-mediumGray leading-relaxed font-light">
              {product.description}
            </p>
          </div>

          {/* Cart Interaction buttons */}
          {!isOutOfStock && (
            <div className="pt-6 border-t border-lightGray space-y-4">
              <div className="flex items-center gap-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">Quantity:</span>
                <div className="flex items-center bg-white border border-lightGray rounded-custom overflow-hidden">
                  <button 
                    onClick={() => handleQuantityChange(quantity - 1)}
                    className="px-4 py-2 hover:bg-bgLight font-mono font-bold text-sm text-primary transition-colors"
                  >
                    -
                  </button>
                  <span className="px-6 font-mono text-sm font-semibold">{quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(quantity + 1)}
                    className="px-4 py-2 hover:bg-bgLight font-mono font-bold text-sm text-primary transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => { addToCart(product, quantity); alert(`${quantity}x ${product.name} added to cart!`); }}
                  className="bg-primary hover:bg-accent hover:text-primary text-white flex-1 py-4 rounded-custom text-sm font-semibold tracking-wider uppercase transition-all duration-300 shadow-premium flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={18} /> Add To Shopping Cart
                </button>
              </div>
            </div>
          )}

          {/* Bullet specifications highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-lightGray text-xs text-mediumGray font-light">
            <div className="flex items-center gap-2">
              <Truck size={16} className="text-accent" />
              <span>Simulated Express Insured Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-accent" />
              <span>2-Year LensLux Protection Warranty</span>
            </div>
            <div className="flex items-center gap-2">
              <RefreshCw size={16} className="text-accent" />
              <span>University grading mock invoice refunds</span>
            </div>
          </div>

        </div>

      </div>

      {/* Tabs Layout: Details, Specifications, Reviews */}
      <div className="space-y-6">
        
        {/* Tabs Headers */}
        <div className="flex border-b border-lightGray">
          <button
            onClick={() => setActiveTab('specifications')}
            className={`px-6 py-3 font-serif text-sm tracking-wide font-semibold border-b-2 transition-all ${
              activeTab === 'specifications' ? 'border-accent text-accent' : 'border-transparent text-mediumGray hover:text-primary'
            }`}
          >
            Technical Specifications
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-6 py-3 font-serif text-sm tracking-wide font-semibold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'reviews' ? 'border-accent text-accent' : 'border-transparent text-mediumGray hover:text-primary'
            }`}
          >
            Client Reviews ({reviews.length})
          </button>
        </div>

        {/* Tab Body */}
        <div className="bg-white p-6 rounded-custom border border-lightGray/40 shadow-premium">
          {activeTab === 'specifications' ? (
            <div className="divide-y divide-lightGray/60 max-w-2xl font-light text-sm">
              {Object.entries(product.specifications || {}).map(([key, val]) => (
                <div key={key} className="grid grid-cols-1 sm:grid-cols-3 py-3 gap-2">
                  <span className="font-semibold text-primary uppercase tracking-wider text-xs">{key}</span>
                  <span className="sm:col-span-2 text-mediumGray leading-relaxed">{val}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              
              {/* List reviews list */}
              <div className="lg:col-span-2 space-y-6">
                {reviews.length === 0 ? (
                  <div className="text-center py-10 font-light text-mediumGray">
                    <MessageSquare size={32} className="mx-auto text-lightGray mb-3" />
                    <p className="text-sm">Be the first client to submit a review for this gear!</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {reviews.map((rev) => (
                      <div key={rev.id} className="pb-6 border-b border-lightGray last:border-b-0 space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-primary">{rev.user_name}</span>
                          <span className="text-mediumGray font-light font-mono">{new Date(rev.created_at).toLocaleDateString()}</span>
                        </div>
                        <div className="flex text-accent gap-0.5">
                          {[1,2,3,4,5].map(s => (
                            <Star key={s} size={11} fill={s <= rev.rating ? "currentColor" : "none"} />
                          ))}
                        </div>
                        <p className="text-xs text-mediumGray leading-relaxed font-light">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Submit new review form */}
              <div className="bg-bgLight p-6 rounded-custom border border-lightGray/60 h-fit space-y-4">
                <h3 className="font-serif font-bold text-base text-primary">Post Customer Review</h3>
                <div className="w-8 h-[2px] bg-accent"></div>
                
                {user ? (
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    
                    {/* Stars Select */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-mediumGray">Rating score</label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            onClick={() => setReviewRating(star)}
                            className="text-accent transition-transform hover:scale-110"
                          >
                            <Star size={20} fill={star <= reviewRating ? "currentColor" : "none"} />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Comment text */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-mediumGray">Your Review Comment</label>
                      <textarea
                        rows="3"
                        required
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Write details about image quality, dynamic range, focus speed..."
                        className="w-full p-3 border border-lightGray rounded-custom text-xs focus:outline-none focus:border-accent resize-none bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submittingReview}
                      className="w-full bg-primary hover:bg-accent hover:text-primary text-white text-xs font-semibold py-3 rounded-custom uppercase tracking-wider transition-colors disabled:opacity-50"
                    >
                      {submittingReview ? "Posting review..." : "Submit Review"}
                    </button>

                  </form>
                ) : (
                  <div className="space-y-2 text-center py-4">
                    <p className="text-xs text-mediumGray font-light">You must be logged in to submit a product review.</p>
                    <Link to="/login" className="inline-block text-xs font-bold text-accent uppercase hover:underline">
                      Log In Here →
                    </Link>
                  </div>
                )}
              </div>

            </div>
          )}
        </div>

      </div>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-lightGray">
            <h2 className="font-serif text-2xl font-bold tracking-tight text-primary">Related Optics & Gear</h2>
            <Link to="/shop" className="text-xs font-semibold text-accent hover:underline uppercase tracking-wider">
              Explore All Shop
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => {
              const hasDiscount = p.discount_price !== null;
              return (
                <div key={p.id} className="bg-white rounded-custom border border-lightGray/40 overflow-hidden shadow-premium group flex flex-col justify-between hover:shadow-premium-hover transition-all">
                  
                  {/* Thumbnail */}
                  <Link to={`/product/${p.slug}`} className="h-44 bg-bgLight overflow-hidden relative block">
                    <img 
                      src={p.images[0]} 
                      alt={p.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  {/* Info */}
                  <div className="p-4 space-y-3">
                    <div className="space-y-1">
                      <Link to={`/product/${p.slug}`} className="block">
                        <h4 className="font-serif font-bold text-xs text-primary hover:text-accent transition-colors line-clamp-1 leading-snug">
                          {p.name}
                        </h4>
                      </Link>
                      <div className="flex text-accent text-[10px] items-center gap-0.5">
                        <Star size={9} fill="currentColor" />
                        <span className="font-mono text-primary font-semibold ml-0.5">{p.rating}</span>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-lightGray/60 flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-primary">
                        ${(hasDiscount ? p.discount_price : p.price).toLocaleString()}
                      </span>
                      <Link 
                        to={`/product/${p.slug}`}
                        className="text-[10px] font-semibold text-accent uppercase hover:underline"
                      >
                        Details
                      </Link>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </section>
      )}

    </div>
  );
};

export default ProductDetail;
