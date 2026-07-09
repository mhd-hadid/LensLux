import { supabase, isSupabaseConfigured } from './supabase';
import { localDb } from './localDb';

// Central service dispatcher that decides whether to read/write to Supabase
// or fall back to localDb (localStorage engine)

export const db = {
  isMock: () => !isSupabaseConfigured(),

  products: {
    list: async () => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase
            .from('products')
            .select(`
              *,
              category:categories(*),
              brand:brands(*)
            `)
            .order('created_at', { ascending: false });
          if (error) throw error;
          return data;
        } catch (e) {
          console.warn("Supabase fetch failed, falling back to localDb. Error:", e);
          return localDb.products.list();
        }
      }
      return localDb.products.list();
    },

    get: async (idOrSlug) => {
      if (isSupabaseConfigured()) {
        try {
          // Check if UUID or slug
          const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrSlug);
          const field = isUuid ? 'id' : 'slug';
          const { data, error } = await supabase
            .from('products')
            .select(`
              *,
              category:categories(*),
              brand:brands(*)
            `)
            .eq(field, idOrSlug)
            .single();
          if (error) throw error;
          return data;
        } catch (e) {
          console.warn("Supabase fetch failed, falling back to localDb. Error:", e);
          return localDb.products.get(idOrSlug);
        }
      }
      return localDb.products.get(idOrSlug);
    },

    create: async (productData) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase
            .from('products')
            .insert([productData])
            .select()
            .single();
          if (error) throw error;
          return data;
        } catch (e) {
          console.error("Supabase insert failed", e);
          return localDb.products.create(productData);
        }
      }
      return localDb.products.create(productData);
    },

    update: async (id, productData) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase
            .from('products')
            .update(productData)
            .eq('id', id)
            .select()
            .single();
          if (error) throw error;
          return data;
        } catch (e) {
          console.error("Supabase update failed", e);
          return localDb.products.update(id, productData);
        }
      }
      return localDb.products.update(id, productData);
    },

    delete: async (id) => {
      if (isSupabaseConfigured()) {
        try {
          const { error } = await supabase
            .from('products')
            .delete()
            .eq('id', id);
          if (error) throw error;
          return true;
        } catch (e) {
          console.error("Supabase delete failed", e);
          return localDb.products.delete(id);
        }
      }
      return localDb.products.delete(id);
    }
  },

  categories: {
    list: async () => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase
            .from('categories')
            .select('*')
            .order('name');
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.categories.list();
        }
      }
      return localDb.categories.list();
    },
    create: async (catData) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase.from('categories').insert([catData]).select().single();
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.categories.create(catData);
        }
      }
      return localDb.categories.create(catData);
    },
    update: async (id, catData) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase.from('categories').update(catData).eq('id', id).select().single();
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.categories.update(id, catData);
        }
      }
      return localDb.categories.update(id, catData);
    },
    delete: async (id) => {
      if (isSupabaseConfigured()) {
        try {
          const { error } = await supabase.from('categories').delete().eq('id', id);
          if (error) throw error;
          return true;
        } catch (e) {
          return localDb.categories.delete(id);
        }
      }
      return localDb.categories.delete(id);
    }
  },

  brands: {
    list: async () => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase
            .from('brands')
            .select('*')
            .order('name');
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.brands.list();
        }
      }
      return localDb.brands.list();
    },
    create: async (brandData) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase.from('brands').insert([brandData]).select().single();
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.brands.create(brandData);
        }
      }
      return localDb.brands.create(brandData);
    },
    update: async (id, brandData) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase.from('brands').update(brandData).eq('id', id).select().single();
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.brands.update(id, brandData);
        }
      }
      return localDb.brands.update(id, brandData);
    },
    delete: async (id) => {
      if (isSupabaseConfigured()) {
        try {
          const { error } = await supabase.from('brands').delete().eq('id', id);
          if (error) throw error;
          return true;
        } catch (e) {
          return localDb.brands.delete(id);
        }
      }
      return localDb.brands.delete(id);
    }
  },

  reviews: {
    listForProduct: async (productId) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase
            .from('reviews')
            .select('*')
            .eq('product_id', productId)
            .order('created_at', { ascending: false });
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.reviews.listForProduct(productId);
        }
      }
      return localDb.reviews.listForProduct(productId);
    },
    create: async (reviewData) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase.from('reviews').insert([reviewData]).select().single();
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.reviews.create(reviewData);
        }
      }
      return localDb.reviews.create(reviewData);
    }
  },

  orders: {
    list: async () => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.orders.list();
        }
      }
      return localDb.orders.list();
    },
    listByUser: async (userId) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase
            .from('orders')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.orders.listByUser(userId);
        }
      }
      return localDb.orders.listByUser(userId);
    },
    get: async (idOrNumber) => {
      if (isSupabaseConfigured()) {
        try {
          const field = idOrNumber.startsWith('LL-') ? 'order_number' : 'id';
          const { data, error } = await supabase.from('orders').select('*').eq(field, idOrNumber).single();
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.orders.get(idOrNumber);
        }
      }
      return localDb.orders.get(idOrNumber);
    },
    create: async (orderData) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase.from('orders').insert([orderData]).select().single();
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.orders.create(orderData);
        }
      }
      return localDb.orders.create(orderData);
    },
    updateStatus: async (id, status) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase.from('orders').update({ order_status: status }).eq('id', id).select().single();
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.orders.updateStatus(id, status);
        }
      }
      return localDb.orders.updateStatus(id, status);
    }
  },

  wishlist: {
    list: async (userId) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase.from('wishlist').select('*, product:products(*)').eq('user_id', userId);
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.wishlist.list(userId);
        }
      }
      return localDb.wishlist.list(userId);
    },
    toggle: async (userId, productId) => {
      if (isSupabaseConfigured()) {
        try {
          // Check existence first
          const { data: existing } = await supabase.from('wishlist').select('*').eq('user_id', userId).eq('product_id', productId).maybeSingle();
          if (existing) {
            await supabase.from('wishlist').delete().eq('id', existing.id);
            return { action: 'removed' };
          } else {
            const { data } = await supabase.from('wishlist').insert([{ user_id: userId, product_id: productId }]).select().single();
            return { action: 'added', item: data };
          }
        } catch (e) {
          return localDb.wishlist.toggle(userId, productId);
        }
      }
      return localDb.wishlist.toggle(userId, productId);
    }
  },

  profiles: {
    list: async () => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase.from('profiles').select('*');
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.profiles.list();
        }
      }
      return localDb.profiles.list();
    },
    get: async (id) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase.from('profiles').select('*').eq('id', id).single();
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.profiles.get(id);
        }
      }
      return localDb.profiles.get(id);
    },
    update: async (id, profileData) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase.from('profiles').update(profileData).eq('id', id).select().single();
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.profiles.update(id, profileData);
        }
      }
      return localDb.profiles.update(id, profileData);
    },
    toggleActive: async (id) => {
      if (isSupabaseConfigured()) {
        try {
          // In real Supabase, role or active statuses are handled via profile fields
          const current = await db.profiles.get(id);
          const { data, error } = await supabase.from('profiles').update({ is_active: !current.is_active }).eq('id', id).select().single();
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.profiles.toggleActive(id);
        }
      }
      return localDb.profiles.toggleActive(id);
    },
    create: async (profileData) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase.from('profiles').insert([profileData]).select().single();
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.profiles.create(profileData);
        }
      }
      return localDb.profiles.create(profileData);
    }
  },

  addresses: {
    listByUser: async (userId) => {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase.from('addresses').select('*').eq('user_id', userId).order('is_default', { ascending: false });
          if (error) throw error;
          return data;
        } catch (e) {
          return localDb.addresses.listByUser(userId);
        }
      }
      return localDb.addresses.listByUser(userId);
    },
    save: async (userId, addressData) => {
      if (isSupabaseConfigured()) {
        try {
          if (addressData.is_default) {
            await supabase.from('addresses').update({ is_default: false }).eq('user_id', userId);
          }
          if (addressData.id) {
            const { data, error } = await supabase.from('addresses').update(addressData).eq('id', addressData.id).select().single();
            if (error) throw error;
            return data;
          } else {
            const { data, error } = await supabase.from('addresses').insert([{ ...addressData, user_id: userId }]).select().single();
            if (error) throw error;
            return data;
          }
        } catch (e) {
          return localDb.addresses.save(userId, addressData);
        }
      }
      return localDb.addresses.save(userId, addressData);
    },
    delete: async (id) => {
      if (isSupabaseConfigured()) {
        try {
          const { error } = await supabase.from('addresses').delete().eq('id', id);
          if (error) throw error;
          return true;
        } catch (e) {
          return localDb.addresses.delete(id);
        }
      }
      return localDb.addresses.delete(id);
    }
  },

  blogs: {
    list: async () => {
      return localDb.blogs.list();
    },
    get: async (slug) => {
      return localDb.blogs.get(slug);
    }
  }
};
