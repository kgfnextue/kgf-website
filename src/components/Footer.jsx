import { motion } from 'framer-motion';
import { Mail, MapPin, ArrowRight } from 'lucide-react';

const quickLinks = ['Home', 'About', 'Services', 'Products', 'Features', 'Portfolio', 'Contact'];

const services = [
  'DMS Platform', 'SFA System', 'Loyalty Programs', 'Retailer Delivery App',
  'FMCG Distribution', 'Automobile Loyalty', 'Gym Management', 'Society Management',
];

const products = [
  'FMCG DMS Platform', 'Retailer Delivery APK', 'Automobile Loyalty System',
  'Society Management App', 'Gym ERP Software',
];

const socials = [
  { label: 'LinkedIn', emoji: '💼', href: '#' },
  { label: 'Twitter', emoji: '🐦', href: '#' },
  { label: 'Instagram', emoji: '📸', href: '#' },
  { label: 'YouTube', emoji: '▶️', href: '#' },
  { label: 'GitHub', emoji: '🐙', href: '#' },
];

export default function Footer({ darkMode }) {
  const scrollTo = (id) => {
    const el = document.querySelector(`#${id.toLowerCase()}`);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={`${darkMode ? 'bg-gray-950 border-t border-white/5' : 'bg-gray-900 border-t border-white/10'}`}>
      {/* Top CTA Strip */}
      <div className="bg-gradient-to-r from-primary via-purple-700 to-indigo-700 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h3 className="text-2xl lg:text-3xl font-black font-heading text-white mb-4">
            Ready to Start Your Digital Transformation?
          </h3>
          <p className="text-blue-100 mb-6">Get in touch with KGFNextue Software Solution today.</p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-primary font-bold px-8 py-3 rounded-full hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 inline-flex items-center gap-2 font-heading"
          >
            Contact Us Now <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-xl rotate-45 opacity-80" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-black text-lg font-heading z-10">K</span>
                </div>
              </div>
              <div>
                <div className="font-black text-lg font-heading gradient-text leading-none">KGFNextue Software</div>
                <div className="text-xs text-gray-400">Solution</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Premium SaaS solutions for FMCG and Automobile industries. Empowering businesses across India with modern digital platforms.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <Mail size={14} className="text-accent flex-shrink-0" />
                <span>guptabhavesh49@outlook.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <MapPin size={14} className="text-primary flex-shrink-0" />
                <span>Indore, Madhya Pradesh, India</span>
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-2 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  title={s.label}
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-primary/40 flex items-center justify-center text-base transition-all duration-300 hover:scale-110"
                >
                  {s.emoji}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold font-heading mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link)}
                    className="text-gray-400 text-sm hover:text-accent transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-primary rounded-full group-hover:bg-accent transition-colors" />
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold font-heading mb-5 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <span className="text-gray-400 text-sm hover:text-accent transition-colors duration-200 flex items-center gap-2 group cursor-default">
                    <span className="w-1 h-1 bg-primary rounded-full group-hover:bg-accent transition-colors" />
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-bold font-heading mb-5 text-sm uppercase tracking-wider">Products</h4>
            <ul className="space-y-2.5 mb-8">
              {products.map((p) => (
                <li key={p}>
                  <span className="text-gray-400 text-sm hover:text-accent transition-colors duration-200 flex items-center gap-2 group cursor-default">
                    <span className="w-1 h-1 bg-accent rounded-full group-hover:bg-primary transition-colors" />
                    {p}
                  </span>
                </li>
              ))}
            </ul>

            {/* Team */}
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Our Team</p>
              <div className="space-y-3">
                {[
                  { name: 'Bhavesh Gupta', role: 'Founder & Director' },
                  { name: 'Pranjal Mundra', role: 'Full Stack Developer' },
                  { name: 'Aman Dhariwal', role: 'CTO & Fullstack Developer' },
                  { name: 'Goutam Dhariwal', role: 'Fullstack Developer' },
                  { name: 'Rahul Kumar Patel', role: 'DevOps Engineer' },
                  { name: 'Devendra Verma', role: 'Accountant' },
                ].map((m) => {
                  const initials = m.name.split(' ').map(n => n[0]).join('');
                  return (
                    <div key={m.name} className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-[9px] font-black">
                        {initials}
                      </div>
                      <div>
                        <div className="text-xs text-white font-medium">{m.name}</div>
                        <div className="text-[10px] text-gray-500">{m.role}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm text-center">
            © 2026 KGFNextue Software Solution. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-gray-600">
            <span className="hover:text-gray-400 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-gray-400 cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-gray-400 cursor-pointer transition-colors">Sitemap</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <span>Made with</span>
            <span className="text-red-400">❤️</span>
            <span>in Indore, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
