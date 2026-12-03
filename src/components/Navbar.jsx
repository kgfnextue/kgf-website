import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { navigateToSection } from '../navigation';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#products', label: 'Products' },
  { href: '#features', label: 'Features' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(
    window.location.pathname.replace(/\/+$/, '') === '/contact'
      ? 'contact'
      : window.location.pathname.startsWith('/services')
        ? 'services'
        : 'home',
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPos = window.scrollY + 140;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const id = navLinks[i].href.slice(1);
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href) => {
    setIsOpen(false);
    navigateToSection(href);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md transition-all duration-300 ${
          scrolled ? 'shadow-soft' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <button
              type="button"
              onClick={() => scrollTo('#home')}
              className="flex items-center gap-3 text-left group"
            >
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <span className="text-secondary font-black text-lg font-heading">M</span>
              </div>
              <div>
                <div
                  className="font-bold text-base sm:text-lg font-heading tracking-tight leading-none text-slate-900"
                >
                  micro<span className="text-primary">lence</span>
                </div>
                <div
                  className="text-[11px] font-medium tracking-wide uppercase mt-0.5 text-slate-500"
                >
                  Digital Technologies
                </div>
              </div>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-primary bg-indigo-50 font-semibold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center">
              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="btn-primary text-sm py-2.5 px-5"
              >
                Request Demo <ArrowRight size={16} />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="p-2.5 rounded-lg bg-slate-100 text-slate-800 transition-colors hover:bg-slate-200"
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="flex min-h-full flex-col p-5 sm:p-6">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.slice(1);
                  return (
                    <button
                      key={link.href}
                      type="button"
                      onClick={() => scrollTo(link.href)}
                      className={`px-4 py-3.5 rounded-xl text-base font-semibold font-heading text-left transition-colors ${
                        isActive
                          ? 'bg-indigo-50 text-primary'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </div>
              <div className="mt-auto pt-6 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => scrollTo('#contact')}
                  className="btn-primary w-full justify-center text-base"
                >
                  Request Demo <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
