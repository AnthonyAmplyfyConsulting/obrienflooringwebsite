'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How long does dustless sanding and refinishing take?",
    answer: "Our wood floor sanding and refinishing process typically takes 3 to 5 days depending on the square footage, complexity of the area, and number of coating layers. We utilize advanced water-based finishes which cure rapidly, allowing for light foot traffic much sooner than traditional oil-based stains."
  },
  {
    question: "Is the wood sanding process completely dust-free?",
    answer: "Yes, we use a state-of-the-art dust-containment system. High-powered vacuums connect directly to our sanding equipment, capturing up to 99% of airborne dust particles. This protects your home's air quality, keeps your HVAC filters clean, and ensures a flawless finish free of embedded dust."
  },
  {
    question: "When can I walk on my newly finished hardwood floors?",
    answer: "With our premium water-based finishes, you can walk on the floors in socks after 4 to 6 hours. We recommend waiting 24 to 48 hours for normal traffic (and pets), and 72 hours before placing rugs or heavy furniture back in place. For oil-based finishes, light foot traffic should wait at least 24 hours."
  },
  {
    question: "Do you install new wood floors or only refinish existing ones?",
    answer: "We offer comprehensive hardwood flooring services. This includes complete new floor installations (both solid and engineered hardwood, pre-finished or site-finished), as well as dustless sanding, staining, refinishing, historic floor restoration, and structural repairs."
  },
  {
    question: "How do I maintain and clean my refinished hardwood floors?",
    answer: "Use a dry microfiber mop or soft-bristled broom daily to remove grit and dust. For damp cleaning, use a dedicated, pH-neutral hardwood floor cleaner (such as Bona) with a damp (not wet) microfiber pad. Avoid vinegar, ammonia, steam mops, or wet mopping, as excess water can warp wood."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Generate FAQ JSON-LD Schema for Chat Engine Optimization (GEO)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section className="faq-section" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container faq-container">
        <div className="faq-header">
          <p className="sub-heading">Common Queries</p>
          <h2 className="luxury-heading faq-title">
            Frequently Asked <span className="serif-italic">Questions</span>
          </h2>
          <p className="faq-subtitle">
            Answers to common questions about hardwood installation, dustless sanding, and refinishing.
          </p>
        </div>

        <div className="faq-accordion">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={`faq-item ${isOpen ? 'active' : ''}`}
              >
                <button 
                  onClick={() => toggleFAQ(index)}
                  className="faq-question-btn"
                  aria-expanded={isOpen}
                >
                  <span className="faq-question-text">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="faq-icon-wrapper"
                  >
                    <ChevronDown size={18} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="faq-answer-wrapper"
                    >
                      <div className="faq-answer-content">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
