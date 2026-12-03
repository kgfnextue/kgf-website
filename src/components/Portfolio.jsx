import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  ArrowRight,
  Package,
  Building2,
  Dumbbell,
  Truck,
  Award,
  Car,
} from 'lucide-react';
import { navigateToSection } from '../navigation';

const projects = [
  {
    id: 1,
    title: 'FMCG Distribution System',
    category: 'FMCG',
    desc: 'End-to-end distribution platform for a regional FMCG brand managing 500+ distributors across Madhya Pradesh & Chhattisgarh.',
    icon: <Package size={28} />,
    gradient: 'from-indigo-600 to-teal-700',
    tags: ['React', 'Node.js', 'MySQL'],
    stats: '500+ Distributors',
  },
  {
    id: 2,
    title: 'Society Management Platform',
    category: 'Society',
    desc: 'Residential community platform serving 3,000+ flats with automated maintenance billing, gate security, and amenity booking.',
    icon: <Building2 size={28} />,
    gradient: 'from-teal-600 to-emerald-700',
    tags: ['React', 'Firebase', 'Node.js'],
    stats: '3,000+ Residents',
  },
  {
    id: 3,
    title: 'Gym Management Application',
    category: 'Fitness',
    desc: 'Full-featured fitness center ERP with biometric attendance integration, membership renewals, and automated fee reminders.',
    icon: <Dumbbell size={28} />,
    gradient: 'from-slate-700 to-slate-900',
    tags: ['React', 'Python', 'MySQL'],
    stats: '20+ Gyms Live',
  },
  {
    id: 4,
    title: 'Retailer Delivery Application',
    category: 'FMCG',
    desc: 'GPS-enabled Android app for field delivery agents to manage dispatches, capture digital POD, and sync with DMS in real time.',
    icon: <Truck size={28} />,
    gradient: 'from-sky-600 to-indigo-700',
    tags: ['React Native', 'Node.js', 'AWS'],
    stats: '2,000+ Deliveries/Day',
  },
  {
    id: 5,
    title: 'Automobile Loyalty Software',
    category: 'Automobile',
    desc: 'Automotive dealer and mechanic loyalty platform rewarding spare-part purchases with QR points, tiers, and instant payouts.',
    icon: <Award size={28} />,
    gradient: 'from-violet-600 to-indigo-700',
    tags: ['React', 'Node.js', 'MySQL'],
    stats: '200+ Dealers Enrolled',
  },
  {
    id: 6,
    title: 'Auto Spare Parts Ordering Portal',
    category: 'Automobile',
    desc: 'B2B spare-parts catalogue and dealer ordering portal with vehicle compatibility search, GST invoicing, and dispatch alerts.',
    icon: <Car size={28} />,
    gradient: 'from-blue-600 to-cyan-700',
    tags: ['React', 'Node.js', 'AWS'],
    stats: '15,000+ SKUs Managed',
  },
];

const categories = ['All', 'FMCG', 'Automobile', 'Society', 'Fitness'];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-indigo-50 border border-indigo-100 rounded-full px-3.5 py-1 mb-4">
            Selected Work
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold font-heading text-slate-900 mb-4">
            Portfolio &amp; <span className="gradient-text">Deployments</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-500">
            Production platforms deployed for distributors, dealerships, residential communities, and fitness businesses.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-cta'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-primary/40 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ delay: i * 0.05 }}
                className="enterprise-card overflow-hidden flex flex-col"
              >
                {/* Top Banner */}
                <div className={`h-36 bg-gradient-to-br ${project.gradient} p-6 flex items-center justify-between text-white`}>
                  <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center">
                    {project.icon}
                  </div>
                  <span className="text-xs font-semibold bg-white/15 border border-white/20 px-3 py-1 rounded-full">
                    {project.stats}
                  </span>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-indigo-50 text-primary mb-3">
                      {project.category}
                    </span>

                    <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {project.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2.5 py-1 rounded-md font-medium bg-slate-100 text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateToSection('#contact')}
                      className="text-xs font-semibold text-primary hover:text-primary-dark inline-flex items-center gap-1 flex-shrink-0"
                    >
                      Inquire <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <p className="text-sm sm:text-base text-slate-600 mb-4">
            Planning a similar deployment for your organization?
          </p>
          <button
            type="button"
            onClick={() => navigateToSection('#contact')}
            className="btn-primary text-sm"
          >
            Start a Project <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
