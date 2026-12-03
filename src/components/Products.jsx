import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ArrowRight,
  Package,
  Truck,
  Award,
  Building2,
  Dumbbell,
} from 'lucide-react';
import { navigateToSection } from '../navigation';

const products = [
  {
    id: 1,
    tabLabel: 'FMCG DMS',
    title: 'FMCG DMS Platform',
    subtitle: 'Distributor Management System',
    icon: <Package size={24} />,
    gradient: 'from-indigo-600 to-teal-700',
    features: [
      'Real-Time Inventory Tracking',
      'Secondary Sales Automation',
      'Digital Invoicing & GST',
      'Route Planning & Beat Mapping',
      'Live Stock Alerts',
      'Multi-Warehouse Support',
    ],
    stats: [
      { label: 'Orders/Day', val: '500+' },
      { label: 'Uptime SLA', val: '99.9%' },
      { label: 'Active Users', val: '1,000+' },
    ],
  },
  {
    id: 2,
    tabLabel: 'Delivery APK',
    title: 'Retailer Delivery APK',
    subtitle: 'Mobile Delivery & Dispatch Tracking',
    icon: <Truck size={24} />,
    gradient: 'from-sky-600 to-indigo-700',
    features: [
      'Live GPS Tracking',
      'Digital Proof of Delivery',
      'In-App Payment Collection',
      'Route Optimization',
      'Offline Sync Support',
      'Automated Alerts',
    ],
    stats: [
      { label: 'Deliveries', val: '2,000+' },
      { label: 'App Rating', val: '4.8 / 5' },
      { label: 'Cities Active', val: '15+' },
    ],
  },
  {
    id: 3,
    tabLabel: 'Auto Loyalty',
    title: 'Automobile Loyalty System',
    subtitle: 'Dealer & Mechanic Rewards Platform',
    icon: <Award size={24} />,
    gradient: 'from-violet-600 to-indigo-700',
    features: [
      'Points & Rewards Engine',
      'Dealer Scorecards',
      'Vehicle Service Tracking',
      'Mechanic Incentive Programs',
      'Digital Gift Vouchers',
      'Executive Analytics',
    ],
    stats: [
      { label: 'Dealers', val: '200+' },
      { label: 'Points Issued', val: '1M+' },
      { label: 'Redemptions', val: '50K+' },
    ],
  },
  {
    id: 4,
    tabLabel: 'Society App',
    title: 'Society Management App',
    subtitle: 'Residential Community Platform',
    icon: <Building2 size={24} />,
    gradient: 'from-teal-600 to-emerald-700',
    features: [
      'Resident Portal & App',
      'Maintenance Billing Automation',
      'Visitor Gate Management',
      'Amenity Booking System',
      'Digital Notice Board',
      'Helpdesk & Complaints',
    ],
    stats: [
      { label: 'Societies', val: '30+' },
      { label: 'Residents', val: '5,000+' },
      { label: 'Tickets Resolved', val: '10K+' },
    ],
  },
  {
    id: 5,
    tabLabel: 'Gym ERP',
    title: 'Gym ERP Software',
    subtitle: 'Fitness Center Operations Suite',
    icon: <Dumbbell size={24} />,
    gradient: 'from-slate-700 to-slate-900',
    features: [
      'Biometric Member Attendance',
      'Fee & Subscription Automation',
      'Trainer Scheduling',
      'Diet & Workout Plans',
      'Equipment Inventory',
      'Revenue Analytics',
    ],
    stats: [
      { label: 'Members', val: '3,000+' },
      { label: 'Gyms Live', val: '20+' },
      { label: 'Renewal Rate', val: '92%' },
    ],
  },
];

export default function Products() {
  const [current, setCurrent] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const prev = () => setCurrent((c) => (c - 1 + products.length) % products.length);
  const next = () => setCurrent((c) => (c + 1) % products.length);
  const product = products[current];

  return (
    <section id="products" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-indigo-50 border border-indigo-100 rounded-full px-3.5 py-1 mb-4">
            Our Products
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold font-heading text-slate-900 mb-4">
            Product <span className="gradient-text">Showcase</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-500">
            Explore our flagship SaaS applications engineered for operational clarity, speed, and measurable ROI.
          </p>
        </motion.div>

        {/* Product Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {products.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setCurrent(i)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                i === current
                  ? 'bg-primary text-white shadow-cta'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-primary/40 hover:text-slate-900'
              }`}
            >
              {p.icon}
              <span>{p.tabLabel}</span>
            </button>
          ))}
        </div>

        {/* Product Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-card"
          >
            <div className="grid lg:grid-cols-2">
              {/* Left - Info */}
              <div className="p-8 sm:p-10 lg:p-12">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 text-primary border border-indigo-100 mb-5">
                  {product.icon}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 mb-1.5">
                  {product.title}
                </h3>
                <p className="text-sm font-semibold text-primary mb-7">
                  {product.subtitle}
                </p>

                {/* Feature Checklist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {product.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2.5">
                      <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0" />
                      <span className="text-sm text-slate-600">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Product Metrics */}
                <div className="grid grid-cols-3 gap-3.5 mb-8">
                  {product.stats.map((s) => (
                    <div
                      key={s.label}
                      className="text-center p-3.5 rounded-xl bg-slate-50 border border-slate-100"
                    >
                      <div className="text-lg sm:text-xl font-extrabold font-heading gradient-text">
                        {s.val}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => navigateToSection('#contact')}
                  className="btn-primary text-sm"
                >
                  Request Product Demo <ArrowRight size={16} />
                </button>
              </div>

              {/* Right - UI Mockup */}
              <div className={`relative flex items-center justify-center p-8 sm:p-10 bg-gradient-to-br ${product.gradient}`}>
                <div className="relative w-full max-w-sm">
                  <div className="bg-slate-950/35 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                      </div>
                      <span className="text-[11px] font-medium text-white/90 bg-white/15 px-2.5 py-0.5 rounded-full">
                        Production Ready
                      </span>
                    </div>

                    <div className="space-y-3 mb-5">
                      {product.features.slice(0, 4).map((feat, idx) => (
                        <div
                          key={feat}
                          className="flex items-center justify-between bg-white/10 rounded-lg px-3.5 py-2.5 border border-white/10"
                        >
                          <span className="text-xs font-medium text-white truncate pr-2">
                            {feat}
                          </span>
                          <span className="text-[11px] font-semibold text-emerald-300 flex-shrink-0">
                            Active #{idx + 1}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white/10 rounded-xl p-3.5 border border-white/10">
                      <div className="flex items-center justify-between text-[11px] text-white/80 mb-2">
                        <span>Operational Efficiency</span>
                        <span className="font-semibold text-white">98.4%</span>
                      </div>
                      <div className="w-full h-2 bg-white/15 rounded-full overflow-hidden">
                        <div className="h-full w-[92%] bg-white rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Navigation */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous product"
            className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-primary text-slate-600 hover:text-primary shadow-sm transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {products.map((p, i) => (
              <button
                key={p.id}
                type="button"
                aria-label={`Select ${p.title}`}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? 'bg-primary w-8' : 'bg-slate-300 w-2 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Next product"
            className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-primary text-slate-600 hover:text-primary shadow-sm transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
