'use client';

import React, { useState } from 'react';
import { Star, Quote } from 'lucide-react';
import ReviewModal from './ReviewModal';

export default function ReviewSection() {
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  return (
    <>
      <section className="review-section">
        <div className="container">
          <div className="review-header">
            <p className="sub-heading">Client Testimonial</p>
            <h2 className="luxury-heading review-section-title">
              What Our Clients <span className="serif-italic">Say</span>
            </h2>
          </div>

          <div className="review-card">
            <div className="review-card-inner">
              {/* Quote Icon */}
              <div className="review-quote-icon">
                <Quote size={40} />
              </div>

              {/* Stars */}
              <div className="review-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={22} className="review-star filled" />
                ))}
              </div>

              {/* Review Text */}
              <blockquote className="review-text">
                &ldquo;I cannot say enough wonderful things about this company. We had them come to sand and refinish our wood floors and stairs. Not only are the floors beautiful but when they showed up a pipe had burst and they immediately took care of doing everything possible to save our house. They went above and beyond more than any company has ever done.&rdquo;
              </blockquote>

              {/* Reviewer */}
              <div className="review-author">
                <div className="review-author-avatar">
                  <span>R</span>
                </div>
                <div className="review-author-info">
                  <p className="review-author-name">Rebecca P.</p>
                  <p className="review-author-source">
                    <Star size={12} className="review-star-mini filled" />
                    Google Review
                  </p>
                </div>
              </div>

              {/* Decorative Corner Accents */}
              <div className="review-corner review-corner-tl" />
              <div className="review-corner review-corner-br" />
            </div>
          </div>

          {/* Leave a Review Button */}
          <div className="review-cta-wrapper">
            <button
              onClick={() => setIsReviewModalOpen(true)}
              className="btn-outline review-cta-btn"
            >
              <Star size={16} style={{ marginRight: '0.75rem' }} />
              Leave a Review
            </button>
          </div>
        </div>
      </section>

      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
      />
    </>
  );
}
