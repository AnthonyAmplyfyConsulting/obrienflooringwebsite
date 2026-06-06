'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Phone } from 'lucide-react';

interface NavbarProps {
  onOpenEstimate: () => void;
}

export default function Navbar({ onOpenEstimate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show navbar after scrolling 100px
      if (window.scrollY > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? 'visible' : 'hidden'}`}>
      <div className="navbar-container">
        <div className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Image 
            src="/obrien-logo.webp" 
            alt="O'Brien's Flooring Logo" 
            width={45} 
            height={45}
            className="logo-img"
            priority
          />
        </div>

        <nav className="navbar-nav">
          <button onClick={() => scrollToSection('services')} className="nav-link">
            Services
          </button>
          <a href="tel:4135388830" className="nav-link phone-link">
            <Phone size={14} className="icon" />
            (413) 538-8830
          </a>
          <button onClick={onOpenEstimate} className="nav-cta">
            Get an Estimate
          </button>
        </nav>
      </div>
    </header>
  );
}
