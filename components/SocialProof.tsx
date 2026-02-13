
import React from 'react';

const SocialProof: React.FC = () => {
  const testimonials = [
    {
      name: "Mark J.",
      role: "Founder, Peak Performance",
      text: "Real Profit changed how we manage our cash flow. We finally know our real numbers after ad spend and shipping."
    },
    {
      name: "Sarah L.",
      role: "Operations Director, GlowUp",
      text: "Managing 4 stores in one dashboard is a lifesaver. No more switching Shopify logins to see how the day is going."
    },
    {
      name: "David K.",
      role: "Shopify Plus Merchant",
      text: "The payout-based tracking is the only thing that actually matches my bank account at the end of the month."
    }
  ];

  return (
    <section className="py-12 border-y border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-12 mb-12 opacity-50 grayscale">
          {['Shopify', 'Forbes', 'Business Insider', 'Entrepreneur', 'TC'].map((logo, idx) => (
            <span key={idx} className="text-xl font-black text-slate-400">{logo}</span>
          ))}
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-orange-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-600 mb-4 italic">"{t.text}"</p>
              <div>
                <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                <p className="text-slate-500 text-xs">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
