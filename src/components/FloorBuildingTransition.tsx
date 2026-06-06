'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function FloorBuildingTransition() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Planks slide in and settle; text is always visible in the sticky frame
  const x1 = useTransform(scrollYProgress, [0.05, 0.35], ['-110%', '0%']);
  const x2 = useTransform(scrollYProgress, [0.08, 0.40], ['110%', '0%']);
  const x3 = useTransform(scrollYProgress, [0.11, 0.45], ['-110%', '0%']);
  const x4 = useTransform(scrollYProgress, [0.14, 0.50], ['110%', '0%']);
  const x5 = useTransform(scrollYProgress, [0.17, 0.55], ['-110%', '0%']);
  const x6 = useTransform(scrollYProgress, [0.20, 0.60], ['110%', '0%']);

  const planks = [
    { x: x1, color: '#2C1B10' },
    { x: x2, color: '#3A2518' },
    { x: x3, color: '#23150C' },
    { x: x4, color: '#311E13' },
    { x: x5, color: '#2B1A0F' },
    { x: x6, color: '#382315' },
  ];

  return (
    <div ref={containerRef} className="floor-transition-wrapper">
      <div className="floor-transition-sticky">
        {/* Background Hardwood Planks Assembly */}
        <div className="plank-assembly-grid">
          {planks.map((plank, index) => (
            <motion.div
              key={index}
              style={{ x: plank.x, backgroundColor: plank.color }}
              className="hardwood-plank"
            >
              <div className="plank-grain" />
            </motion.div>
          ))}
        </div>

        {/* Text content — always visible in sticky frame */}
        <div className="floor-transition-content">
          <p className="sub-heading">Uncompromising Quality</p>
          <h2 className="luxury-heading font-white">
            Where Premium Material <br />
            <span className="serif-italic">Meets Master Craftsmanship</span>
          </h2>
          <p className="transition-desc">
            We source only the finest woods, milled to perfection, and lay them plank-by-plank with painstaking precision. Explore the services we offer.
          </p>
        </div>
      </div>
    </div>
  );
}
