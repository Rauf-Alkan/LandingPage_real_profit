
import React from 'react';

const Comparison: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Real Profit vs. The Alternatives</h2>
          <p className="text-slate-600">Why spreadsheets and generic dashboards fail serious operators.</p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-5 text-sm font-bold text-slate-400 uppercase tracking-wider">Feature</th>
                <th className="px-6 py-5 text-sm font-bold text-slate-900 uppercase tracking-wider bg-emerald-50/50">Real Profit</th>
                <th className="px-6 py-5 text-sm font-bold text-slate-400 uppercase tracking-wider">Spreadsheets</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                ["Data Accuracy", "Matched to actual Payouts", "Estimated Revenue"],
                ["Multi-Store", "Native Portfolio view", "Manual copying/pasting"],
                ["Setup Time", "Under 5 minutes", "Hours of formula building"],
                ["Maintenance", "Automated daily sync", "Manual manual manual"],
                ["Security", "Enterprise-grade encryption", "Vulnerable to share links"],
                ["Scalability", "Handles unlimited stores", "Breaks after 1,000 rows"]
              ].map((row, idx) => (
                <tr key={idx}>
                  <td className="px-6 py-5 text-slate-900 font-medium">{row[0]}</td>
                  <td className="px-6 py-5 text-emerald-700 font-bold bg-emerald-50/20">{row[1]}</td>
                  <td className="px-6 py-5 text-slate-500">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
