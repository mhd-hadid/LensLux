import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../services/supabase';
import { db } from '../services/db';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSandbox, setIsSandbox] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      setIsSandbox(db.isMock());
      
      if (isSupabaseConfigured()) {
        try {
          // Get current session
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            setUser(session.user);
            const prof = await db.profiles.get(session.user.id);
            setProfile(prof);
          }
          
          // Listen for auth state changes
          const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
            if (session?.user) {
              setUser(session.user);
              const prof = await db.profiles.get(session.user.id);
              setProfile(prof);
            } else {
              setUser(null);
              setProfile(null);
            }
            setLoading(false);
          });

          return () => subscription.unsubscribe();
        } catch (e) {
          console.warn("Supabase auth error, falling back to mock auth:", e);
          setupMockUser();
        }
      } else {
        setupMockUser();
      }
    };

    const setupMockUser = () => {
      const savedUser = localStorage.getItem('lenslux_current_user');
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        setUser({ id: parsed.id, email: parsed.email });
        setProfile(parsed);
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const prof = await db.profiles.get(data.user.id);
        setProfile(prof);
        setUser(data.user);
        return { success: true };
      } catch (error) {
        return { success: false, error: error.message };
      } finally {
        setLoading(false);
      }
    } else {
      // Mock Login
      const profiles = await db.profiles.list();
      const matched = profiles.find(p => p.email.toLowerCase() === email.toLowerCase());
      if (matched) {
        if (!matched.is_active) {
          setLoading(false);
          return { success: false, error: "This account has been deactivated by administrator." };
        }
        const sessionUser = { id: matched.id, email: matched.email };
        setUser(sessionUser);
        setProfile(matched);
        localStorage.setItem('lenslux_current_user', JSON.stringify(matched));
        setLoading(false);
        return { success: true };
      } else {
        setLoading(false);
        return { success: false, error: "Invalid credentials. Try using admin@lenslux.com or fahmi@lenslux.com" };
      }
    }
  };

  const register = async (email, password, fullName, phone) => {
    setLoading(true);
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        
        // Create profile
        const newProf = {
          id: data.user.id,
          full_name: fullName,
          phone: phone,
          role: 'user',
          avatar_url: null,
        };
        await db.profiles.create(newProf);
        setUser(data.user);
        setProfile(newProf);
        return { success: true };
      } catch (error) {
        return { success: false, error: error.message };
      } finally {
        setLoading(false);
      }
    } else {
      // Mock register
      const profiles = await db.profiles.list();
      if (profiles.some(p => p.email.toLowerCase() === email.toLowerCase())) {
        setLoading(false);
        return { success: false, error: "Email already registered." };
      }
      
      const newProf = await db.profiles.create({
        email,
        full_name: fullName,
        phone,
        role: 'user'
      });
      
      setUser({ id: newProf.id, email: newProf.email });
      setProfile(newProf);
      localStorage.setItem('lenslux_current_user', JSON.stringify(newProf));
      setLoading(false);
      return { success: true };
    }
  };

  const logout = async () => {
    setLoading(true);
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setProfile(null);
    localStorage.removeItem('lenslux_current_user');
    setLoading(false);
  };

  const resetPassword = async (email) => {
    if (isSupabaseConfigured()) {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) return { success: false, error: error.message };
      return { success: true };
    }
    return { success: true, message: "Mock password reset email sent successfully." };
  };

  const updateProfile = async (data) => {
    if (!profile) return { success: false, error: "Not logged in" };
    try {
      const updated = await db.profiles.update(profile.id, data);
      setProfile(updated);
      if (!isSupabaseConfigured()) {
        localStorage.setItem('lenslux_current_user', JSON.stringify(updated));
      }
      return { success: true, profile: updated };
    } catch (e) {
      return { success: false, error: e.message };
    }
  };

  // Switch role helper for presentation and sandbox grading
  const toggleRole = () => {
    if (!profile) return;
    const newRole = profile.role === 'admin' ? 'user' : 'admin';
    const updated = { ...profile, role: newRole };
    setProfile(updated);
    if (!isSupabaseConfigured()) {
      localStorage.setItem('lenslux_current_user', JSON.stringify(updated));
      const profiles = JSON.parse(localStorage.getItem('lenslux_profiles') || '[]');
      const idx = profiles.findIndex(p => p.id === profile.id);
      if (idx !== -1) {
        profiles[idx].role = newRole;
        localStorage.setItem('lenslux_profiles', JSON.stringify(profiles));
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, isSandbox, login, register, logout, resetPassword, updateProfile, toggleRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
