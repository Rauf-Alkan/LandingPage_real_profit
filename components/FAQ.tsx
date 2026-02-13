
import React, { useState } from 'react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-200">
      <button 
        className="w-full py-6 flex justify-between items-center text-left hover:text-emerald-600 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-semibold text-slate-900">{question}</span>
        <svg 
          className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}>
        <p className="text-slate-600 leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "How is this different from Shopify analytics?",
      answer: "Shopify's native analytics focus on orders and revenue. They don't account for your COGS, marketing spend outside Shopify, and most importantly, they don't match data to when money actually hits your bank account (payouts)."
    },
    {
      question: "Does this replace my accounting software like Xero or QBO?",
      answer: "No, Real Profit is an operational dashboard. While your accountant uses Xero for tax and compliance, you use Real Profit to make day-to-day decisions on ad spend, inventory, and scaling."
    },
    {
      question: "How does payout-based calculation work?",
      answer: "We sync with your Shopify Payouts API. When Shopify generates a payout, we reconcile the associated orders, subtract the COGS and fees for those specific orders, and show you the actual net profit of that cash deposit."
    },
    {
      question: "Is my data secure?",
      answer: "Absolutely. We use industry-standard AES-256 encryption. We only request read-access to your Shopify data, and we never see or store your customers' credit card information."
    },
    {
      question: "Can I cancel anytime?",
      answer: "Yes. Real Profit is a month-to-month subscription with no long-term contracts. You can cancel with a single click inside your dashboard settings."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-600">Everything you need to know about Real Profit.</p>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
