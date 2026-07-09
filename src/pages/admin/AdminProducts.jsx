import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, AlertCircle } from 'lucide-react';
import { db } from '../../services/db';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal / Form States
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const initialForm = {
    name: '',
    description: '',
    price: '',
    discount_price: '',
    stock: '',
    category_id: '',
    brand_id: '',
    is_featured: false,
    is_flash_sale: false,
    is_new_arrival: true,
    images: [''],
    specifications: {
      "Sensor": "Full-Frame CMOS",
      "Video Resolution": "4K UHD Video Depth",
      "Lens Mount": "Standard Mount"
    }
  };

  const [formData, setFormData] = useState(initialForm);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const prods = await db.products.list();
      const cats = await db.categories.list();
      const brs = await db.brands.list();

      setProducts(prods);
      setCategories(cats);
      setBrands(brs);

      // Pre-set categories/brands select default bindings
      if (cats.length > 0) initialForm.category_id = cats[0].id;
      if (brs.length > 0) initialForm.brand_id = brs[0].id;
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleOpenCreate = () => {
    setIsEditing(false);
    setFormData({
      ...initialForm,
      category_id: categories[0]?.id || '',
      brand_id: brands[0]?.id || ''
    });
    setShowModal(true);
  };

  const handleOpenEdit = (p) => {
    setIsEditing(true);
    setCurrentId(p.id);
    setFormData({
      name: p.name,
      description: p.description,
      price: p.price,
      discount_price: p.discount_price || '',
      stock: p.stock,
      category_id: p.category_id || '',
      brand_id: p.brand_id || '',
      is_featured: p.is_featured || false,
      is_flash_sale: p.is_flash_sale || false,
      is_new_arrival: p.is_new_arrival || false,
      images: p.images.length > 0 ? p.images : [''],
      specifications: p.specifications || initialForm.specifications
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
      await db.products.delete(id);
      loadAllData();
      alert("Product deleted.");
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleImageChange = (index, val) => {
    const newImages = [...formData.images];
    newImages[index] = val;
    setFormData(prev => ({ ...prev, images: newImages }));
  };

  const addImageField = () => {
    setFormData(prev => ({ ...prev, images: [...prev.images, ''] }));
  };

  const removeImageField = (index) => {
    if (formData.images.length === 1) return;
    const filtered = formData.images.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, images: filtered }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    // Form validation
    const payload = {
      ...formData,
      price: Number(formData.price),
      discount_price: formData.discount_price ? Number(formData.discount_price) : null,
      stock: Number(formData.stock),
      // Filter out empty image strings
      images: formData.images.filter(img => img.trim() !== '')
    };

    if (payload.images.length === 0) {
      payload.images = ["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop"];
    }

    try {
      if (isEditing) {
        await db.products.update(currentId, payload);
        alert("Product updated!");
      } else {
        await db.products.create(payload);
        alert("Product created!");
      }
      setShowModal(false);
      loadAllData();
    } catch (e) {
      alert("Error saving product.");
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-white/90">
      
      {/* Page Header */}
      <div className="flex justify-between items-center pb-4 border-b border-white/5">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-white">Manage Products</h1>
          <p className="text-xs text-white/40 font-light mt-0.5 font-sans">Audit and modify inventory products logs.</p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="bg-accent hover:bg-accent-dark text-primary font-semibold px-4 py-2.5 rounded-custom text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-gold-glow"
        >
          <Plus size={16} /> Create Product
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center text-xs font-light text-white/40">
          <div className="premium-spinner border-t-accent mx-auto mb-3"></div>
          <p>Analyzing stock catalog data...</p>
        </div>
      ) : products.length === 0 ? (
        <div className="bg-[#1A1A1A] p-8 text-center rounded border border-white/5 font-light text-white/40 text-xs">
          <AlertCircle size={28} className="mx-auto text-accent mb-2" />
          <p>No products detected in inventory catalogs. Create some above.</p>
        </div>
      ) : (
        <div className="bg-[#1A1A1A] rounded-custom border border-white/5 overflow-hidden shadow-premium">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-white/70">
              <thead className="bg-white/5 text-white/95 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-4">Gear Model</th>
                  <th className="p-4">Brand</th>
                  <th className="p-4">Category</th>
                  <th className="p-4 text-center">Stock</th>
                  <th className="p-4 text-right">Retail Price</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-light">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <img src={p.images[0]} alt="" className="w-10 h-10 object-cover rounded border border-white/10" />
                      <div className="truncate max-w-xs">
                        <p className="font-semibold text-white truncate">{p.name}</p>
                        <p className="text-[10px] text-accent/80 font-mono mt-0.5">Rating: {p.rating}★</p>
                      </div>
                    </td>
                    <td className="p-4">{p.brand?.name || 'N/A'}</td>
                    <td className="p-4">{p.category?.name || 'N/A'}</td>
                    <td className="p-4 text-center font-mono">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${p.stock === 0 ? 'bg-red-950/20 text-red-400' : 'bg-green-950/20 text-green-400'}`}>
                        {p.stock} units
                      </span>
                    </td>
                    <td className="p-4 text-right font-mono text-white font-bold">
                      {p.discount_price ? (
                        <div>
                          <p>${p.discount_price.toLocaleString()}</p>
                          <p className="text-[9px] text-white/30 line-through">${p.price.toLocaleString()}</p>
                        </div>
                      ) : (
                        <p>${p.price.toLocaleString()}</p>
                      )}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button 
                        onClick={() => handleOpenEdit(p)}
                        className="text-white/40 hover:text-accent p-1.5 transition-colors"
                        title="Edit specifications"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button 
                        onClick={() => handleDelete(p.id)}
                        className="text-white/40 hover:text-red-400 p-1.5 transition-colors"
                        title="Delete product"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CRUD MODAL FOR CREATE & EDIT */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#1C1C1C] text-white w-full max-w-2xl rounded-custom border border-white/10 p-6 md:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-premium relative animate-fade-in">
            
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white"
            >
              <X size={20} />
            </button>

            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-white">{isEditing ? "Modify Product Gear" : "Register Product Gear"}</h3>
              <p className="text-xs text-white/40 font-light">Input technical details, photo links, and inventory thresholds.</p>
            </div>
            
            <div className="w-8 h-[2px] bg-accent"></div>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs font-light text-white/80">
              
              {/* Product name */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">Product Model Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 rounded-custom px-3 py-2.5 focus:outline-none focus:border-accent text-white"
                />
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">Description overview</label>
                <textarea
                  rows="3"
                  name="description"
                  required
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 rounded-custom px-3 py-2.5 focus:outline-none focus:border-accent resize-none text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Price */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">Price ($)</label>
                  <input
                    type="number"
                    name="price"
                    required
                    value={formData.price}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 rounded-custom px-3 py-2.5 focus:outline-none focus:border-accent text-white font-mono"
                  />
                </div>
                
                {/* Discount */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">Discount price ($)</label>
                  <input
                    type="number"
                    name="discount_price"
                    value={formData.discount_price}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 rounded-custom px-3 py-2.5 focus:outline-none focus:border-accent text-white font-mono"
                  />
                </div>

                {/* Stock */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">Stock units</label>
                  <input
                    type="number"
                    name="stock"
                    required
                    value={formData.stock}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 rounded-custom px-3 py-2.5 focus:outline-none focus:border-accent text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Category select */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">Category Catalog</label>
                  <select
                    name="category_id"
                    value={formData.category_id}
                    onChange={handleInputChange}
                    className="w-full bg-[#2A2A2A] border border-white/10 rounded-custom px-3 py-2.5 focus:outline-none focus:border-accent text-white font-semibold"
                  >
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>

                {/* Brand select */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">Manufacturer Brand</label>
                  <select
                    name="brand_id"
                    value={formData.brand_id}
                    onChange={handleInputChange}
                    className="w-full bg-[#2A2A2A] border border-white/10 rounded-custom px-3 py-2.5 focus:outline-none focus:border-accent text-white font-semibold"
                  >
                    {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select>
                </div>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-6 py-2 border-y border-white/5">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="is_featured"
                    checked={formData.is_featured}
                    onChange={handleInputChange}
                    className="accent-accent"
                  />
                  <span>Featured Product</span>
                </label>
                
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="is_flash_sale"
                    checked={formData.is_flash_sale}
                    onChange={handleInputChange}
                    className="accent-accent"
                  />
                  <span>Flash Sale Item</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="is_new_arrival"
                    checked={formData.is_new_arrival}
                    onChange={handleInputChange}
                    className="accent-accent"
                  />
                  <span>New Arrival Item</span>
                </label>
              </div>

              {/* Dynamic Image fields */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">Image URLs</label>
                  <button 
                    type="button" 
                    onClick={addImageField}
                    className="text-[10px] text-accent font-bold hover:underline"
                  >
                    + Add image URL
                  </button>
                </div>
                
                <div className="space-y-2">
                  {formData.images.map((img, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        type="url"
                        value={img}
                        onChange={(e) => handleImageChange(idx, e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full bg-white/5 border border-white/10 rounded-custom px-3 py-2 focus:outline-none focus:border-accent text-white font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => removeImageField(idx)}
                        disabled={formData.images.length === 1}
                        className="text-white/40 hover:text-red-400 p-2 disabled:opacity-30"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 border border-white/10 rounded hover:bg-white/5 text-white/60 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-accent text-primary rounded font-bold transition-colors shadow-gold-glow"
                >
                  {isEditing ? "Save changes" : "Create entry"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminProducts;
