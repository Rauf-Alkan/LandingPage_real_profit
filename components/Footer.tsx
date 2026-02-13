
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Final CTA */}
        <div className="bg-emerald-600 rounded-3xl p-8 md:p-16 text-center mb-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500 rounded-full blur-3xl -ml-32 -mb-32"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Scale with confidence.</h2>
            <p className="text-xl text-emerald-100 mb-10 max-w-2xl mx-auto">
              Stop guessing and start knowing. Join 500+ Shopify operators who rely on Real Profit for their daily decision making.
            </p>
            <button className="bg-white text-emerald-600 px-10 py-5 rounded-2xl font-black text-xl hover:bg-slate-50 transition-all shadow-2xl">
              Start Your Free Trial Now
            </button>
            <p className="mt-6 text-emerald-100/70 text-sm font-medium">
              No credit card required • 14-day free trial • Cancel anytime
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-emerald-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg leading-none">$</span>
              </div>
              <span className="text-xl font-bold tracking-tight">Real Profit</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              The only payout-based profit dashboard built for serious Shopify operators. Scale with clarity.
            </p>
            <div className="flex space-x-4">
              {['Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                <a key={social} href="#" className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors">
                  <span className="sr-only">{social}</span>
                  <div className="w-4 h-4 bg-slate-400 rounded-sm"></div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#features" className="hover:text-emerald-500 transition-colors">Multi-Store Dashboard</a></li>
              <li><a href="#features" className="hover:text-emerald-500 transition-colors">Payout Sync</a></li>
              <li><a href="#features" className="hover:text-emerald-500 transition-colors">COGS Management</a></li>
              <li><a href="#pricing" className="hover:text-emerald-500 transition-colors">Pricing Plans</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Resources</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Operator Guides</a></li>
              <li><a href="#faq" className="hover:text-emerald-500 transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Data Processing</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs font-medium">
          <p>© 2024 Real Profit Inc. Built for operators who ship.</p>
          <p>Shopify profit tracking • Multi-store Shopify analytics • Payout-based profit • COGS tracking tool</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
