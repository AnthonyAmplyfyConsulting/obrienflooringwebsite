'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Send, Check } from 'lucide-react';
import Link from 'next/link';

interface EstimateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EstimateModal({ isOpen, onClose }: EstimateModalProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    serviceNeeded: '',
    address: '',
    smsConsent: false,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: checked,
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required.';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else {
      const cleaned = formData.phone.replace(/\D/g, '');
      if (cleaned.length < 10) {
        newErrors.phone = 'Please enter a valid 10-digit phone number.';
      }
    }

    if (!formData.serviceNeeded) newErrors.serviceNeeded = 'Please select a service.';
    if (!formData.address.trim()) newErrors.address = 'Service address is required.';
    if (!formData.smsConsent) {
      newErrors.smsConsent = 'You must agree to receive text messages for phone verification.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to submit estimate request.');
      }

      setIsSubmitted(true);
      
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        serviceNeeded: '',
        address: '',
        smsConsent: false,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    onClose();
    // Reset submission states on close after animation completes
    setTimeout(() => {
      setIsSubmitted(false);
      setSubmitError(null);
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-backdrop-layer">
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="modal-overlay"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="modal-card"
          >
            {/* Close Button */}
            <button onClick={handleClose} className="modal-close-btn" aria-label="Close modal">
              <X size={20} />
            </button>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="modal-form">
                <div className="modal-header">
                  <p className="sub-heading">Tailored Craftsmanship</p>
                  <h3 className="modal-title">
                    Request an <span className="serif-italic text-gold">Estimate</span>
                  </h3>
                  <p className="modal-subtitle">
                    Provide your details below, and our master contractor will contact you to schedule an on-site consultation.
                  </p>
                </div>

                <div className="form-fields-grid">
                  {/* Name */}
                  <div className="form-group">
                    <label htmlFor="fullName" className="form-label">Full Name</label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Alexander O'Brien"
                      className={`form-input ${errors.fullName ? 'error' : ''}`}
                    />
                    {errors.fullName && <p className="form-error-msg">{errors.fullName}</p>}
                  </div>

                  {/* Email */}
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. alexander@example.com"
                      className={`form-input ${errors.email ? 'error' : ''}`}
                    />
                    {errors.email && <p className="form-error-msg">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. (413) 538-8830"
                      className={`form-input ${errors.phone ? 'error' : ''}`}
                    />
                    {errors.phone && <p className="form-error-msg">{errors.phone}</p>}
                  </div>

                  {/* Service Needed Dropdown */}
                  <div className="form-group">
                    <label htmlFor="serviceNeeded" className="form-label">Type of Service Needed</label>
                    <div className="select-wrapper">
                      <select
                        id="serviceNeeded"
                        name="serviceNeeded"
                        value={formData.serviceNeeded}
                        onChange={handleInputChange}
                        className={`form-input form-select ${errors.serviceNeeded ? 'error' : ''}`}
                      >
                        <option value="">Select a service...</option>
                        <option value="installation">Hardwood Floor Installation</option>
                        <option value="refinishing">Sanding & Refinishing</option>
                        <option value="repair">Repair & Restoration</option>
                        <option value="consultation">Custom Consultation</option>
                      </select>
                    </div>
                    {errors.serviceNeeded && <p className="form-error-msg">{errors.serviceNeeded}</p>}
                  </div>

                  {/* Address */}
                  <div className="form-group full-width">
                    <label htmlFor="address" className="form-label">Project Address</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="e.g. 123 Main St, Easthampton, MA 01027"
                      className={`form-input ${errors.address ? 'error' : ''}`}
                    />
                    {errors.address && <p className="form-error-msg">{errors.address}</p>}
                  </div>

                  {/* A2P 10DLC Consent Checkbox */}
                  <div className="form-group full-width sms-consent-container">
                    <label className="checkbox-label-wrapper">
                      <div className="checkbox-input-box">
                        <input
                          type="checkbox"
                          name="smsConsent"
                          checked={formData.smsConsent}
                          onChange={handleCheckboxChange}
                          className="hidden-checkbox"
                        />
                        <div className={`custom-checkbox ${formData.smsConsent ? 'checked' : ''} ${errors.smsConsent ? 'error' : ''}`}>
                          {formData.smsConsent && <Check size={12} className="check-icon" />}
                        </div>
                      </div>
                      <span className="checkbox-text">
                        I agree to receive SMS text messages from O&apos;Brien&apos;s Flooring for communication and phone verification processes. Message and data rates may apply. Replying STOP opts out of future messages. View our <Link href="/privacy" target="_blank" className="consent-link">Privacy Policy</Link> and <Link href="/terms" target="_blank" className="consent-link">Terms of Service</Link> for details.
                      </span>
                    </label>
                    {errors.smsConsent && <p className="form-error-msg">{errors.smsConsent}</p>}
                  </div>
                </div>

                {submitError && (
                  <p className="form-error-msg" style={{ marginBottom: '1.25rem', textAlign: 'center', fontSize: '0.9rem' }}>
                    {submitError}
                  </p>
                )}

                <button type="submit" disabled={isSubmitting} className="btn-primary form-submit-btn">
                  {isSubmitting ? (
                    <span className="spinner-loader" />
                  ) : (
                    <>
                      Submit Request
                      <Send size={14} style={{ marginLeft: '0.75rem' }} />
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Success Animation Screen */
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="modal-success-screen"
              >
                <CheckCircle size={64} className="success-icon" />
                <h3 className="success-title">Thank You</h3>
                <p className="success-message">
                  Your estimate request has been received. Our team will verify your phone number and reach out shortly to discuss your custom project.
                </p>
                <button onClick={handleClose} className="btn-primary success-close-btn">
                  Back to Website
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
