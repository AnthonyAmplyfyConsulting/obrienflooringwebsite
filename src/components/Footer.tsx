'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-section">
      <div className="container footer-grid">
        
        {/* Brand Column */}
        <div className="footer-brand-col">
          <div className="footer-logo" onClick={scrollToTop}>
            <Image 
              src="/obrien-logo.webp" 
              alt="O'Brien's Flooring Logo" 
              width={55} 
              height={55}
              className="logo-img-footer"
            />
          </div>
          <p className="footer-brand-desc">
            Exquisite hardwood floor installations, refinishing, and restorations. Serving Easthampton, MA and surrounding communities with premium craftsmanship since 2004.
          </p>
        </div>

        {/* Contact Column */}
        <div className="footer-contact-col">
          <h4 className="footer-title">Get In Touch</h4>
          <ul className="footer-contact-list">
            <li className="footer-contact-item">
              <Phone size={16} className="contact-icon text-gold" />
              <div>
                <span className="contact-label">Call or Text</span>
                <a href="tel:4135388830" className="contact-value">(413) 538-8830</a>
              </div>
            </li>
            <li className="footer-contact-item">
              <Mail size={16} className="contact-icon text-gold" />
              <div>
                <span className="contact-label">Email</span>
                <a href="mailto:obriensflooring@gmail.com" className="contact-value">obriensflooring@gmail.com</a>
              </div>
            </li>
            <li className="footer-contact-item">
              <MapPin size={16} className="contact-icon text-gold" />
              <div>
                <span className="contact-label">Service Area</span>
                <span className="contact-value">Easthampton, MA & Surrounding</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Legal & Compliance Column */}
        <div className="footer-legal-col">
          <h4 className="footer-title">Compliance & Policies</h4>
          <ul className="footer-links-list">
            <li>
              <Link href="/privacy" className="footer-link">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms" className="footer-link">Terms of Service</Link>
            </li>
          </ul>
          <div className="footer-compliance-box">
            <p className="compliance-disclaimer-text">
              <strong>A2P 10DLC Notice:</strong> By calling, texting, or submitting contact forms, you consent to receive SMS communications from O&apos;Brien&apos;s Flooring. Message frequency varies. Msg & data rates may apply. Reply STOP to opt-out. We do not sell or share your phone numbers or consent data with third parties for marketing purposes.
            </p>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom-bar">
        <div className="container footer-bottom-flex">
          <p className="copyright-text">
            &copy; {currentYear} O&apos;Brien&apos;s Flooring. All Rights Reserved.
          </p>
          <p className="author-text">
            Classic Luxury Hardwood Flooring.
          </p>
        </div>
      </div>
    </footer>
  );
}
