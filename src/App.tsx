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
  Palette,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Facebook,
  Twitter,
  Rss
} from 'lucide-react';
import { TimeOfDay, ProjectSlide } from './types';
import ProjectSlider from './components/ProjectSlider';
import StatsBar from './components/StatsBar';
import InquiryDrawer from './components/InquiryDrawer';

// Static portfolio image imports for Vite resolution
import modernLoftImg from './assets/images/modern_loft_1782237903438.jpg';
import chicOfficeImg from './assets/images/chic_office_1782237918905.jpg';
import coastalHomeImg from './assets/images/coastal_home_1782237932685.jpg';
import bespokeKitchenImg from './assets/images/bespoke_kitchen_1782237947585.jpg';

export default function App() {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [selectedPropertyTitle, setSelectedPropertyTitle] = useState('General Architecture');
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('noon');
  const [hoveredNavIndex, setHoveredNavIndex] = useState<number | null>(null);
  const [activeNavIndex, setActiveNavIndex] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [savedPropertiesCount, setSavedPropertiesCount] = useState(0);

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isContactSubmitting, setIsContactSubmitting] = useState(false);
  const [isContactSuccess, setIsContactSuccess] = useState(false);
  const [contactError, setContactError] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      setContactError('Name, email, and message are required.');
      return;
    }
    setContactError('');
    setIsContactSubmitting(true);
    setTimeout(() => {
      setIsContactSubmitting(false);
      setIsContactSuccess(true);
      setContactForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsContactSuccess(false), 5000);
    }, 1200);
  };

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isNewsletterSubmitting, setIsNewsletterSubmitting] = useState(false);
  const [isNewsletterSuccess, setIsNewsletterSuccess] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsNewsletterSubmitting(true);
    setTimeout(() => {
      setIsNewsletterSubmitting(false);
      setIsNewsletterSuccess(true);
      setNewsletterEmail('');
      setTimeout(() => setIsNewsletterSuccess(false), 5000);
    }, 1000);
  };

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
                image: modernLoftImg
              },
              {
                title: "Chic office",
                description: "High-quality interior tailored to your lifestyle and business needs.",
                image: chicOfficeImg
              },
              {
                title: "Coastal home",
                description: "High-quality interior frames spectacular coastal views, integrating calm textures.",
                image: coastalHomeImg
              },
              {
                title: "Bespoke kitchen",
                description: "High-quality interior designed for functional cooking and exquisite dining.",
                image: bespokeKitchenImg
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
        
        {/* Skyline Silhouette Transition Divider */}
        <div className="w-screen ml-[calc(-50vw+50%)] overflow-hidden leading-none bg-[#FAF9F6]">
          <svg 
            className="w-full h-16 text-art-dark fill-current" 
            viewBox="0 0 1200 60" 
            preserveAspectRatio="none"
          >
            <path d="M0,60 L0,45 L12,45 L12,55 L28,55 L28,35 L45,35 L45,25 L60,25 L60,45 L75,45 L75,15 L95,15 L95,40 L110,40 L110,10 L125,10 L125,50 L145,50 L145,30 L160,30 L160,20 L180,20 L180,45 L200,45 L200,5 L220,5 L220,30 L235,30 L235,15 L255,15 L255,35 L270,35 L270,50 L285,50 L285,25 L300,25 L300,55 L320,55 L320,35 L340,35 L340,20 L360,20 L360,40 L375,40 L375,10 L395,10 L395,45 L410,45 L410,25 L430,25 L430,15 L450,15 L450,50 L470,50 L470,30 L485,30 L485,5 L505,5 L505,35 L520,35 L520,20 L540,20 L540,45 L560,45 L560,10 L580,10 L580,30 L595,30 L595,15 L615,15 L615,55 L635,55 L635,35 L650,35 L650,25 L670,25 L670,45 L685,45 L685,5 L705,5 L705,30 L720,30 L720,15 L740,15 L740,40 L755,40 L755,10 L775,10 L775,50 L795,50 L795,25 L810,25 L810,20 L830,20 L830,45 L850,45 L850,5 L870,5 L870,30 L885,30 L885,15 L905,15 L905,35 L920,35 L920,50 L935,50 L935,25 L950,25 L950,55 L970,55 L970,35 L990,35 L990,20 L1010,20 L1010,40 L1025,40 L1025,10 L1045,10 L1045,45 L1060,45 L1060,25 L1080,25 L1080,15 L1100,15 L1100,50 L1120,50 L1120,30 L1135,30 L1135,5 L1155,5 L1155,35 L1170,35 L1170,20 L1190,20 L1190,60 Z" />
          </svg>
        </div>

        {/* Contact Us Full-Width Dark Section */}
        <section className="w-screen ml-[calc(-50vw+50%)] bg-art-dark text-stone-300 py-16 px-6 sm:px-12 md:py-20 border-none" id="contact">
          <div className="max-w-7xl mx-auto flex flex-col items-center">
            
            {/* Header Area */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-white mb-2">
                Contact Us
              </h2>
              <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.25em] text-stone-500 font-bold">
                <a href="#app-root" className="hover:text-art-accent transition-colors">Home</a>
                <span>/</span>
                <span className="text-art-accent">Contact</span>
              </div>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start w-full">
              
              {/* Left Column: Get In Touch Form Box */}
              <div className="lg:col-span-5 bg-[#232220] border border-stone-800 p-8 sm:p-10 rounded-sm shadow-2xl relative">
                
                <span className="text-[10px] uppercase tracking-widest font-bold text-art-accent block mb-2">
                  Contact Us
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-white mb-6">
                  Get In Touch
                </h3>

                {isContactSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center flex flex-col items-center justify-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-art-accent/15 border border-art-accent/30 flex items-center justify-center text-art-accent mb-4">
                      <CheckCircle2 className="w-6 h-6 animate-pulse" />
                    </div>
                    <h4 className="text-lg font-serif font-bold text-white mb-2">Message Sent Successfully</h4>
                    <p className="text-stone-400 text-xs max-w-xs leading-relaxed font-light">
                      Thank you for contacting Arcova. A bespoke relationship officer will respond to your inquiry shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
                    
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Name</label>
                      <input 
                        type="text"
                        placeholder="Your Name..."
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full bg-[#1A1A1A] border border-stone-800 focus:border-art-accent rounded-sm py-3 px-4 text-sm text-white focus:outline-none transition-all placeholder-stone-600"
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Email</label>
                      <input 
                        type="email"
                        placeholder="example@yourmail.com"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full bg-[#1A1A1A] border border-stone-800 focus:border-art-accent rounded-sm py-3 px-4 text-sm text-white focus:outline-none transition-all placeholder-stone-600"
                      />
                    </div>

                    {/* Subject */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Subject</label>
                      <input 
                        type="text"
                        placeholder="Title..."
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        className="w-full bg-[#1A1A1A] border border-stone-800 focus:border-art-accent rounded-sm py-3 px-4 text-sm text-white focus:outline-none transition-all placeholder-stone-600"
                      />
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Message</label>
                      <textarea 
                        rows={4}
                        placeholder="Type Here..."
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        className="w-full bg-[#1A1A1A] border border-stone-800 focus:border-art-accent rounded-sm py-3 px-4 text-sm text-white focus:outline-none transition-all placeholder-stone-600 resize-none"
                      />
                    </div>

                    {contactError && (
                      <span className="text-red-400 text-xs font-medium tracking-wide">
                        {contactError}
                      </span>
                    )}

                    {/* Send Now Button */}
                    <button
                      type="submit"
                      disabled={isContactSubmitting}
                      className="w-full mt-4 border border-stone-750 hover:border-art-accent bg-transparent hover:bg-art-accent hover:text-white disabled:bg-stone-800 disabled:text-stone-600 py-3 rounded-full text-xs uppercase tracking-widest font-bold text-stone-300 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isContactSubmitting ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-stone-400 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Now
                          <Send className="w-3 h-3" />
                        </>
                      )}
                    </button>

                  </form>
                )}

              </div>

              {/* Right Column: Contact info and map */}
              <div className="lg:col-span-7 flex flex-col justify-between h-full gap-8">
                
                {/* Description */}
                <div>
                  <p className="text-stone-450 text-sm leading-relaxed max-w-2xl font-light">
                    In tempus nisl turpis, at ultricies dui eleifend a. Quisque et quam vel nunc consectetur pharetra euismod et elit. Morbi nibh tortor, ullamcorper id purus eu, rhoncus consequat velit.
                  </p>
                </div>

                {/* Contact info grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                  
                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#232220] border border-stone-800 flex items-center justify-center text-art-accent shrink-0 rounded-xs">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-stone-500 uppercase tracking-widest font-bold mb-1">
                        Phone Number
                      </span>
                      <a href="tel:+62824032567" className="text-sm font-semibold text-white hover:text-art-accent transition-colors">
                        +6282 4032 567
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#232220] border border-stone-800 flex items-center justify-center text-art-accent shrink-0 rounded-xs">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-stone-500 uppercase tracking-widest font-bold mb-1">
                        Email Address
                      </span>
                      <a href="mailto:Example@Email.Com" className="text-sm font-semibold text-white hover:text-art-accent transition-colors">
                        Example@Email.Com
                      </a>
                    </div>
                  </div>

                  {/* Whatsapp */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#232220] border border-stone-800 flex items-center justify-center text-art-accent shrink-0 rounded-xs">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-stone-500 uppercase tracking-widest font-bold mb-1">
                        Whatsapp
                      </span>
                      <a href="https://wa.me/0822457253" target="_blank" rel="noreferrer" className="text-sm font-semibold text-white hover:text-art-accent transition-colors">
                        082-245-7253
                      </a>
                    </div>
                  </div>

                  {/* Our Office */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#232220] border border-stone-800 flex items-center justify-center text-art-accent shrink-0 rounded-xs">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-stone-500 uppercase tracking-widest font-bold mb-1">
                        Our Office
                      </span>
                      <span className="text-sm text-stone-300 font-light leading-snug block">
                        2443 Oak Ridge Omaha, QA 45065
                      </span>
                    </div>
                  </div>

                </div>

                {/* Map Mockup precisely resembling the image style with warm dark theme colors */}
                <div className="relative w-full aspect-[16/9] bg-[#1a1a1a] overflow-hidden rounded-xs border border-stone-800 shadow-2xl mt-4">
                  <div className="absolute inset-0 opacity-90 flex items-center justify-center">
                    <svg className="w-full h-full text-stone-700" viewBox="0 0 100 100" preserveAspectRatio="none">
                      {/* Water Area - deep charcoal matching background */}
                      <rect width="100" height="100" fill="#1A1A1A" />
                      {/* River - slightly lighter warm grey */}
                      <path d="M 0,35 Q 25,45 45,35 T 100,55" fill="none" stroke="#232220" strokeWidth="10" />
                      
                      {/* Grid Roads */}
                      <line x1="8" y1="0" x2="12" y2="100" stroke="#2D2C2A" strokeWidth="1.2" />
                      <line x1="28" y1="0" x2="22" y2="100" stroke="#2D2C2A" strokeWidth="1" strokeDasharray="1 1" />
                      <line x1="55" y1="0" x2="60" y2="100" stroke="#2D2C2A" strokeWidth="1.8" />
                      <line x1="82" y1="0" x2="78" y2="100" stroke="#2D2C2A" strokeWidth="0.8" />
                      
                      <line x1="0" y1="18" x2="100" y2="14" stroke="#2D2C2A" strokeWidth="1.8" />
                      <line x1="0" y1="46" x2="100" y2="50" stroke="#2D2C2A" strokeWidth="0.8" />
                      <line x1="0" y1="72" x2="100" y2="76" stroke="#2D2C2A" strokeWidth="2.2" />
                      
                      {/* Built/Industrial zones */}
                      <rect x="12" y="8" width="10" height="12" fill="#232220" />
                      <rect x="65" y="58" width="12" height="12" fill="#232220" />
                    </svg>
                  </div>
                  
                  {/* Beautiful styled marker precisely in center */}
                  <div className="absolute top-[48%] left-[50%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-art-accent/20 absolute -inset-3 animate-ping" />
                      <div className="w-5 h-5 rounded-full bg-art-accent border-2 border-[#1A1A1A] shadow-xl relative z-10 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-[#1A1A1A]" />
                      </div>
                    </div>
                    <span className="bg-[#232220] text-white font-bold text-[8px] tracking-[0.2em] px-2 py-0.5 border border-stone-800 rounded-xs mt-1.5 shadow-md uppercase">
                      lastminute.com London Eye
                    </span>
                  </div>

                  {/* Map Label Overlay mimicking the photo */}
                  <div className="absolute top-3 left-3 bg-[#232220]/95 border border-stone-800 p-2 text-left shadow-lg max-w-[200px] rounded-xs">
                    <div className="text-[9px] font-bold text-white tracking-wide leading-tight">lastminute.com London Eye</div>
                    <div className="text-[7px] text-art-accent mt-0.5 hover:underline cursor-pointer font-semibold uppercase tracking-wider">
                      View larger map
                    </div>
                  </div>

                  {/* Zoom Controls bottom-right */}
                  <div className="absolute bottom-3 right-3 flex flex-col bg-[#232220] border border-stone-800 shadow-lg rounded-xs">
                    <button className="w-7 h-7 flex items-center justify-center text-xs font-bold text-stone-300 hover:text-white hover:bg-stone-900 border-b border-stone-800">+</button>
                    <button className="w-7 h-7 flex items-center justify-center text-xs font-bold text-stone-300 hover:text-white hover:bg-stone-900">-</button>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </section>

      </main>

      {/* Global Brand Dark Footer Section matching the requested 4-column layout */}
      <footer className="w-screen ml-[calc(-50vw+50%)] bg-art-dark text-stone-300 py-16 px-6 sm:px-12 border-t border-stone-900" id="brand-footer">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          
          {/* 4-Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-8 items-start">
            
            {/* Column 1: About Us (4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <h4 className="text-xs uppercase tracking-[0.25em] font-bold text-white font-serif">
                About Us
              </h4>
              <p className="text-stone-400 font-light text-xs leading-relaxed max-w-sm">
                Arcova is a premier luxury real estate and design atelier. We design and curate architecturally significant spaces that harmonize with nature and elevate the standard of bespoke living.
              </p>
            </div>

            {/* Column 2: Address (3 cols) */}
            <div className="lg:col-span-3 flex flex-col gap-4">
              <h4 className="text-xs uppercase tracking-[0.25em] font-bold text-white font-serif">
                Address
              </h4>
              <ul className="flex flex-col gap-3 text-xs font-light text-stone-400">
                <li className="flex items-center gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-art-accent shrink-0" />
                  <span>2443 Oak Ridge Omaha, QA 45065</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-art-accent shrink-0" />
                  <a href="tel:+62824032567" className="hover:text-art-accent transition-colors">+6282 4032 567</a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-3.5 h-3.5 text-art-accent shrink-0" />
                  <a href="mailto:inquire@arcova.com" className="hover:text-art-accent transition-colors">Inquire@Arcova.Com</a>
                </li>
              </ul>
            </div>

            {/* Column 3: Company (2 cols) */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <h4 className="text-xs uppercase tracking-[0.25em] font-bold text-white font-serif">
                Company
              </h4>
              <ul className="flex flex-col gap-2.5 text-xs font-light text-stone-400 font-sans">
                {['Home', 'Property', 'Types', 'Agents', 'Blog', 'Contact'].map((item) => (
                  <li key={item}>
                    <a 
                      href={`#${item.toLowerCase()}`} 
                      className="hover:text-art-accent transition-all duration-200 flex items-center gap-1 group"
                    >
                      <span className="text-art-accent text-[8px] transition-transform group-hover:translate-x-0.5">›</span>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Newsletter (3 cols) */}
            <div className="lg:col-span-3 flex flex-col gap-4">
              <h4 className="text-xs uppercase tracking-[0.25em] font-bold text-white font-serif">
                Newsletter
              </h4>
              <p className="text-stone-400 font-light text-xs leading-relaxed mb-2">
                Keep up on our always evolving architectural products and curated spaces. Enter your email below.
              </p>
              
              {isNewsletterSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-art-accent font-medium bg-[#232220] border border-art-accent/20 p-2.5 rounded-sm"
                >
                  Subscribed successfully! Thank you.
                </motion.div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex items-stretch border border-stone-800 bg-[#232220] rounded-sm overflow-hidden focus-within:border-art-accent transition-colors">
                  <input 
                    type="email" 
                    required
                    placeholder="Enter your email address..." 
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="bg-transparent text-xs font-light px-3.5 py-2.5 outline-none text-white flex-1 placeholder-stone-600"
                  />
                  <button 
                    type="submit"
                    disabled={isNewsletterSubmitting}
                    className="px-3.5 bg-transparent text-stone-400 hover:text-art-accent transition-colors disabled:text-stone-600 cursor-pointer"
                  >
                    {isNewsletterSubmitting ? (
                      <div className="w-3 h-3 border border-stone-500 border-t-white rounded-full animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* Bottom Row Separator */}
          <div className="border-t border-stone-800/80 pt-10 flex flex-col items-center gap-8">
            
            {/* Social Icons matching the image circles */}
            <div className="flex items-center gap-4">
              <a href="#" className="w-8 h-8 rounded-full border border-stone-800 flex items-center justify-center text-stone-400 hover:text-art-accent hover:border-art-accent transition-all duration-300 bg-[#232220]/50 cursor-pointer">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-stone-800 flex items-center justify-center text-stone-400 hover:text-art-accent hover:border-art-accent transition-all duration-300 bg-[#232220]/50 cursor-pointer">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-stone-800 flex items-center justify-center text-stone-400 hover:text-art-accent hover:border-art-accent transition-all duration-300 bg-[#232220]/50 cursor-pointer">
                <Rss className="w-4 h-4" />
              </a>
            </div>

            {/* Curated Logo Section with Skyline Icon */}
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-end justify-center gap-0.5 text-art-accent h-8">
                {/* Silhouette mini building icon block */}
                <div className="w-1.5 h-5 bg-art-accent/30 rounded-t-[1px]" />
                <div className="w-2 h-7 bg-art-accent/60 rounded-t-[1px]" />
                <div className="w-2.5 h-8 bg-art-accent rounded-t-[1px] relative flex items-center justify-center">
                  <div className="w-1 h-1 bg-art-dark rounded-full mb-4" />
                </div>
                <div className="w-1.5 h-6 bg-art-accent/50 rounded-t-[1px]" />
                <div className="w-2 h-4 bg-art-accent/40 rounded-t-[1px]" />
              </div>
              <h5 className="font-serif font-bold text-sm tracking-[0.25em] text-white uppercase mt-1">
                ARCOVA
              </h5>
              <span className="text-[9px] text-stone-500 uppercase tracking-[0.4em] font-bold">
                Luxury Living • Real Estate
              </span>
            </div>

            {/* Copyright & Product info */}
            <div className="text-center text-[9px] text-stone-600 uppercase tracking-widest font-bold font-sans">
              Copyright 2026-2030 Arcova Inc. A product of Neo-Theme Co. All rights reserved.
            </div>

          </div>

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
