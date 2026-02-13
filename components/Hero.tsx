
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">Trusted by 500+ Shopify Operators</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
            Stop Guessing. <br className="hidden md:block" />
            <span className="text-emerald-600">Know Your Real Profit.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
            Revenue numbers lie. Real Profit calculates your net earnings based on actual Shopify payouts—not just store revenue—so you can scale with total clarity.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-16">
            <button className="w-full sm:w-auto px-8 py-4 bg-emerald-600 text-white font-bold rounded-xl text-lg hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200">
              Start Your 14-Day Free Trial
            </button>
            <a href="#pricing" className="w-full sm:w-auto px-8 py-4 bg-slate-50 text-slate-900 font-bold rounded-xl text-lg hover:bg-slate-100 transition-all border border-slate-200">
              View Pricing
            </a>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10"></div>
            <div className="rounded-2xl border border-slate-200 shadow-2xl overflow-hidden bg-slate-50">
              <img 
                src="https://picsum.photos/seed/dashboard/1200/800" 
                alt="Real Profit Dashboard Preview" 
                className="w-full h-auto opacity-90"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
