
import React from 'react';

const Solution: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Connect Your Stores",
      description: "One-click Shopify integration. Securely sync one or dozens of stores in seconds."
    },
    {
      number: "02",
      title: "Bulk Upload COGS",
      description: "Import your product costs via CSV. Our system maps them automatically to your variants."
    },
    {
      number: "03",
      title: "Watch the Payouts",
      description: "We match sales to actual Shopify payouts, giving you the only profit number that matters."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How it works</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A simple, payout-driven approach to ecommerce accounting built specifically for operators.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="text-6xl font-black text-slate-50 absolute -top-8 -left-4 z-0 group-hover:text-emerald-50 transition-colors">
                {step.number}
              </div>
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solution;
