'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

interface HeroSectionProps {
  onOpenEstimate: () => void;
}

export default function HeroSection({ onOpenEstimate }: HeroSectionProps) {
  // Animation variants for luxury fade-in sequence
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  const handleScrollDown = () => {
    const nextSection = document.getElementById('services');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      {/* Background Video */}
      <div className="hero-video-container">
        <video
          className="hero-video"
          src="/obrien-hero.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="hero-overlay" />
      </div>

      {/* Hero Content */}
      <div className="hero-content">
        <motion.div
          className="container"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p className="sub-heading hero-subtitle" variants={itemVariants}>
            Established 2004
          </motion.p>
          
          <motion.h1 className="luxury-heading hero-title" variants={itemVariants}>
            Beautiful Hardwood Floors,<br />
            <span className="serif-italic">Built to Last.</span>
          </motion.h1>
          
          <motion.p className="hero-description" variants={itemVariants}>
            Exceptional craftsmanship in dustless sanding, refinishing, installation, and custom repairs. Bring the timeless luxury of solid wood to your home.
          </motion.p>
          
          <motion.div className="hero-cta-group" variants={itemVariants}>
            <button onClick={onOpenEstimate} className="btn-primary">
              Get an Estimate
            </button>
            <button onClick={handleScrollDown} className="btn-outline">
              Explore Services
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Scroll Down Indicator */}
      <motion.div 
        className="hero-scroll-indicator"
        onClick={handleScrollDown}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 10 }}
        transition={{
          y: {
            repeat: Infinity,
            repeatType: 'reverse',
            duration: 1.2,
            ease: 'easeInOut',
          },
          opacity: { duration: 0.8 },
        }}
      >
        <span className="scroll-text">Scroll to explore</span>
        <ArrowDown size={16} className="scroll-icon" />
      </motion.div>
    </section>
  );
}
