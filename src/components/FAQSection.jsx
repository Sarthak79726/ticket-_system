import React, { useState } from 'react';
import { faqCategories } from '../data/faqData';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState('0-0');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleFAQ = (catIdx, faqIdx) => {
    const key = `${catIdx}-${faqIdx}`;
    setOpenIdx(openIdx === key ? null : key);
  };

  return (
    <section id="faqs" className="section-padding bg-slate-50 relative">
      <div className="space-y-10 max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 saffron-badge text-xs uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-slate-600 text-sm">
            Everything you need to know about booking, slot timings, venue facilities, and cancellation policy.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search FAQs (e.g. refund, laser show, parking, timings)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-slate-300 rounded-xl pl-12 pr-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-orange-500 shadow-sm"
          />
        </div>

        {/* Accordion Categories */}
        <div className="space-y-8">
          {faqCategories.map((cat, catIdx) => {
            const filteredFaqs = cat.faqs.filter(
              (f) => f.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
                     f.a.toLowerCase().includes(searchQuery.toLowerCase())
            );

            if (filteredFaqs.length === 0) return null;

            return (
              <div key={catIdx} className="space-y-3">
                <h3 className="text-base font-bold text-orange-700 uppercase tracking-wider flex items-center gap-2 border-b border-orange-200 pb-2">
                  <span>{cat.category}</span>
                </h3>

                <div className="space-y-3">
                  {filteredFaqs.map((faq, faqIdx) => {
                    const key = `${catIdx}-${faqIdx}`;
                    const isOpen = openIdx === key;

                    return (
                      <div
                        key={faqIdx}
                        className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden transition-all"
                      >
                        <button
                          onClick={() => toggleFAQ(catIdx, faqIdx)}
                          className="w-full p-4 text-left font-bold text-slate-900 text-sm md:text-base flex items-center justify-between gap-4 hover:text-orange-600 transition-colors"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-orange-600' : ''
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="px-4 pb-4 pt-1 text-slate-600 text-xs md:text-sm leading-relaxed border-t border-slate-100 bg-slate-50/50">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
