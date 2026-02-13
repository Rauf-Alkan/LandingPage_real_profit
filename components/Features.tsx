
import React from 'react';

const Features: React.FC = () => {
  const features = [
    {
      title: "Multi-Store Consolidation",
      description: "See your total portfolio performance or drill down into individual store metrics without switching tabs.",
      icon: "🏢"
    },
    {
      title: "Payout-Driven Logic",
      description: "We don't just calculate revenue minus costs. We track exactly when Shopify pays you to ensure your data matches your bank.",
      icon: "💸"
    },
    {
      title: "Effortless COGS Tracking",
      description: "Manage product costs at scale with bulk CSV uploads. No more manual entry for every SKU.",
      icon: "📦"
    },
    {
      title: "Clean Visual Reporting",
      description: "Built for founders, not accountants. Get the insights you need in seconds with zero fluff dashboards.",
      icon: "📊"
    },
    {
      title: "Automated Payout Sync",
      description: "No more downloading CSVs from Shopify. We pull payout data automatically to keep your dashboard real-time.",
      icon: "🔄"
    },
    {
      title: "Historical Tracking",
      description: "Compare performance across months and years to spot trends and seasonality in your net profit.",
      icon: "🕒"
    }
  ];

  return (
    <section id="features" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Built for operators who value clarity.</h2>
            <p className="text-xl text-slate-400">
              Real Profit gives you the data you need to make decisions, not just more charts to look at.
            </p>
          </div>
          <button className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-500 transition-all">
            See All Features
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="p-8 rounded-2xl bg-slate-800 border border-slate-700 hover:border-emerald-500/50 transition-all group">
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform inline-block">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
