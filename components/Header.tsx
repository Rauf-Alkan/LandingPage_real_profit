
import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-emerald-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-lg leading-none">$</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Real Profit</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#problem" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">The Problem</a>
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Features</a>
            <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">Pricing</a>
            <a href="#faq" className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors">FAQs</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Login</button>
            <button className="bg-emerald-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors shadow-sm">
              Start Free Trial
            </button>
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-4 py-4 space-y-4">
          <a href="#problem" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-600">The Problem</a>
          <a href="#features" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-600">Features</a>
          <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-600">Pricing</a>
          <a href="#faq" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-600">FAQs</a>
          <div className="pt-4 flex flex-col space-y-3">
            <button className="w-full text-center py-2.5 text-slate-600 font-medium">Login</button>
            <button className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold">Start Free Trial</button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
