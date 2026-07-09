import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ForgotPassword = () => {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await resetPassword(email);
      if (res.success) {
        setSubmitted(true);
        setMessage("A simulated recovery link was dispatched. Check inbox for updates.");
      } else {
        alert(res.error || "Failed to process request.");
      }
    } catch (e) {
      alert("An error occurred.");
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
          <p className="text-xs text-mediumGray font-light mt-1">Capture Every Moment with Professional Quality.</p>
        </div>

        {/* Form Card */}
        <div className="bg-white p-8 rounded-custom border border-lightGray/40 shadow-premium space-y-6">
          
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-primary">Recover Password</h3>
            <p className="text-xs text-mediumGray font-light">Input your verified email to receive a simulated recovery token link.</p>
          </div>
          
          <div className="w-8 h-[2px] bg-accent"></div>

          {submitted ? (
            <div className="text-center py-6 space-y-4 animate-fade-in">
              <CheckCircle className="text-green-500 mx-auto" size={40} />
              <p className="text-xs text-mediumGray leading-relaxed font-light">{message}</p>
              <Link 
                to="/login"
                className="w-full bg-primary hover:bg-accent hover:text-primary text-white text-xs font-semibold py-3.5 rounded-custom uppercase tracking-wider transition-colors inline-block text-center shadow-premium"
              >
                Return to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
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

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-accent hover:text-primary text-white text-xs font-semibold py-3.5 rounded-custom uppercase tracking-wider transition-colors shadow-premium flex items-center justify-center"
              >
                {loading ? "Sending..." : "Recover Account"}
              </button>

            </form>
          )}

        </div>

      </div>

    </div>
  );
};

export default ForgotPassword;
