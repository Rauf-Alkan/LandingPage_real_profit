
import React from 'react';

const Problem: React.FC = () => {
  return (
    <section id="problem" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Revenue dashboards are a trap for serious operators.
            </h2>
            <div className="space-y-6 text-lg text-slate-600">
              <p>
                Seeing a high number in your Shopify dashboard feels great, but it's rarely the amount that actually hits your bank account.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 mt-1 font-bold">✕</span>
                  <span>Payout timing creates a constant lag in cash flow visibility.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 mt-1 font-bold">✕</span>
                  <span>Processing fees and refunds are often hidden in high-level views.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 mt-1 font-bold">✕</span>
                  <span>Spreadsheets break as soon as you add a second or third store.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 mt-1 font-bold">✕</span>
                  <span>COGS tracking is manual, messy, and usually outdated.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
            <div className="mb-8">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 text-center">Typical "Vanity" Reporting</h3>
              <div className="flex justify-between items-end gap-4 h-40">
                <div className="flex-1 bg-emerald-100 rounded-t-lg relative group">
                  <div className="absolute inset-x-0 bottom-full mb-2 text-center text-xs font-bold text-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity">$124,000</div>
                  <div className="w-full h-[100%] bg-emerald-500 rounded-t-lg"></div>
                  <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-500">Revenue</span>
                </div>
                <div className="flex-1 bg-red-100 rounded-t-lg relative group">
                   <div className="absolute inset-x-0 bottom-full mb-2 text-center text-xs font-bold text-red-700 opacity-0 group-hover:opacity-100 transition-opacity">$82,000</div>
                  <div className="w-full h-[65%] bg-red-400 rounded-t-lg"></div>
                   <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-500">Ad Spend</span>
                </div>
                <div className="flex-1 bg-orange-100 rounded-t-lg relative group">
                   <div className="absolute inset-x-0 bottom-full mb-2 text-center text-xs font-bold text-orange-700 opacity-0 group-hover:opacity-100 transition-opacity">$31,000</div>
                  <div className="w-full h-[25%] bg-orange-400 rounded-t-lg"></div>
                   <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-500">COGS</span>
                </div>
                <div className="flex-1 bg-slate-100 rounded-t-lg relative group">
                  <div className="w-full h-[10%] bg-emerald-600 rounded-t-lg"></div>
                  <div className="absolute inset-x-0 bottom-full mb-2 text-center text-xs font-bold text-emerald-800 animate-pulse">?</div>
                  <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-900">Real Profit</span>
                </div>
              </div>
            </div>
            <p className="text-center text-slate-500 text-sm italic">
              "We were doing $100k months but couldn't figure out why our bank account wasn't growing. Real Profit showed us the leaks."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
