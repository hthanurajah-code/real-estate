import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Phone, User, Check, Send, Sparkles } from 'lucide-react';
import { InquiryFormData } from '../types';

interface InquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPropertyTitle?: string;
}

export default function InquiryDrawer({ isOpen, onClose, selectedPropertyTitle }: InquiryDrawerProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    email: '',
    phone: '',
    propertyInterest: selectedPropertyTitle || 'General Architecture',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync selectedPropertyTitle if drawer is opened with it
  React.useEffect(() => {
    if (selectedPropertyTitle) {
      setFormData((prev) => ({ ...prev, propertyInterest: selectedPropertyTitle }));
    }
  }, [selectedPropertyTitle]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate premium submission with delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      propertyInterest: 'General Architecture',
      message: ''
    });
    setIsSuccess(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs z-50"
          />

          {/* Slide-out Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#FAF9F6] shadow-2xl z-50 border-l border-art-border flex flex-col h-full overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-art-border flex items-center justify-between bg-white">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-art-accent block mb-1">
                  Connect with Arcova
                </span>
                <h3 className="text-xl font-serif font-semibold text-stone-900">
                  Tailored Consultation
                </h3>
              </div>
              <button
                onClick={onClose}
                className="text-stone-400 hover:text-stone-900 p-2 rounded-xs hover:bg-stone-50 transition-colors"
                aria-label="Close panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <p className="text-stone-500 text-sm leading-relaxed mb-2 font-light">
                    Enter your details below. An Arcova private relationship director will contact you within 24 hours to schedule an exclusive, confidential viewing or architecture consultation.
                  </p>

                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-stone-700 tracking-widest uppercase">Your Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3.5 w-4 h-4 text-stone-400" />
                      <input
                        type="text"
                        required
                        placeholder="Johnathan Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white border border-art-border rounded-xs py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-art-accent transition-all text-stone-900"
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-stone-700 tracking-widest uppercase">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3.5 w-4 h-4 text-stone-400" />
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white border border-art-border rounded-xs py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-art-accent transition-all text-stone-900"
                      />
                    </div>
                  </div>

                  {/* Phone field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-stone-700 tracking-widest uppercase">Direct Contact Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3.5 w-4 h-4 text-stone-400" />
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 019-2834"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-white border border-art-border rounded-xs py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-art-accent transition-all text-stone-900"
                      />
                    </div>
                  </div>

                  {/* Property interest field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-stone-700 tracking-widest uppercase">Estate of Interest</label>
                    <select
                      value={formData.propertyInterest}
                      onChange={(e) => setFormData({ ...formData, propertyInterest: e.target.value })}
                      className="w-full bg-white border border-art-border rounded-xs py-3 px-4 text-sm focus:outline-none focus:border-art-accent transition-all text-stone-900 appearance-none cursor-pointer"
                    >
                      <option value="General Architecture">General Design/Build Consultation</option>
                      <option value="Villa Lumina">Villa Lumina (Malibu, CA)</option>
                      <option value="The Atrium House">The Atrium House (Bel Air, LA)</option>
                      <option value="Solitude Pavilions">Solitude Pavilions (Palm Springs, CA)</option>
                    </select>
                  </div>

                  {/* Message field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-stone-700 tracking-widest uppercase">Additional Requirements (Optional)</label>
                    <textarea
                      rows={4}
                      placeholder="e.g., Prefers golden hour tour, interested in sustainable off-grid capabilities, etc."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-white border border-art-border rounded-xs py-3 px-4 text-sm focus:outline-none focus:border-art-accent transition-all text-stone-900 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 bg-art-dark hover:bg-art-accent disabled:bg-stone-350 text-white font-bold tracking-widest uppercase text-[10px] py-4 rounded-xs shadow-xs transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Securing Connection...
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Submit Secure Inquiry
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12 px-4 h-full"
                >
                  <div className="w-16 h-16 bg-art-gray rounded-full border border-art-border flex items-center justify-center text-art-accent mb-6 shadow-inner animate-bounce">
                    <Check className="w-8 h-8" />
                  </div>
                  
                  <span className="text-[10px] uppercase tracking-widest font-bold text-art-accent mb-1 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Inquiry Received
                  </span>
                  
                  <h4 className="text-2xl font-serif font-semibold text-stone-900 mb-3">
                    Exclusive Viewing Reserved
                  </h4>
                  
                  <p className="text-stone-500 text-sm leading-relaxed mb-8 max-w-xs font-light">
                    Thank you, <strong className="text-stone-800">{formData.name}</strong>. An Arcova concierge officer has received your priority inquiry for <strong className="text-stone-800">{formData.propertyInterest}</strong> and is compiling standard documentation.
                  </p>

                  <div className="bg-white p-4 rounded-xs border border-art-border shadow-xs w-full text-left flex flex-col gap-2 mb-8">
                    <div className="text-[9px] uppercase tracking-wider font-bold text-stone-400">YOUR REGISTERED CONTACTS</div>
                    <div className="text-xs text-stone-700"><strong>Email:</strong> {formData.email}</div>
                    <div className="text-xs text-stone-700"><strong>Direct:</strong> {formData.phone}</div>
                    {formData.message && (
                      <div className="text-xs text-stone-700"><strong>Notes:</strong> "{formData.message}"</div>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      resetForm();
                      onClose();
                    }}
                    className="w-full border border-art-border hover:border-art-dark text-stone-800 hover:text-stone-950 font-bold tracking-widest uppercase text-[10px] py-3.5 rounded-xs transition-all duration-300"
                  >
                    Return to Showcase
                  </button>
                </motion.div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 bg-art-gray border-t border-art-border text-center">
              <span className="text-[10px] text-stone-400 tracking-wider">
                ARCOVA PRIVACY GUARANTEE • SECURED BY 256-BIT ENCRYPTION
              </span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
