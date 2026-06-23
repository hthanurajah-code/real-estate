import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, MapPin, Maximize2, BedDouble, Bath, ArrowUpRight } from 'lucide-react';
import { ProjectSlide } from '../types';

import exteriorImg from '../assets/images/luxury_modern_villa_light_1782235092188.jpg';
import interiorImg from '../assets/images/luxury_interior_light_1782235119146.jpg';
import patioImg from '../assets/images/luxury_patio_light_1782235136332.jpg';

const SLIDES: ProjectSlide[] = [
  {
    id: 1,
    title: 'Villa Lumina',
    location: 'Malibu, California',
    image: exteriorImg,
    price: '$8,450,000',
    specs: { sqft: '6,200', beds: 5, baths: 6 },
    description: 'A masterclass in coastal modernism, featuring soaring glass panes, a zero-edge infinity pool, and pristine light-filled lounge areas.'
  },
  {
    id: 2,
    title: 'The Atrium House',
    location: 'Bel Air, Los Angeles',
    image: interiorImg,
    price: '$11,200,000',
    specs: { sqft: '8,500', beds: 6, baths: 8 },
    description: 'An architectural sanctuary centered around a towering double-height open courtyard with bespoke limestone detailing.'
  },
  {
    id: 3,
    title: 'Solitude Pavilions',
    location: 'Palm Springs, California',
    image: patioImg,
    price: '$5,900,000',
    specs: { sqft: '4,800', beds: 4, baths: 5 },
    description: 'Desert luxury redefined with seamless indoor-outdoor flow, natural volcanic stone cladding, and a private oasis-inspired terrace.'
  }
];

interface ProjectSliderProps {
  onSelectProject?: (project: ProjectSlide) => void;
}

export default function ProjectSlider({ onSelectProject }: ProjectSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 }
      }
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 }
      }
    })
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const currentProject = SLIDES[currentIndex];

  return (
    <div className="relative w-full flex flex-col gap-6" id="project-slider-root">
      {/* Visual Frame resembling the image layout */}
      <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-stone-100 shadow-2xl border border-white/80 group">
        
        {/* Slider Images with AnimatePresence */}
        <div className="absolute inset-0 select-none">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={currentProject.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={currentProject.image}
                alt={currentProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Subtle Vignette Gradient for High-End aesthetic */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Floating Details Tag - Top Left */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          key={`tag-${currentProject.id}`}
          className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-xs shadow-sm border border-art-border flex items-center gap-1.5"
        >
          <span className="w-2 h-2 rounded-full bg-art-accent animate-pulse" />
          <span className="text-[10px] font-semibold text-stone-850 tracking-widest uppercase font-sans">
            Featured Residence
          </span>
        </motion.div>

        {/* Floating Arrow to open Inquiry for this property */}
        <button
          onClick={() => onSelectProject?.(currentProject)}
          className="absolute top-4 right-4 bg-art-dark/95 hover:bg-art-accent text-white p-3 rounded-xs shadow-sm border border-white/10 transition-all duration-300 transform hover:scale-110 group/btn"
          title="Inquire about this estate"
        >
          <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </button>

        {/* Slider Navigation Arrows - Overlaid */}
        <div className="absolute inset-y-0 inset-x-4 flex items-center justify-between pointer-events-none">
          <button
            onClick={handlePrev}
            className="pointer-events-auto bg-white/95 hover:bg-white text-stone-850 hover:text-stone-950 p-2.5 rounded-xs shadow-sm border border-art-border hover:scale-105 transition-all duration-200"
            aria-label="Previous property"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="pointer-events-auto bg-white/95 hover:bg-white text-stone-850 hover:text-stone-950 p-2.5 rounded-xs shadow-sm border border-art-border hover:scale-105 transition-all duration-200"
            aria-label="Next property"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Floating Info Overlay Card - Bottom */}
        <div className="absolute bottom-4 inset-x-4">
          <motion.div
            key={`info-${currentProject.id}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/95 backdrop-blur-md p-4 rounded-xs shadow-sm border border-art-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <div className="flex items-center gap-1.5 text-stone-550 text-xs mb-0.5">
                <MapPin className="w-3.5 h-3.5 text-art-accent" />
                <span className="font-semibold tracking-wide">{currentProject.location}</span>
              </div>
              <h3 className="text-xl font-serif font-semibold text-stone-900 tracking-tight">
                {currentProject.title}
              </h3>
            </div>
            
            <div className="flex flex-row items-center gap-4 sm:border-l sm:border-art-border sm:pl-4">
              <div className="text-left">
                <span className="block text-[9px] text-stone-400 uppercase tracking-widest font-semibold">Value</span>
                <span className="text-sm font-bold text-stone-900">{currentProject.price}</span>
              </div>
              <button
                onClick={() => onSelectProject?.(currentProject)}
                className="bg-art-dark hover:bg-art-accent text-white text-[10px] uppercase tracking-widest font-bold px-4 py-2.5 transition-all duration-300"
              >
                Inquire
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Specifications & Carousel Indication Footer */}
      <div className="grid grid-cols-3 gap-2 px-1 text-center">
        <div className="bg-white py-2 px-3 rounded-xs border border-art-border shadow-xs flex items-center justify-center gap-2">
          <Maximize2 className="w-4 h-4 text-art-accent" />
          <div className="text-left">
            <span className="block text-[8px] text-stone-400 font-bold uppercase tracking-wider">Area</span>
            <span className="text-xs font-semibold text-stone-800">{currentProject.specs.sqft} sq ft</span>
          </div>
        </div>
        <div className="bg-white py-2 px-3 rounded-xs border border-art-border shadow-xs flex items-center justify-center gap-2">
          <BedDouble className="w-4 h-4 text-art-accent" />
          <div className="text-left">
            <span className="block text-[8px] text-stone-400 font-bold uppercase tracking-wider">Beds</span>
            <span className="text-xs font-semibold text-stone-800">{currentProject.specs.beds} Master</span>
          </div>
        </div>
        <div className="bg-white py-2 px-3 rounded-xs border border-art-border shadow-xs flex items-center justify-center gap-2">
          <Bath className="w-4 h-4 text-art-accent" />
          <div className="text-left">
            <span className="block text-[8px] text-stone-400 font-bold uppercase tracking-wider">Baths</span>
            <span className="text-xs font-semibold text-stone-800">{currentProject.specs.baths} Ensuite</span>
          </div>
        </div>
      </div>

      {/* Indicators and Interactive selector bullets */}
      <div className="flex items-center justify-between px-2 text-xs text-stone-550">
        <div className="flex items-center gap-1.5">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => {
                setDirection(idx > currentIndex ? 1 : -1);
                setCurrentIndex(idx);
              }}
              className={`h-1 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-8 bg-art-accent' : 'w-2 bg-stone-200 hover:bg-stone-300'
              }`}
              title={`View ${slide.title}`}
            />
          ))}
        </div>
        <div className="font-mono text-[10px] font-bold tracking-[0.2em] text-stone-400">
          <span className="text-stone-800">0{currentIndex + 1}</span> / 0{SLIDES.length}
        </div>
      </div>
    </div>
  );
}
