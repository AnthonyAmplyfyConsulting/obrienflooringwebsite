'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FloorBuildingTransition from '@/components/FloorBuildingTransition';
import ServicesSection from '@/components/ServicesSection';
import ReviewSection from '@/components/ReviewSection';
import FAQSection from '@/components/FAQSection';
import EstimateModal from '@/components/EstimateModal';
import Footer from '@/components/Footer';

export default function Home() {
  const [isEstimateOpen, setIsEstimateOpen] = useState(false);

  const handleOpenEstimate = () => setIsEstimateOpen(true);
  const handleCloseEstimate = () => setIsEstimateOpen(false);

  return (
    <>
      <Navbar onOpenEstimate={handleOpenEstimate} />
      <main style={{ flex: '1 0 auto' }}>
        <HeroSection onOpenEstimate={handleOpenEstimate} />
        <FloorBuildingTransition />
        <ServicesSection onOpenEstimate={handleOpenEstimate} />
        <ReviewSection />
        <FAQSection />
      </main>
      <Footer />
      
      <EstimateModal isOpen={isEstimateOpen} onClose={handleCloseEstimate} />
    </>
  );
}
