import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, AlertCircle } from 'lucide-react';
import { db } from '../../services/db';

const AdminBrands = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form / Modal States
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    logo_url: ''
  });

  const loadBrands = async () => {
    setLoading(true);
    try {
      const data = await db.brands.list();
      setBrands(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBrands();
  }, []);

  const handleOpenCreate = () => {
    setIsEditing(false);
    setFormData({
      name: '',
      description: '',
      logo_url: ''
    });
    setShowModal(true);
  };

  const handleOpenEdit = (b) => {
    setIsEditing(true);
    setCurrentId(b.id);
    setFormData({
      name: b.name,
      description: b.description || '',
      logo_url: b.logo_url || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this brand? Products associated will have brand unbound.")) {
      await db.brands.delete(id);
      loadBrands();
      alert("Brand deleted.");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    try {
      if (isEditing) {
        await db.brands.update(currentId, formData);
        alert("Brand updated!");
      } else {
        await db.brands.create(formData);
        alert("Brand created!");
      }
      setShowModal(false);
      loadBrands();
    } catch (e) {
      alert("Failed to save brand.");
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-white/90">
      
      {/* Header */}
      <div className="flex justify-between items-center pb-4 border-b border-white/5">
        <div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-white">Brands List</h1>
          <p className="text-xs text-white/40 font-light mt-0.5 font-sans">Manage manufacturer brands log files.</p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="bg-accent hover:bg-accent-dark text-primary font-semibold px-4 py-2.5 rounded-custom text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-gold-glow"
        >
          <Plus size={16} /> Create Brand
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center text-xs font-light text-white/40">
          <div className="premium-spinner border-t-accent mx-auto mb-3"></div>
          <p>Analyzing manufacturer profiles...</p>
        </div>
      ) : brands.length === 0 ? (
        <div className="bg-[#1A1A1A] p-8 text-center rounded border border-white/5 font-light text-white/40 text-xs">
          <AlertCircle size={28} className="mx-auto text-accent mb-2" />
          <p>No brands detected. Create some above.</p>
        </div>
      ) : (
        <div className="bg-[#1A1A1A] rounded-custom border border-white/5 overflow-hidden shadow-premium">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-white/70">
              <thead className="bg-white/5 text-white/95 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-4">Brand Logo Title</th>
                  <th className="p-4">Brand Name</th>
                  <th className="p-4">Description details</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-light">
                {brands.map((b) => (
                  <tr key={b.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">
                      <span className="font-mono text-accent bg-accent/15 px-2.5 py-1 rounded font-bold text-[10px] uppercase">
                        {b.logo_url || b.name.substring(0,3)}
                      </span>
                    </td>
                    <td className="p-4 font-semibold text-white font-serif text-sm">{b.name}</td>
                    <td className="p-4 text-white/50 max-w-xs truncate">{b.description}</td>
                    <td className="p-4 text-right space-x-2">
                      <button 
                        onClick={() => handleOpenEdit(b)}
                        className="text-white/40 hover:text-accent p-1.5 transition-colors"
                        title="Edit specifications"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button 
                        onClick={() => handleDelete(b.id)}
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
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1C1C1C] text-white w-full max-w-md rounded-custom border border-white/10 p-6 md:p-8 space-y-6 shadow-premium relative animate-fade-in">
            
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white"
            >
              <X size={20} />
            </button>

            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-white">{isEditing ? "Modify Brand details" : "Register Brand details"}</h3>
              <p className="text-xs text-white/40 font-light">Input name labels and custom abbreviation descriptors.</p>
            </div>
            
            <div className="w-8 h-[2px] bg-accent"></div>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs font-light text-white/80">
              
              {/* Brand Name */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">Brand Name</label>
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
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">Description summary</label>
                <textarea
                  rows="3"
                  name="description"
                  required
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 rounded-custom px-3 py-2.5 focus:outline-none focus:border-accent resize-none text-white"
                />
              </div>

              {/* Logo / Label Abbreviation */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">Logo label label (e.g. SONY)</label>
                <input
                  type="text"
                  name="logo_url"
                  value={formData.logo_url}
                  onChange={handleInputChange}
                  placeholder="e.g. SONY"
                  className="w-full bg-white/5 border border-white/10 rounded-custom px-3 py-2 focus:outline-none focus:border-accent text-white font-mono uppercase"
                />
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

export default AdminBrands;
