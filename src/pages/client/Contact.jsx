import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-16 max-w-5xl space-y-12">
      
      <div className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-accent uppercase tracking-widest text-[10px] font-bold">Get In Touch</span>
        <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-primary">Contact LensLux Boutique</h1>
        <div className="w-12 h-[2px] bg-accent mx-auto mt-2"></div>
        <p className="text-xs text-mediumGray font-light">Have technical inquiries about full-frame mirrorless models? Drop us a line.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Boutique details cards */}
        <div className="space-y-6 lg:col-span-1">
          <div className="bg-primary text-white rounded-custom p-6 md:p-8 shadow-premium space-y-6 border border-white/5 relative overflow-hidden">
            
            <div className="space-y-1.5 z-10 relative">
              <h3 className="font-serif text-lg font-bold">HQ Office</h3>
              <p className="text-[10px] text-accent uppercase tracking-widest">Business hours: 09:00 - 18:00 WIB</p>
            </div>

            <div className="space-y-4 z-10 relative font-light text-xs text-white/70">
              <div className="flex gap-3 items-start">
                <MapPin size={16} className="text-accent flex-shrink-0 mt-0.5" />
                <p>Sudirman Central Business District (SCBD), Tower 3A Floor 12, Jakarta Selatan, 12190</p>
              </div>

              <div className="flex gap-3 items-center">
                <Phone size={16} className="text-accent flex-shrink-0" />
                <p>+62 21 555 9090</p>
              </div>

              <div className="flex gap-3 items-center">
                <Mail size={16} className="text-accent flex-shrink-0" />
                <p>support@lenslux.com</p>
              </div>
            </div>

            <div className="absolute top-0 right-0 w-44 h-44 bg-accent/5 rounded-full blur-2xl"></div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-6 md:p-8 rounded-custom border border-lightGray/40 shadow-premium lg:col-span-2">
          {submitted ? (
            <div className="text-center py-12 space-y-4 animate-fade-in">
              <CheckCircle className="text-green-500 mx-auto" size={44} />
              <h3 className="font-serif text-lg font-bold text-primary">Message Sent Successfully!</h3>
              <p className="text-xs text-mediumGray font-light max-w-sm mx-auto">
                Thank you for contacting LensLux. Our simulated customer relations desk will review details.
              </p>
              <button 
                onClick={() => setSubmitted(false)}
                className="bg-primary hover:bg-accent hover:text-primary text-white text-xs font-semibold px-6 py-2.5 rounded-custom uppercase tracking-wider transition-colors inline-block"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Your Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Subject Inquiry</label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-mediumGray">Message Details</label>
                <textarea
                  rows="4"
                  required
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Ask about cameras, lens recommendations, or stock availability..."
                  className="w-full bg-bgLight border border-lightGray rounded-custom text-xs px-3 py-2.5 focus:outline-none focus:border-accent resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-primary hover:bg-accent hover:text-primary text-white text-xs font-semibold px-6 py-3 rounded-custom uppercase tracking-wider transition-all duration-300 shadow-premium flex items-center justify-center gap-1.5"
              >
                Send Message <Send size={12} />
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
};

export default Contact;
