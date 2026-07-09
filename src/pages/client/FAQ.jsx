import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { faqs } from '../../db/seedData';

const FAQ = () => {
  const [faqItems, setFaqItems] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    setFaqItems(faqs);
  }, []);

  const toggleAccordion = (index) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-16 max-w-3xl space-y-12">
      
      <div className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-accent uppercase tracking-widest text-[10px] font-bold">Frequently Asked Questions</span>
        <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-primary">LensLux Help Desk</h1>
        <div className="w-12 h-[2px] bg-accent mx-auto mt-2"></div>
        <p className="text-xs text-mediumGray font-light">Find instant answers regarding shipping simulation, warranty policies, and sandbox modes.</p>
      </div>

      <div className="space-y-4">
        {faqItems.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              className="bg-white rounded-custom border border-lightGray/40 shadow-premium overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 hover:bg-bgLight/40 transition-colors"
              >
                <div className="flex items-center gap-3 text-sm font-semibold text-primary">
                  <HelpCircle size={18} className="text-accent flex-shrink-0" />
                  <span>{faq.question}</span>
                </div>
                {isOpen ? <ChevronUp size={16} className="text-accent" /> : <ChevronDown size={16} className="text-mediumGray" />}
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-1 text-xs text-mediumGray leading-relaxed font-light border-t border-lightGray/30 bg-bgLight/10 animate-fade-in">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default FAQ;
