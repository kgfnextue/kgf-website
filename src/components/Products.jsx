import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronLeft, ChevronRight, CheckCircle, ArrowRight } from 'lucide-react';

const products = [
  {
    id: 1,
    title: 'FMCG DMS Platform',
    subtitle: 'Distributor Management System',
    emoji: '📦',
    gradient: 'from-purple-600 via-primary to-indigo-700',
    features: ['Real-Time Inventory Tracking', 'Secondary Sales Automation', 'Digital Invoicing & GST', 'Route Planning & Beat Mapping', 'Live Stock Alerts', 'Multi-Warehouse Support'],
    stats: [{ label: 'Orders/Day', val: '500+' }, { label: 'Uptime', val: '99.9%' }, { label: 'Users', val: '1000+' }],
  },
  {
    id: 2,
    title: 'Retailer Delivery APK',
    subtitle: 'Mobile Delivery Tracking App',
    emoji: '🚚',
    gradient: 'from-cyan-600 via-blue-600 to-indigo-600',
    features: ['Live GPS Tracking', 'Digital Proof of Delivery', 'In-App Payment Collection', 'Route Optimization', 'Offline Mode Support', 'Push Notifications'],
    stats: [{ label: 'Deliveries', val: '2000+' }, { label: 'Rating', val: '4.8★' }, { label: 'Cities', val: '15+' }],
  },
  {
    id: 3,
    title: 'Automobile Loyalty System',
    subtitle: 'Dealer Loyalty & Rewards Platform',
    emoji: '🚗',
    gradient: 'from-rose-600 via-pink-600 to-purple-700',
    features: ['Points & Rewards Engine', 'Dealer Scorecards', 'Vehicle Service Tracking', 'Mechanic Incentive Programs', 'Digital Gift Vouchers', 'Analytics Dashboard'],
    stats: [{ label: 'Dealers', val: '200+' }, { label: 'Points Issued', val: '1M+' }, { label: 'Redemptions', val: '50K+' }],
  },
  {
    id: 4,
    title: 'Society Management App',
    subtitle: 'Smart Society Digital Platform',
    emoji: '🏢',
    gradient: 'from-teal-600 via-emerald-600 to-green-700',
    features: ['Resident Portal & App', 'Maintenance Billing Automation', 'Visitor Gate Management', 'Amenity Booking System', 'Society Notice Board', 'Complaint Management'],
    stats: [{ label: 'Societies', val: '30+' }, { label: 'Residents', val: '5000+' }, { label: 'Tickets Resolved', val: '10K+' }],
  },
  {
    id: 5,
    title: 'Gym ERP Software',
    subtitle: 'Complete Gym Management System',
    emoji: '💪',
    gradient: 'from-orange-600 via-red-600 to-rose-700',
    features: ['Member Biometric Attendance', 'Fee & Subscription Management', 'Trainer Scheduling', 'Diet & Workout Plans', 'Equipment Inventory', 'Revenue Analytics'],
    stats: [{ label: 'Members', val: '3000+' }, { label: 'Gyms Live', val: '20+' }, { label: 'Retention', val: '92%' }],
  },
];

export default function Products({ darkMode }) {
  const [current, setCurrent] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const prev = () => setCurrent((c) => (c - 1 + products.length) % products.length);
  const next = () => setCurrent((c) => (c + 1) % products.length);
  const product = products[current];

  return (
    <section id="products" className={`section-padding ${darkMode ? 'section-dark' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-accent text-sm font-semibold">Our Products</span>
          </div>
          <h2 className={`text-4xl lg:text-5xl font-black font-heading mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Product <span className="gradient-text">Showcase</span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Explore our flagship SaaS products engineered for performance, scale, and real business outcomes.
          </p>
        </motion.div>

        {/* Tab Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {products.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setCurrent(i)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                i === current
                  ? 'bg-primary text-white shadow-glow-purple'
                  : darkMode
                  ? 'bg-white/10 text-gray-300 hover:bg-primary/20'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary'
              }`}
            >
              {p.emoji} {p.title.split(' ')[0]} {p.title.split(' ')[1]}
            </button>
          ))}
        </motion.div>

        {/* Product Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className={`rounded-3xl overflow-hidden ${darkMode ? 'glass-card border border-primary/20' : 'bg-white shadow-2xl border border-purple-100'}`}
          >
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Left - Info */}
              <div className="p-10 lg:p-14">
                <div className="text-5xl mb-6">{product.emoji}</div>
                <h3 className={`text-3xl font-black font-heading mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {product.title}
                </h3>
                <p className={`text-sm font-medium mb-8 ${darkMode ? 'text-accent' : 'text-primary'}`}>
                  {product.subtitle}
                </p>

                {/* Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                  {product.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-3">
                      <CheckCircle size={16} className="text-accent flex-shrink-0" />
                      <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {product.stats.map((s) => (
                    <div key={s.label} className={`text-center p-3 rounded-xl ${darkMode ? 'bg-white/5' : 'bg-purple-50'}`}>
                      <div className="text-xl font-black font-heading gradient-text">{s.val}</div>
                      <div className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{s.label}</div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-primary"
                >
                  Get a Demo <ArrowRight size={18} />
                </button>
              </div>

              {/* Right - Visual */}
              <div className={`relative flex items-center justify-center p-10 bg-gradient-to-br ${product.gradient}`}>
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/30 rounded-full blur-3xl" />
                  <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-white/20 rounded-full blur-2xl" />
                </div>

                {/* Mock UI */}
                <div className="relative w-full max-w-sm">
                  <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-2xl">
                    <div className="flex items-center gap-2 mb-5">
                      <div className="w-2 h-2 rounded-full bg-red-400/80" />
                      <div className="w-2 h-2 rounded-full bg-yellow-400/80" />
                      <div className="w-2 h-2 rounded-full bg-green-400/80" />
                      <div className="flex-1 h-5 bg-white/20 rounded-md ml-2" />
                    </div>
                    <div className="space-y-3">
                      {[80, 60, 90, 45, 70].map((w, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-6 h-6 bg-white/20 rounded" />
                          <div className="h-3 bg-white/30 rounded-full" style={{ width: `${w}%` }} />
                          <div className="w-12 h-3 bg-white/20 rounded-full ml-auto" />
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 h-16 bg-white/10 rounded-xl flex items-center justify-center">
                      <span className="text-white/60 text-xs">Analytics Chart</span>
                    </div>
                  </div>

                  <div className="absolute -top-3 -right-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-2">
                    <span className="text-white text-xs font-semibold">Live ✓</span>
                  </div>
                </div>

                {/* Emoji large */}
                <div className="absolute bottom-6 right-6 text-6xl opacity-20">{product.emoji}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={prev}
            className={`p-3 rounded-full transition-all ${darkMode ? 'bg-white/10 hover:bg-primary/30 text-white' : 'bg-white border border-gray-200 hover:border-primary text-gray-600 hover:text-primary shadow-sm'}`}
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {products.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === current ? 'bg-primary w-8' : darkMode ? 'bg-white/30' : 'bg-gray-300'}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className={`p-3 rounded-full transition-all ${darkMode ? 'bg-white/10 hover:bg-primary/30 text-white' : 'bg-white border border-gray-200 hover:border-primary text-gray-600 hover:text-primary shadow-sm'}`}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
