'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  onOpenEstimate: () => void;
}

interface ServiceData {
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  image: string;
  features: string[];
}

const services: ServiceData[] = [
  {
    title: "Hardwood Installation",
    subtitle: "Service 01",
    tagline: "Flawless layouts, tailored to your architectural style.",
    description: "Whether you select classic solid oak, pre-finished planks, or engineered wood, we deliver precise layouts, seamless edge trims, and robust installation. We handle everything from subfloor preparation and wood acclimation to dustless wood cuts and transition details.",
    image: "/images/installation.webp",
    features: [
      "Custom Herringbone & Custom Borders",
      "Subfloor Acclimation & Prep",
      "Eco-Friendly Adhesives & Fasteners",
      "Solid & Engineered Wood Specialties"
    ]
  },
  {
    title: "Sanding & Refinishing",
    subtitle: "Service 02",
    tagline: "Dustless restoration that reveals the wood's true character.",
    description: "Bring your worn, scratched floors back to life with our state-of-the-art dustless sanding system. We sand away years of wear without leaving a layer of dust in your home. Choose from customized stains and premium, commercial-grade finishes to protect your flooring for decades.",
    image: "/images/refinishing.webp",
    features: [
      "99.8% Dust-Free Sanding System",
      "Custom Color Stain Matching",
      "Commercial Durability Sealer",
      "Matte, Satin, or High-Gloss Options"
    ]
  },
  {
    title: "Repair & Restoration",
    subtitle: "Service 03",
    tagline: "Preserving history, board by board, with seamless integration.",
    description: "Water damage, pet stains, or warped boards do not require complete replacement. We perform surgical-level plank replacements, match the species, grain pattern, and age of your original wood, and restore historical flooring to its peak beauty.",
    image: "/images/repair.webp",
    features: [
      "Individual Board Replacements",
      "Historical Match & Sourcing",
      "Structural Board Stabilization",
      "Water & Stain Spot Restoration"
    ]
  }
];

export default function ServicesSection({ onOpenEstimate }: ServicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentService = services[activeIndex];

  return (
    <section id="services" className="services-section">
      <div className="container">

        {/* Section Header */}
        <div className="services-header">
          <p className="sub-heading">What We Do</p>
          <h2 className="luxury-heading services-section-title">
            Our <span className="serif-italic">Services</span>
          </h2>
        </div>

        {/* Tab Buttons */}
        <div className="services-tab-bar">
          {services.map((service, index) => (
            <button
              key={index}
              className={`service-tab-btn ${index === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              <span className="tab-number">{service.subtitle.split(' ')[1]}</span>
              <span className="tab-label">{service.title}</span>
              {index === activeIndex && (
                <motion.div
                  className="tab-active-indicator"
                  layoutId="activeTab"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="services-content-grid">

          {/* Left: Text Content */}
          <div className="services-text-column">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
              >
                <p className="sub-heading service-step-num">{currentService.subtitle}</p>
                <h3 className="service-main-title">
                  {currentService.title}
                </h3>
                <p className="service-tagline">{currentService.tagline}</p>
                <p className="service-desc">{currentService.description}</p>
                
                <ul className="service-feature-list">
                  {currentService.features.map((feature, i) => (
                    <li key={i} className="service-feature-item">
                      <Check size={16} className="feature-icon" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button onClick={onOpenEstimate} className="btn-primary service-cta">
                  Request an Estimate
                  <ArrowRight size={16} style={{ marginLeft: '0.75rem' }} />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Image */}
          <div className="services-image-column">
            <div className="services-image-frame">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  className="services-image-wrapper"
                >
                  <Image
                    src={currentService.image}
                    alt={currentService.title}
                    fill
                    className="service-img"
                    sizes="(max-width: 768px) 100vw, 45vw"
                    priority
                  />
                  <div className="service-image-gold-overlay" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
