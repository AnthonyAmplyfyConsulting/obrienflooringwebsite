'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="policy-page-wrapper">
      <header className="policy-header">
        <div className="policy-header-container">
          <Link href="/" className="back-btn">
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <div className="policy-logo">
            <Image 
              src="/obrien-logo.webp" 
              alt="O&apos;Brien&apos;s Flooring Logo" 
              width={140} 
              height={40}
              className="logo-img-policy"
            />
          </div>
        </div>
      </header>

      <main className="policy-content-container">
        <h1 className="policy-title">Privacy Policy</h1>
        <p className="policy-date">Effective Date: June 6, 2026</p>

        <section className="policy-section">
          <h2>Introduction</h2>
          <p>
            O&apos;Brien&apos;s Flooring (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) respects your privacy and is committed to protecting your personal data. This Privacy Policy describes how we collect, use, and protect the personal information you provide when you visit our website (obriensflooring.com) or submit requests through our forms.
          </p>
        </section>

        <section className="policy-section">
          <h2>Information We Collect</h2>
          <p>We collect personal information that you voluntarily provide when requesting an estimate or contacting us. This includes:</p>
          <ul>
            <li>Full Name</li>
            <li>Email Address</li>
            <li>Phone Number</li>
            <li>Project Address / Physical Location</li>
            <li>Type of Flooring Service Requested</li>
          </ul>
        </section>

        <section className="policy-section">
          <h2>How We Use Your Information</h2>
          <p>We use your personal information to:</p>
          <ul>
            <li>Provide you with estimated pricing and project timelines.</li>
            <li>Verify your contact information for safety and scheduling.</li>
            <li>Communicate with you regarding your scheduling, estimates, and project details.</li>
            <li>Provide customer support.</li>
          </ul>
        </section>

        <section className="policy-section highlights">
          <h2>SMS & Text Message Compliance (A2P 10DLC)</h2>
          <p>
            By checking the consent box on our estimate forms, or by sending text messages to our business number, you consent to receive SMS communications from O&apos;Brien&apos;s Flooring.
          </p>
          <p><strong>SMS Opt-In Consent:</strong></p>
          <ul>
            <li>We collect your phone number to communicate with you about your projects and perform phone verification for estimate requests.</li>
            <li>Text message frequency will vary depending on your project size, status, and communication needs.</li>
            <li>You may opt-out of receiving SMS messages from us at any time by replying <strong>STOP</strong> to any message we send. After you reply STOP, we will send one final confirmation message and then cease SMS communications.</li>
            <li>Message & data rates may apply depending on your mobile carrier plan.</li>
          </ul>
          <div className="compliance-box-alert">
            <p><strong>Sharing of Information & Consent:</strong></p>
            <p>
              O&apos;Brien&apos;s Flooring strictly protects client confidentiality. We do <strong>not</strong> share, rent, lease, sell, or disclose your telephone number, text message contents, or SMS consent data to any third party, affiliate, or partner for marketing, promotional, or other purposes. All customer data remains completely confidential.
            </p>
          </div>
        </section>

        <section className="policy-section">
          <h2>Data Security</h2>
          <p>
            We implement appropriate administrative, technical, and physical security measures to safeguard your personal information against unauthorized access, disclosure, alteration, or destruction. However, please note that no transmission of data over the internet or mobile networks can be guaranteed 100% secure.
          </p>
        </section>

        <section className="policy-section">
          <h2>Contact Us</h2>
          <p>If you have any questions about this Privacy Policy or our privacy practices, please contact us at:</p>
          <p className="contact-details-block">
            <strong>O&apos;Brien&apos;s Flooring</strong><br />
            Easthampton, MA<br />
            Phone: (413) 538-8830<br />
            Email: obriensflooring@gmail.com
          </p>
        </section>
      </main>

      <footer className="policy-footer">
        <div className="policy-footer-container">
          <p>&copy; 2026 O&apos;Brien&apos;s Flooring. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
