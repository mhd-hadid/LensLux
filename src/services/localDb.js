import { categories, brands, products, reviews, blogs } from '../db/seedData';

// Helper to load/save JSON from localStorage
const loadTable = (tableName, defaultData = []) => {
  const data = localStorage.getItem(`lenslux_${tableName}`);
  if (!data) {
    localStorage.setItem(`lenslux_${tableName}`, JSON.stringify(defaultData));
    return defaultData;
  }
  return JSON.parse(data);
};

const saveTable = (tableName, data) => {
  localStorage.setItem(`lenslux_${tableName}`, JSON.stringify(data));
};

// Generate UUID-like strings for simulation
const generateId = () => {
  return Math.random().toString(36).substring(2, 9) + '-' + Math.random().toString(36).substring(2, 9);
};

// Initialize simulated tables
export const initLocalDb = () => {
  const DB_VERSION_KEY = 'lenslux_db_version';
  const CURRENT_DB_VERSION = '1.2';
  const savedVersion = localStorage.getItem(DB_VERSION_KEY);
  
  if (savedVersion !== CURRENT_DB_VERSION) {
    localStorage.removeItem('lenslux_categories');
    localStorage.removeItem('lenslux_brands');
    localStorage.removeItem('lenslux_products');
    localStorage.removeItem('lenslux_reviews');
    localStorage.removeItem('lenslux_blogs');
    localStorage.setItem(DB_VERSION_KEY, CURRENT_DB_VERSION);
  }

  loadTable('categories', categories);
  loadTable('brands', brands);
  loadTable('products', products);
  loadTable('reviews', reviews);
  loadTable('blogs', blogs);
  loadTable('orders', []);
  loadTable('wishlist', []);
  loadTable('addresses', []);
  
  // Default profiles (admin and user)
  const defaultProfiles = [
    {
      id: "usr-admin-1",
      full_name: "LensLux Admin",
      phone: "+628123456789",
      role: "admin",
      avatar_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
      is_active: true,
      email: "admin@lenslux.com"
    },
    {
      id: "usr-mock-1",
      full_name: "Muhammad Fahmi",
      phone: "+628987654321",
      role: "user",
      avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
      is_active: true,
      email: "fahmi@lenslux.com"
    }
  ];
  loadTable('profiles', defaultProfiles);
};

// Run initialization immediately
initLocalDb();

export const localDb = {
  // --- PRODUCTS ---
  products: {
    list: () => {
      const prods = loadTable('products');
      const cats = loadTable('categories');
      const brs = loadTable('brands');
      
      // Join Category and Brand info
      return prods.map(p => ({
        ...p,
        category: cats.find(c => c.id === p.category_id),
        brand: brs.find(b => b.id === p.brand_id)
      }));
    },
    get: (id) => {
      const list = localDb.products.list();
      return list.find(p => p.id === id || p.slug === id);
    },
    create: (data) => {
      const list = loadTable('products');
      const newProduct = {
        ...data,
        id: generateId(),
        slug: data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        rating: 5.0,
        sales_count: 0,
        created_at: new Date().toISOString()
      };
      list.unshift(newProduct);
      saveTable('products', list);
      return newProduct;
    },
    update: (id, data) => {
      const list = loadTable('products');
      const idx = list.findIndex(p => p.id === id);
      if (idx === -1) return null;
      list[idx] = { ...list[idx], ...data };
      saveTable('products', list);
      return list[idx];
    },
    delete: (id) => {
      const list = loadTable('products');
      const filtered = list.filter(p => p.id !== id);
      saveTable('products', filtered);
      return true;
    }
  },

  // --- CATEGORIES ---
  categories: {
    list: () => loadTable('categories'),
    get: (id) => loadTable('categories').find(c => c.id === id),
    create: (data) => {
      const list = loadTable('categories');
      const newCat = {
        ...data,
        id: generateId(),
        slug: data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        created_at: new Date().toISOString()
      };
      list.push(newCat);
      saveTable('categories', list);
      return newCat;
    },
    update: (id, data) => {
      const list = loadTable('categories');
      const idx = list.findIndex(c => c.id === id);
      if (idx === -1) return null;
      list[idx] = { ...list[idx], ...data };
      saveTable('categories', list);
      return list[idx];
    },
    delete: (id) => {
      const list = loadTable('categories');
      const filtered = list.filter(c => c.id !== id);
      saveTable('categories', filtered);
      
      // Orphan products category set null
      const productsList = loadTable('products');
      const updatedProducts = productsList.map(p => p.category_id === id ? { ...p, category_id: null } : p);
      saveTable('products', updatedProducts);
      return true;
    }
  },

  // --- BRANDS ---
  brands: {
    list: () => loadTable('brands'),
    get: (id) => loadTable('brands').find(b => b.id === id),
    create: (data) => {
      const list = loadTable('brands');
      const newBrand = {
        ...data,
        id: generateId(),
        slug: data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        created_at: new Date().toISOString()
      };
      list.push(newBrand);
      saveTable('brands', list);
      return newBrand;
    },
    update: (id, data) => {
      const list = loadTable('brands');
      const idx = list.findIndex(b => b.id === id);
      if (idx === -1) return null;
      list[idx] = { ...list[idx], ...data };
      saveTable('brands', list);
      return list[idx];
    },
    delete: (id) => {
      const list = loadTable('brands');
      const filtered = list.filter(b => b.id !== id);
      saveTable('brands', filtered);
      
      // Orphan products brand set null
      const productsList = loadTable('products');
      const updatedProducts = productsList.map(p => p.brand_id === id ? { ...p, brand_id: null } : p);
      saveTable('products', updatedProducts);
      return true;
    }
  },

  // --- REVIEWS ---
  reviews: {
    listForProduct: (productId) => {
      const reviews = loadTable('reviews');
      return reviews.filter(r => r.product_id === productId);
    },
    create: (data) => {
      const list = loadTable('reviews');
      const newReview = {
        ...data,
        id: generateId(),
        created_at: new Date().toISOString()
      };
      list.unshift(newReview);
      saveTable('reviews', list);

      // Recalculate average rating of product
      const productReviews = list.filter(r => r.product_id === data.product_id);
      const avg = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
      
      const prods = loadTable('products');
      const idx = prods.findIndex(p => p.id === data.product_id);
      if (idx !== -1) {
        prods[idx].rating = parseFloat(avg.toFixed(2));
        saveTable('products', prods);
      }

      return newReview;
    }
  },

  // --- ORDERS ---
  orders: {
    list: () => loadTable('orders'),
    listByUser: (userId) => {
      const list = loadTable('orders');
      return list.filter(o => o.user_id === userId);
    },
    get: (id) => {
      const list = loadTable('orders');
      return list.find(o => o.id === id || o.order_number === id);
    },
    create: (data) => {
      const list = loadTable('orders');
      const newOrder = {
        ...data,
        id: generateId(),
        order_number: `LL-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`,
        created_at: new Date().toISOString()
      };
      list.unshift(newOrder);
      saveTable('orders', list);

      // Deduct stock for products ordered
      const prods = loadTable('products');
      newOrder.items.forEach(item => {
        const pIdx = prods.findIndex(p => p.id === item.product_id);
        if (pIdx !== -1) {
          prods[pIdx].stock = Math.max(0, prods[pIdx].stock - item.quantity);
          prods[pIdx].sales_count += item.quantity;
        }
      });
      saveTable('products', prods);

      return newOrder;
    },
    updateStatus: (id, status) => {
      const list = loadTable('orders');
      const idx = list.findIndex(o => o.id === id);
      if (idx === -1) return null;
      list[idx].order_status = status;
      if (status === 'paid') list[idx].payment_status = 'paid';
      saveTable('orders', list);
      return list[idx];
    }
  },

  // --- WISHLIST ---
  wishlist: {
    list: (userId) => {
      const wishs = loadTable('wishlist');
      const prods = localDb.products.list();
      return wishs
        .filter(w => w.user_id === userId)
        .map(w => ({
          ...w,
          product: prods.find(p => p.id === w.product_id)
        }))
        .filter(w => w.product !== undefined);
    },
    toggle: (userId, productId) => {
      const list = loadTable('wishlist');
      const index = list.findIndex(w => w.user_id === userId && w.product_id === productId);
      if (index === -1) {
        const item = { id: generateId(), user_id: userId, product_id: productId, created_at: new Date().toISOString() };
        list.push(item);
        saveTable('wishlist', list);
        return { action: 'added', item };
      } else {
        list.splice(index, 1);
        saveTable('wishlist', list);
        return { action: 'removed' };
      }
    }
  },

  // --- PROFILES / USERS ---
  profiles: {
    list: () => loadTable('profiles'),
    get: (id) => loadTable('profiles').find(p => p.id === id),
    update: (id, data) => {
      const list = loadTable('profiles');
      const idx = list.findIndex(p => p.id === id);
      if (idx === -1) return null;
      list[idx] = { ...list[idx], ...data };
      saveTable('profiles', list);
      return list[idx];
    },
    toggleActive: (id) => {
      const list = loadTable('profiles');
      const idx = list.findIndex(p => p.id === id);
      if (idx === -1) return null;
      list[idx].is_active = !list[idx].is_active;
      saveTable('profiles', list);
      return list[idx];
    },
    create: (data) => {
      const list = loadTable('profiles');
      const newProfile = {
        ...data,
        id: generateId(),
        role: data.role || 'user',
        avatar_url: data.avatar_url || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop",
        is_active: true,
        created_at: new Date().toISOString()
      };
      list.push(newProfile);
      saveTable('profiles', list);
      return newProfile;
    }
  },

  // --- ADDRESSES ---
  addresses: {
    listByUser: (userId) => {
      const list = loadTable('addresses');
      return list.filter(a => a.user_id === userId);
    },
    save: (userId, data) => {
      const list = loadTable('addresses');
      
      // If setting this address as default, unset others for user
      if (data.is_default) {
        list.forEach(a => {
          if (a.user_id === userId) a.is_default = false;
        });
      }

      let address;
      if (data.id) {
        const idx = list.findIndex(a => a.id === data.id);
        if (idx !== -1) {
          list[idx] = { ...list[idx], ...data };
          address = list[idx];
        }
      } else {
        address = {
          ...data,
          id: generateId(),
          user_id: userId,
          created_at: new Date().toISOString()
        };
        list.push(address);
      }
      saveTable('addresses', list);
      return address;
    },
    delete: (id) => {
      const list = loadTable('addresses');
      const filtered = list.filter(a => a.id !== id);
      saveTable('addresses', filtered);
      return true;
    }
  },

  // --- BLOGS ---
  blogs: {
    list: () => loadTable('blogs'),
    get: (slug) => loadTable('blogs').find(b => b.slug === slug || b.id === slug)
  }
};
