'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ExternalLink, MessageCircle } from 'lucide-react';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReviewModal({ isOpen, onClose }: ReviewModalProps) {
  const [hoveredStar, setHoveredStar] = useState(0);
  const [selectedStar, setSelectedStar] = useState(0);
  const [showLowRatingMsg, setShowLowRatingMsg] = useState(false);

  const YELP_URL = 'https://www.yelp.com/biz/o-brien-flooring-easthampton';

  const handleStarClick = (rating: number) => {
    setSelectedStar(rating);
    setShowLowRatingMsg(false);

    if (rating >= 4) {
      // Short delay to show the filled stars, then redirect
      setTimeout(() => {
        window.open(YELP_URL, '_blank', 'noopener,noreferrer');
        handleClose();
      }, 600);
    } else {
      // Show a friendly message for lower ratings
      setShowLowRatingMsg(true);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setHoveredStar(0);
      setSelectedStar(0);
      setShowLowRatingMsg(false);
    }, 300);
  };

  const displayRating = hoveredStar || selectedStar;

  const ratingLabels = ['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-backdrop-layer">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="modal-overlay"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="modal-card review-modal-card"
          >
            <button onClick={handleClose} className="modal-close-btn" aria-label="Close">
              <X size={20} />
            </button>

            <div className="review-modal-content">
              <div className="review-modal-header">
                <p className="sub-heading">Share Your Experience</p>
                <h3 className="modal-title">
                  How Was Your <span className="serif-italic text-gold">Experience?</span>
                </h3>
                <p className="modal-subtitle">
                  Tap a star to rate your experience with O&apos;Brien&apos;s Flooring.
                </p>
              </div>

              {/* Interactive Stars */}
              <div className="review-modal-stars-container">
                <div className="review-modal-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      className={`review-modal-star-btn ${
                        star <= displayRating ? 'filled' : ''
                      } ${selectedStar >= 4 && star <= selectedStar ? 'success' : ''}`}
                      onMouseEnter={() => setHoveredStar(star)}
                      onMouseLeave={() => setHoveredStar(0)}
                      onClick={() => handleStarClick(star)}
                      aria-label={`Rate ${star} star${star !== 1 ? 's' : ''}`}
                    >
                      <Star
                        size={40}
                        className="review-modal-star-icon"
                      />
                    </button>
                  ))}
                </div>

                {/* Rating Label */}
                <AnimatePresence mode="wait">
                  {displayRating > 0 && (
                    <motion.p
                      key={displayRating}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.15 }}
                      className="review-rating-label"
                    >
                      {ratingLabels[displayRating]}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Redirect message for 4-5 stars */}
              <AnimatePresence>
                {selectedStar >= 4 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="review-redirect-msg"
                  >
                    <ExternalLink size={16} />
                    <span>Redirecting you to leave your review...</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Low rating message */}
              <AnimatePresence>
                {showLowRatingMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="review-low-rating-msg"
                  >
                    <MessageCircle size={20} className="low-rating-icon" />
                    <p className="low-rating-text">
                      We&apos;re sorry to hear that. We&apos;d love to make it right.
                    </p>
                    <p className="low-rating-subtext">
                      Please call us at <a href="tel:4135388830" className="consent-link">(413) 538-8830</a> so we can address your concerns directly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
