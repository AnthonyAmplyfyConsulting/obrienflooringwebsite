'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';

export default function TermsOfService() {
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
        <h1 className="policy-title">Terms of Service</h1>
        <p className="policy-date">Effective Date: June 6, 2026</p>

        <section className="policy-section">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using the O&apos;Brien&apos;s Flooring website (obriensflooring.com) or submitting request forms on this site, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not use our services or website.
          </p>
        </section>

        <section className="policy-section">
          <h2>2. Services & Estimate Requests</h2>
          <p>
            Our website allows users to request estimates for hardwood flooring installation, dustless sanding, refinishing, and custom repairs. 
          </p>
          <ul>
            <li>Requesting an estimate does not guarantee that a project will be accepted.</li>
            <li>All pricing provided on-site or via estimations is subject to written contract agreement.</li>
            <li>You agree to provide accurate and current contact and address information. Providing false or misleading information may result in cancellation of your estimate request.</li>
          </ul>
        </section>

        <section className="policy-section highlights">
          <h2>3. Mobile Terms & SMS Verification (A2P 10DLC)</h2>
          <p>
            When you provide your phone number and opt-in to SMS text messages, you agree to the following conditions:
          </p>
          <ul>
            <li><strong>SMS Consent:</strong> You authorize O&apos;Brien&apos;s Flooring to send text messages to the number provided. These messages may include verification codes, scheduling updates, project confirmations, and follow-ups.</li>
            <li><strong>Opt-Out:</strong> You can opt-out of text communications at any time. Simply text <strong>STOP</strong> to our number to opt-out. After opting out, you will receive one final text confirming your selection, and we will no longer text you unless you re-subscribe.</li>
            <li><strong>Support:</strong> For help, you can text <strong>HELP</strong> to our number, or contact us directly at (413) 538-8830 or obriensflooring@gmail.com.</li>
            <li><strong>Charges:</strong> Your mobile carrier&apos;s standard message and data rates may apply. O&apos;Brien&apos;s Flooring is not responsible for any mobile fees incurred.</li>
            <li><strong>Privacy Shield:</strong> Text messaging opt-in data and consent will not be shared or sold to third parties or affiliates for marketing or promotional purposes.</li>
          </ul>
        </section>

        <section className="policy-section">
          <h2>4. User Responsibilities</h2>
          <p>
            You agree to use this website only for lawful purposes. You shall not submit any content that is defamatory, offensive, fraudulent, or violates the intellectual property rights of others.
          </p>
        </section>

        <section className="policy-section">
          <h2>5. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, O&apos;Brien&apos;s Flooring and its affiliates shall not be liable for any direct, indirect, incidental, special, or consequential damages resulting from the use or inability to use this website, including but not limited to reliance on any information obtained from this site.
          </p>
        </section>

        <section className="policy-section">
          <h2>6. Changes to Terms</h2>
          <p>
            We reserve the right to modify these Terms of Service at any time. Any changes will be posted on this page with an updated effective date. Your continued use of the website or our services after updates are posted constitutes acceptance of the modified terms.
          </p>
        </section>

        <section className="policy-section">
          <h2>7. Contact Information</h2>
          <p>If you have questions or concerns regarding these Terms of Service, please contact us:</p>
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
