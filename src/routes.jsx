import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Layouts
import MainLayout from './components/layout/MainLayout';
import AdminLayout from './components/layout/AdminLayout';

// Client Pages
import Home from './pages/client/Home';
import Shop from './pages/client/Shop';
import ProductDetail from './pages/client/ProductDetail';
import Cart from './pages/client/Cart';
import Checkout from './pages/client/Checkout';
import Invoice from './pages/client/Invoice';
import FAQ from './pages/client/FAQ';
import Contact from './pages/client/Contact';
import BlogList from './pages/client/BlogList';
import BlogDetail from './pages/client/BlogDetail';

// Auth Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';

// User Dashboard
import UserDashboard from './pages/dashboard/UserDashboard';

// Admin Pages
import AdminOverview from './pages/admin/AdminOverview';
import AdminProducts from './pages/admin/AdminProducts';
import AdminCategories from './pages/admin/AdminCategories';
import AdminBrands from './pages/admin/AdminBrands';
import AdminUsers from './pages/admin/AdminUsers';
import AdminOrders from './pages/admin/AdminOrders';

// Protected Route components
const UserProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <LoadingSpinner />;
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const AdminProtectedRoute = ({ children }) => {
  const { user, profile, loading } = useAuth();
  if (loading) return <LoadingSpinner />;
  if (!user) return <Navigate to="/login" replace />;
  if (profile?.role !== 'admin') return <Navigate to="/" replace />;
  return children;
};

const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-bgLight">
    <div className="premium-spinner mb-4"></div>
    <p className="font-serif italic text-accent font-medium tracking-wide">Loading LensLux...</p>
  </div>
);

const AppRoutes = () => {
  return (
    <Routes>
      {/* Client Pages wrapped in Navbar/Footer Layout */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="product/:slug" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="contact" element={<Contact />} />
        <Route path="blog" element={<BlogList />} />
        <Route path="blog/:slug" element={<BlogDetail />} />
        
        {/* User Dashboard Protected */}
        <Route path="dashboard/*" element={
          <UserProtectedRoute>
            <UserDashboard />
          </UserProtectedRoute>
        } />
      </Route>

      {/* Auth Pages without standard footer/nav */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      
      {/* Checkout and Invoice pages (simplified elegant design) */}
      <Route path="/checkout" element={
        <UserProtectedRoute>
          <Checkout />
        </UserProtectedRoute>
      } />
      <Route path="/invoice/:orderNumber" element={
        <UserProtectedRoute>
          <Invoice />
        </UserProtectedRoute>
      } />

      {/* Admin Panel Protected */}
      <Route path="/admin" element={
        <AdminProtectedRoute>
          <AdminLayout />
        </AdminProtectedRoute>
      }>
        <Route index element={<AdminOverview />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="brands" element={<AdminBrands />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="orders" element={<AdminOrders />} />
      </Route>

      {/* Fallback to Home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
export { LoadingSpinner };
