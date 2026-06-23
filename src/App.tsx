import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Menu, 
  X, 
  Sparkles, 
  Sun, 
  Moon, 
  Sunset, 
  ArrowUpRight,
  Compass,
  PhoneCall,
  CheckCircle2,
  Bookmark,
  Home,
  Building2,
  Wrench,
  Armchair,
  Palette
} from 'lucide-react';
import { TimeOfDay, ProjectSlide } from './types';
import ProjectSlider from './components/ProjectSlider';
import StatsBar from './components/StatsBar';
import InquiryDrawer from './components/InquiryDrawer';

export default function App() {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [selectedPropertyTitle, setSelectedPropertyTitle] = useState('General Architecture');
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('noon');
  const [hoveredNavIndex, setHoveredNavIndex] = useState<number | null>(null);
  const [activeNavIndex, setActiveNavIndex] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [savedPropertiesCount, setSavedPropertiesCount] = useState(0);

  const navItems = ['HOME', 'ABOUT', 'SERVICES', 'PROJECTS', 'INSIGHTS', 'CONTACT'];

  // Handle opening inquiry with a specific property pre-filled
  const handleOpenInquiry = (propertyTitle: string) => {
    setSelectedPropertyTitle(propertyTitle);
    setIsInquiryOpen(true);
  };

  // Get time of day visual styling class
  const getAmbientStyles = () => {
    switch (timeOfDay) {
      case 'morning':
        return {
          bg: 'bg-gradient-to-tr from-[#FAF9F6] via-[#F6F5F0] to-[#EFEFEA]',
          accentBlob1: 'bg-art-accent/10',
          accentBlob2: 'bg-stone-200/20',
          textColor: 'text-[#8c745c]',
          pillBg: 'bg-stone-100 border-stone-200 text-stone-800',
          timeLabel: 'Misty Dawn Light'
        };
      case 'noon':
        return {
          bg: 'bg-gradient-to-tr from-[#FAF9F6] via-[#FAF9F6] to-[#FAF9F6]',
          accentBlob1: 'bg-amber-50/20',
          accentBlob2: 'bg-teal-50/10',
          textColor: 'text-stone-500',
          pillBg: 'bg-stone-50 border-stone-100 text-stone-700',
          timeLabel: 'High Noon Clarity'
        };
      case 'goldenHour':
        return {
          bg: 'bg-gradient-to-tr from-[#FAF9F6] via-[#F9F4EB] to-[#F2E8DC]',
          accentBlob1: 'bg-art-accent/20',
          accentBlob2: 'bg-orange-100/10',
          textColor: 'text-[#9e7a56]',
          pillBg: 'bg-amber-50 border-amber-100 text-amber-800',
          timeLabel: 'Warm Golden Hour'
        };
    }
  };

  const ambient = getAmbientStyles();

  return (
    <div className={`min-h-screen ${ambient.bg} transition-colors duration-1000 relative overflow-hidden flex flex-col justify-between`} id="app-root">
      
      {/* Decorative ambient background blur blobs (staying within the light/creamy range) */}
      <div className={`absolute top-0 right-1/4 w-[40rem] h-[40rem] rounded-full ${ambient.accentBlob1} blur-3xl -z-10 transition-colors duration-1000`} />
      <div className={`absolute bottom-1/4 left-10 w-[30rem] h-[30rem] rounded-full ${ambient.accentBlob2} blur-3xl -z-10 transition-colors duration-1000`} />

      {/* Global Nav with Artistic Flair styling */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/80 backdrop-blur-md border-b border-art-border transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 h-24 flex items-center justify-between">
          
          {/* Logo Brand left side - Artistic Flair under-decoration style */}
          <a href="#" className="flex items-center gap-3 group" id="brand-logo">
            <div className="flex flex-col">
              <span className="text-stone-900 font-serif text-2xl tracking-tight font-bold italic underline decoration-1 underline-offset-4 group-hover:text-art-accent transition-colors">
                ARCOVA
              </span>
              <span className="text-[8px] text-stone-400 font-bold uppercase tracking-[0.3em] mt-1">
                L'ESPACE CURATED
              </span>
            </div>
          </a>

          {/* Desktop Navigation links - Artistic Flair clean layout */}
          <nav className="hidden lg:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] font-semibold text-stone-600">
            {navItems.map((item, idx) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setActiveNavIndex(idx)}
                onMouseEnter={() => setHoveredNavIndex(idx)}
                onMouseLeave={() => setHoveredNavIndex(null)}
                className={`relative py-2 transition-colors duration-200 hover:text-stone-950 ${
                  activeNavIndex === idx ? 'text-stone-950 font-bold underline decoration-1 underline-offset-8 decoration-art-accent' : ''
                }`}
              >
                {item}
                {/* Underline animations on hover */}
                {hoveredNavIndex === idx && hoveredNavIndex !== activeNavIndex && (
                  <motion.div
                    layoutId="hover-nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-art-accent/60"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Right Header Controls (Light Controller, Inquire button) */}
          <div className="hidden sm:flex items-center gap-4">
            
            {/* Ambient Lighting Controller for Light Theme (Noon, Dawn, Golden) */}
            <div className="flex items-center bg-white border border-art-border p-1 rounded-full gap-1 shadow-xs">
              <button
                onClick={() => setTimeOfDay('morning')}
                className={`p-1.5 rounded-full transition-all ${
                  timeOfDay === 'morning' ? 'bg-art-dark text-white shadow-xs' : 'text-stone-400 hover:text-stone-800'
                }`}
                title="Misty Dawn simulation"
              >
                <Compass className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setTimeOfDay('noon')}
                className={`p-1.5 rounded-full transition-all ${
                  timeOfDay === 'noon' ? 'bg-art-dark text-white shadow-xs' : 'text-stone-400 hover:text-stone-800'
                }`}
                title="High Noon simulation"
              >
                <Sun className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setTimeOfDay('goldenHour')}
                className={`p-1.5 rounded-full transition-all ${
                  timeOfDay === 'goldenHour' ? 'bg-art-dark text-white shadow-xs' : 'text-stone-400 hover:text-stone-800'
                }`}
                title="Warm Sunset simulation"
              >
                <Sunset className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Custom Interactive Save List */}
            <button 
              onClick={() => {
                setSavedPropertiesCount(prev => prev + 1);
              }}
              className="relative p-2.5 bg-white text-stone-700 hover:text-stone-900 border border-art-border rounded-full hover:bg-stone-50 transition-colors"
              title="Saved portfolios"
            >
              <Bookmark className="w-4 h-4" />
              {savedPropertiesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-art-accent text-white font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                  {savedPropertiesCount}
                </span>
              )}
            </button>

            {/* "GET IN TOUCH" Button mirroring the screenshot & theme */}
            <button
              onClick={() => handleOpenInquiry('General Architecture')}
              className="group/btn flex items-center gap-2 border border-art-dark hover:border-art-accent hover:bg-art-dark text-art-dark hover:text-white px-5 py-2.5 text-[10px] uppercase tracking-widest font-bold transition-all duration-300"
            >
              Get In Touch
              <div className="w-5 h-5 bg-art-dark group-hover/btn:bg-art-accent text-white rounded-full flex items-center justify-center transition-colors">
                <ArrowRight className="w-3 h-3 transform group-hover/btn:translate-x-0.5" />
              </div>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-3">
            {/* Time selector for mobile */}
            <button
              onClick={() => {
                const times: TimeOfDay[] = ['morning', 'noon', 'goldenHour'];
                const nextIdx = (times.indexOf(timeOfDay) + 1) % times.length;
                setTimeOfDay(times[nextIdx]);
              }}
              className="p-2.5 bg-white border border-art-border rounded-full text-stone-600 text-xs flex items-center gap-1"
            >
              <Sun className="w-3.5 h-3.5 text-art-accent" />
              <span className="hidden xs:inline font-bold">Ambient Mood</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-stone-700 p-2 border border-art-border bg-white rounded-xl"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-0 right-0 bg-white border-b border-art-border z-30 p-6 flex flex-col gap-4 shadow-xl lg:hidden"
          >
            <div className="flex flex-col gap-3 font-semibold text-sm tracking-widest">
              {navItems.map((item, idx) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => {
                    setActiveNavIndex(idx);
                    setMobileMenuOpen(false);
                  }}
                  className={`py-2 border-b border-stone-100 ${
                    activeNavIndex === idx ? 'text-art-accent font-bold' : 'text-stone-600'
                  }`}
                >
                  {item}
                </a>
              ))}
            </div>
            
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleOpenInquiry('General Architecture');
              }}
              className="w-full bg-art-dark hover:bg-art-accent text-white font-bold tracking-widest text-xs uppercase py-3.5 transition-all"
            >
              GET IN TOUCH
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Hero Container */}
      <main className="max-w-7xl mx-auto px-6 sm:px-12 pt-6 pb-20 flex-1 flex flex-col justify-center">
        
        {/* Ambient indicator showing simulated light status */}
        <div className="flex items-center justify-start mb-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            key={timeOfDay}
            className="inline-flex items-center gap-2 bg-white border border-art-border px-4 py-1.5 shadow-xs"
          >
            <span className="w-2 h-2 rounded-full bg-art-accent animate-pulse" />
            <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest">
              Natural Light Simulator: <span className="text-art-accent font-extrabold">{ambient.timeLabel}</span>
            </span>
          </motion.div>
        </div>

        {/* Hero Content Block - Left-Aligned Presentation */}
        <div className="max-w-5xl relative px-4 md:px-8 py-8" id="hero-text-block">
          
          {/* Decorative vertical lines with dot indicators matching the clean aesthetic */}
          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-art-border flex flex-col justify-between py-6">
            <div className="w-1.5 h-1.5 rounded-full bg-art-accent -ml-[2.5px] shadow-xs" />
            <div className="w-1.5 h-1.5 rounded-full bg-art-accent -ml-[2.5px] shadow-xs" />
          </div>

          <div className="pl-6 md:pl-10 text-left">
            {/* Subtitle tag */}
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold block">
                Bespoke Real Estate
              </span>
            </div>

            {/* Main Premium Artistic Typography Heading */}
            <h1 className="text-5xl sm:text-7xl xl:text-[84px] font-serif leading-[0.9] tracking-tighter text-art-dark mb-8">
              Living <br />
              <span className="italic font-light text-art-accent">Redefined</span> <br />
              by Design.
            </h1>

            {/* Description Paragraph */}
            <p className="max-w-xl text-stone-500 leading-relaxed mb-10 text-sm sm:text-base font-light">
              Discover a collection of architecturally significant homes where form meets light in perfect harmony. We specialize in properties that are as unique as those who inhabit them.
            </p>

            {/* Search Bar UI - Integrated from Artistic Flair Template */}
            <div className="bg-white border border-art-border p-2 flex flex-col sm:flex-row items-stretch sm:items-center shadow-xs max-w-xl w-full mb-10">
              <div className="px-6 py-2.5 border-b sm:border-b-0 sm:border-r border-art-border flex flex-col flex-1 text-left">
                <label className="text-[9px] uppercase tracking-widest text-stone-400 font-bold">Location</label>
                <input 
                  type="text" 
                  value="Malibu Coastal, CA" 
                  readOnly 
                  className="text-xs font-semibold text-stone-800 outline-none bg-transparent pt-1"
                />
              </div>
              <div className="px-6 py-2.5 flex flex-col flex-1 text-left">
                <label className="text-[9px] uppercase tracking-widest text-stone-400 font-bold">Property Type</label>
                <input 
                  type="text" 
                  value="Modern Pavilion" 
                  readOnly 
                  className="text-xs font-semibold text-stone-800 outline-none bg-transparent pt-1"
                />
              </div>
              <button 
                onClick={() => handleOpenInquiry('General Architecture')}
                className="bg-art-dark hover:bg-art-accent text-white px-8 py-4 text-[10px] uppercase tracking-widest font-bold transition-all duration-300 cursor-pointer shrink-0"
              >
                Inquire Now
              </button>
            </div>

            {/* Quality assurance / badges row */}
            <div className="flex items-center gap-6 text-[10px] font-bold text-stone-400 tracking-wider">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-art-accent" />
                LEED PLATINUM ACCREDITED
              </div>
              <span className="text-stone-300">•</span>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-art-accent" />
                100% BESPOKE BLUEPRINTS
              </div>
            </div>
          </div>

        </div>

        {/* Floating Stats Bar at bottom resembling screenshot layout but modified for light theme */}
        <div className="mt-16">
          <StatsBar />
        </div>

        {/* Services Section */}
        <section className="mt-28 w-full" id="services">
          <h2 className="text-center font-serif text-2xl uppercase tracking-[0.2em] font-semibold text-stone-900 mb-12">
            SERVICES
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              {
                label: "Residential Interior Design",
                icon: Home,
              },
              {
                label: "Commercial Space Planning",
                icon: Building2,
              },
              {
                label: "Renovation & Remodeling",
                icon: Wrench,
              },
              {
                label: "Furniture & Décor Consulting",
                icon: Armchair,
              },
              {
                label: "Color & Material Selection",
                icon: Palette,
              },
            ].map((service, idx) => {
              const IconComp = service.icon;
              return (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="bg-white/80 backdrop-blur-xs border border-art-border p-6 md:p-8 flex flex-col items-center text-center justify-center shadow-xs hover:shadow-md transition-all duration-300 rounded-sm"
                >
                  <div className="w-12 h-12 bg-art-gray/80 rounded-xs flex items-center justify-center text-art-accent mb-4 border border-art-border/50">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="text-xs md:text-sm font-bold text-stone-800 tracking-wider uppercase font-sans leading-snug">
                    {service.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Portfolio Section */}
        <section className="mt-28 w-full mb-12" id="projects">
          <h2 className="text-center font-serif text-2xl uppercase tracking-[0.2em] font-semibold text-stone-900 mb-12">
            PORTFOLIO
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Modern loft",
                description: "High-quality interior showcases elegant lofts, offices, and commercial workspaces.",
                image: "/src/assets/images/modern_loft_1782237903438.jpg"
              },
              {
                title: "Chic office",
                description: "High-quality interior tailored to your lifestyle and business needs.",
                image: "/src/assets/images/chic_office_1782237918905.jpg"
              },
              {
                title: "Coastal home",
                description: "High-quality interior frames spectacular coastal views, integrating calm textures.",
                image: "/src/assets/images/coastal_home_1782237932685.jpg"
              },
              {
                title: "Bespoke kitchen",
                description: "High-quality interior designed for functional cooking and exquisite dining.",
                image: "/src/assets/images/bespoke_kitchen_1782237947585.jpg"
              }
            ].map((item) => (
              <motion.div 
                key={item.title}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group flex flex-col text-left cursor-pointer"
                onClick={() => handleOpenInquiry(item.title)}
              >
                <div className="aspect-[4/3] w-full overflow-hidden border border-art-border shadow-xs relative bg-art-gray rounded-sm">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-stone-900 font-serif font-bold text-base mt-4 mb-2 group-hover:text-art-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-stone-500 font-light text-xs leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

      </main>

      {/* Global Artistic Footer Bar */}
      <footer className="mx-auto max-w-7xl w-full px-6 sm:px-12 py-8 border-t border-art-border flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest font-bold text-stone-400">
        <div className="flex space-x-8">
          <a href="#" className="hover:text-art-accent transition-colors">Instagram</a>
          <a href="#" className="hover:text-art-accent transition-colors">Behance</a>
          <a href="#" className="hover:text-art-accent transition-colors">LinkedIn</a>
        </div>
        <div className="flex items-center space-x-3">
          <div className="w-2.5 h-2.5 rounded-full bg-art-accent animate-pulse"></div>
          <span>Available for bespoke consultation</span>
        </div>
      </footer>

      {/* Slide-out Inquiry Drawer / Dialog */}
      <InquiryDrawer
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        selectedPropertyTitle={selectedPropertyTitle}
      />

    </div>
  );
}
