import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export default function WelcomeBoard({ darkMode }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show the welcome board once per session
    const hasSeenWelcome = sessionStorage.getItem('seenWelcomeBoard');
    if (!hasSeenWelcome) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        sessionStorage.setItem('seenWelcomeBoard', 'true');
      }, 1000); // Show 1 second after loader completes
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAction = (targetId) => {
    setIsOpen(false);
    if (targetId) {
      setTimeout(() => {
        const el = document.querySelector(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className={`relative w-full max-w-lg overflow-hidden rounded-3xl p-8 lg:p-10 border shadow-2xl ${
              darkMode
                ? 'bg-gray-950/90 border-primary/30 text-white shadow-primary/10'
                : 'bg-white/95 border-purple-100 text-gray-900 shadow-purple-500/10'
            }`}
          >
            {/* Glowing background orbs inside modal */}
            <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className={`absolute top-5 right-5 p-2 rounded-full transition-colors ${
                darkMode ? 'hover:bg-white/10 text-gray-400 hover:text-white' : 'hover:bg-gray-100 text-gray-500 hover:text-gray-900'
              }`}
            >
              <X size={20} />
            </button>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center text-center">
              {/* Header Icon badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white mb-6 shadow-lg shadow-primary/20"
              >
                <Sparkles size={30} className="animate-pulse" />
              </motion.div>

              {/* Title */}
              <h2 className="text-3xl font-black font-heading leading-tight mb-3">
                Welcome to <br />
                <span className="gradient-text">KGFNextue Software</span>
              </h2>

              {/* Tagline */}
              <p className={`text-sm font-semibold uppercase tracking-wider mb-4 ${darkMode ? 'text-accent' : 'text-primary'}`}>
                Smart SaaS for FMCG & Automobile
              </p>

              {/* Description */}
              <p className={`text-sm leading-relaxed mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Empower your distributors, retailers, sales teams, and business with premium digital transformation platforms. We build state-of-the-art DMS, SFA, and Loyalty Systems designed for modern enterprise success.
              </p>

              {/* Key Features Quick badges */}
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${
                  darkMode ? 'bg-white/5 border border-white/10 text-gray-300' : 'bg-gray-50 border border-gray-200 text-gray-700'
                }`}>
                  <ShieldCheck size={14} className="text-green-400" /> Secure & Scalable
                </span>
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${
                  darkMode ? 'bg-white/5 border border-white/10 text-gray-300' : 'bg-gray-50 border border-gray-200 text-gray-700'
                }`}>
                  <Zap size={14} className="text-yellow-400" /> Real-time Analytics
                </span>
              </div>

              {/* Call to Actions */}
              <div className="w-full flex flex-col gap-3">
                <button
                  onClick={() => handleAction('#contact')}
                  className="btn-primary w-full justify-center text-sm py-3.5 shadow-lg shadow-primary/30"
                >
                  Get a Free Demo <ArrowRight size={16} />
                </button>
                <div className="flex gap-3 w-full">
                  <button
                    onClick={() => handleAction('#services')}
                    className={`flex-1 py-3.5 rounded-full text-xs font-bold border transition-all ${
                      darkMode
                        ? 'border-white/10 bg-white/5 text-white hover:bg-white/15'
                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    Our Services
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className={`flex-1 py-3.5 rounded-full text-xs font-bold border transition-all ${
                      darkMode
                        ? 'border-white/10 bg-transparent text-gray-400 hover:text-white'
                        : 'border-gray-200 bg-transparent text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    Just Browsing
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
