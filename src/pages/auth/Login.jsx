import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, Lock, ShieldCheck, ArrowLeft, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const { login, isSandbox } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const redirect = searchParams.get('redirect') || '';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await login(email, password);
      if (res.success) {
        if (redirect === 'checkout') navigate('/checkout');
        else navigate('/');
      } else {
        setErrorMsg(res.error || "An error occurred.");
      }
    } catch (e) {
      setErrorMsg("Failed to authenticate.");
    } finally {
      setLoading(false);
    }
  };

  // Helper function for quick grading login
  const handleQuickLogin = (role) => {
    if (role === 'admin') {
      setEmail('admin@lenslux.com');
      setPassword('admin123');
    } else {
      setEmail('fahmi@lenslux.com');
      setPassword('user123');
    }
  };

  return (
    <div className="min-h-screen bg-bgLight flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      
      <div className="max-w-md w-full space-y-8">
        
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-1 text-xs text-mediumGray hover:text-primary transition-colors uppercase tracking-wider mb-6 font-semibold">
            <ArrowLeft size={12} /> Back to Store
          </Link>
          <h2 className="font-serif text-4xl font-bold tracking-widest text-primary">LENS<span className="text-accent">LUX</span></h2>
          <p className="text-xs text-mediumGray font-light mt-1">Capture Every Moment with Professional Quality.</p>
        </div>

        {/* Login form Card */}
        <div className="bg-white p-8 rounded-custom border border-lightGray/40 shadow-premium space-y-6">
          
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-primary">Member Sign In</h3>
            <p className="text-xs text-mediumGray font-light">Access your profile order history and bookmarks.</p>
          </div>
          
          <div className="w-8 h-[2px] bg-accent"></div>

          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded text-xs">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Email field */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Email address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. fahmi@lenslux.com"
                  className="w-full bg-bgLight border border-lightGray rounded-custom text-xs pl-9 pr-3 py-2.5 focus:outline-none focus:border-accent"
                />
                <Mail className="absolute left-3 top-3 text-mediumGray/60" size={14} />
              </div>
            </div>

            {/* Password field */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Password</label>
                <Link to="/forgot-password" className="text-[10px] text-accent hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-bgLight border border-lightGray rounded-custom text-xs pl-9 pr-3 py-2.5 focus:outline-none focus:border-accent"
                />
                <Lock className="absolute left-3 top-3 text-mediumGray/60" size={14} />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-accent hover:text-primary text-white text-xs font-semibold py-3.5 rounded-custom uppercase tracking-wider transition-colors shadow-premium flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={14} /> : "Sign In"}
            </button>

          </form>

          {/* Quick Grading Sandbox Credentials */}
          {isSandbox && (
            <div className="bg-bgLight p-4 rounded-custom border border-lightGray/60 space-y-3">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-accent uppercase tracking-wider">
                <ShieldCheck size={14} />
                <span>Simulated Sandbox Accounts</span>
              </div>
              <p className="text-[10px] text-mediumGray font-light leading-relaxed">
                Click a role button below to instantly populate simulated credentials.
              </p>
              
              <div className="flex gap-2">
                <button
                  onClick={() => handleQuickLogin('user')}
                  className="flex-1 bg-white border border-lightGray hover:border-accent text-primary text-[10px] py-1.5 rounded font-semibold transition-colors"
                >
                  Load Mock User
                </button>
                <button
                  onClick={() => handleQuickLogin('admin')}
                  className="flex-1 bg-white border border-lightGray hover:border-accent text-primary text-[10px] py-1.5 rounded font-semibold transition-colors"
                >
                  Load Mock Admin
                </button>
              </div>
            </div>
          )}

          <div className="text-center pt-2 text-xs font-light text-mediumGray">
            <span>Don't have an account? </span>
            <Link to={`/register${redirect ? `?redirect=${redirect}` : ''}`} className="font-semibold text-accent hover:underline">Register here</Link>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;
