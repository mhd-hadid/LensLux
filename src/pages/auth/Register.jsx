import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, Lock, User, Phone, ArrowLeft, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (formData.password !== formData.confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await register(
        formData.email,
        formData.password,
        formData.fullName,
        formData.phone
      );

      if (res.success) {
        if (redirect === 'checkout') navigate('/checkout');
        else navigate('/');
      } else {
        setErrorMsg(res.error || "Failed to register.");
      }
    } catch (e) {
      setErrorMsg("An error occurred during registration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bgLight flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      
      <div className="max-w-md w-full space-y-8">
        
        <div className="text-center">
          <Link to="/login" className="inline-flex items-center gap-1 text-xs text-mediumGray hover:text-primary transition-colors uppercase tracking-wider mb-6 font-semibold">
            <ArrowLeft size={12} /> Back to Sign In
          </Link>
          <h2 className="font-serif text-4xl font-bold tracking-widest text-primary">LENS<span className="text-accent">LUX</span></h2>
          <p className="text-xs text-mediumGray font-light mt-1 font-sans">Capture Every Moment with Professional Quality.</p>
        </div>

        {/* Register Card */}
        <div className="bg-white p-8 rounded-custom border border-lightGray/40 shadow-premium space-y-6">
          
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-primary">Register Account</h3>
            <p className="text-xs text-mediumGray font-light">Create a simulated profile member account.</p>
          </div>
          
          <div className="w-8 h-[2px] bg-accent"></div>

          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded text-xs">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Full Name */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="e.g. Muhammad Fahmi"
                  className="w-full bg-bgLight border border-lightGray rounded-custom text-xs pl-9 pr-3 py-2.5 focus:outline-none focus:border-accent"
                />
                <User className="absolute left-3 top-3 text-mediumGray/60" size={14} />
              </div>
            </div>

            {/* Email Address */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Email address</label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. fahmi@lenslux.com"
                  className="w-full bg-bgLight border border-lightGray rounded-custom text-xs pl-9 pr-3 py-2.5 focus:outline-none focus:border-accent"
                />
                <Mail className="absolute left-3 top-3 text-mediumGray/60" size={14} />
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Phone Number</label>
              <div className="relative">
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="e.g. +62 898-7654-321"
                  className="w-full bg-bgLight border border-lightGray rounded-custom text-xs pl-9 pr-3 py-2.5 focus:outline-none focus:border-accent"
                />
                <Phone className="absolute left-3 top-3 text-mediumGray/60" size={14} />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Password</label>
              <div className="relative">
                <input
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full bg-bgLight border border-lightGray rounded-custom text-xs pl-9 pr-3 py-2.5 focus:outline-none focus:border-accent"
                />
                <Lock className="absolute left-3 top-3 text-mediumGray/60" size={14} />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Confirm Password</label>
              <div className="relative">
                <input
                  type="password"
                  name="confirmPassword"
                  required
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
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
              {loading ? <Loader2 className="animate-spin" size={14} /> : "Create Account"}
            </button>

          </form>

          <div className="text-center pt-2 text-xs font-light text-mediumGray">
            <span>Already have an account? </span>
            <Link to="/login" className="font-semibold text-accent hover:underline">Sign In here</Link>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Register;
