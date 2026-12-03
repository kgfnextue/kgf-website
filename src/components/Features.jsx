import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Cloud,
  BarChart2,
  Shield,
  Smartphone,
  Zap,
  Users,
  MapPin,
  PieChart,
  Package,
  Plug,
  ArrowRight,
  Award,
  Layers,
  Activity,
  Clock,
} from 'lucide-react';
import { navigateToSection } from '../navigation';

function useCounter(end, duration = 1800, active = false, decimals = 0) {
  const [count, setCount] = useState(0);
  const frameRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((eased * end).toFixed(decimals)));
      if (progress < 1) frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [active, end, duration, decimals]);

  return count;
}

function StatCard({ stat, active }) {
  const count = useCounter(
    stat.val,
    1800,
    active,
    stat.val % 1 !== 0 ? 1 : 0,
  );

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center">
      <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-indigo-50 text-primary border border-indigo-100 mb-3">
        {stat.icon}
      </div>
      <div className="text-3xl sm:text-4xl font-extrabold font-heading gradient-text mb-1">
        {count}{stat.suffix}
      </div>
      <div className="text-sm font-medium text-slate-600">{stat.label}</div>
    </div>
  );
}

const features = [
  { icon: <Cloud size={22} />, title: 'Cloud Infrastructure', desc: 'Managed cloud hosting with 99.9% uptime and automated daily backups.', accent: 'bg-sky-50 text-sky-600' },
  { icon: <BarChart2 size={22} />, title: 'Real-Time Analytics', desc: 'Live executive dashboards for secondary sales, stock, and collections.', accent: 'bg-indigo-50 text-indigo-600' },
  { icon: <Shield size={22} />, title: 'Enterprise Security', desc: 'Role-based access controls, encrypted sessions, and audit logging.', accent: 'bg-emerald-50 text-emerald-600' },
  { icon: <Smartphone size={22} />, title: 'Mobile Ready', desc: 'Responsive web portals paired with dedicated Android field apps.', accent: 'bg-rose-50 text-rose-600' },
  { icon: <Zap size={22} />, title: 'Fast Performance', desc: 'Optimized queries and lightweight assets built for low-bandwidth regions.', accent: 'bg-amber-50 text-amber-600' },
  { icon: <Users size={22} />, title: 'Multi-User Roles', desc: 'Granular permissions for admins, distributors, sales reps, and retailers.', accent: 'bg-teal-50 text-teal-600' },
  { icon: <MapPin size={22} />, title: 'GPS Field Tracking', desc: 'Geo-tagged outlet check-ins, beat tracking, and delivery verification.', accent: 'bg-red-50 text-red-600' },
  { icon: <PieChart size={22} />, title: 'Custom Reports', desc: 'One-click GST, ledger, and sales exports in PDF and Excel formats.', accent: 'bg-violet-50 text-violet-600' },
  { icon: <Package size={22} />, title: 'Inventory Control', desc: 'Batch tracking, expiry alerts, and multi-godown stock visibility.', accent: 'bg-orange-50 text-orange-600' },
  { icon: <Plug size={22} />, title: 'API Integrations', desc: 'Clean REST APIs for Tally, accounting ERPs, and payment gateways.', accent: 'bg-slate-100 text-slate-700' },
];

const stats = [
  { val: 50, suffix: '+', label: 'Enterprise Clients', icon: <Award size={20} /> },
  { val: 10, suffix: '+', label: 'SaaS Products', icon: <Layers size={20} /> },
  { val: 99.9, suffix: '%', label: 'Uptime SLA', icon: <Activity size={20} /> },
  { val: 5, suffix: '+', label: 'Years of Delivery', icon: <Clock size={20} /> },
];

export default function Features() {
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section id="features" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Metrics Strip */}
        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08 }}
            >
              <StatCard stat={stat} active={statsInView} />
            </motion.div>
          ))}
        </div>

        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-indigo-50 border border-indigo-100 rounded-full px-3.5 py-1 mb-4">
            Platform Capabilities
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold font-heading text-slate-900 mb-4">
            Core <span className="gradient-text">Platform Features</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-500">
            Built for reliability, speed, and day-to-day clarity across every level of your supply chain.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.04 }}
              className="enterprise-card p-6"
            >
              <div className={`inline-flex items-center justify-center w-11 h-11 rounded-xl ${feat.accent} mb-4`}>
                {feat.icon}
              </div>
              <h3 className="text-sm font-bold font-heading text-slate-900 mb-2">
                {feat.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <button
            type="button"
            onClick={() => navigateToSection('#contact')}
            className="btn-primary text-sm sm:text-base"
          >
            Book a Live Walkthrough <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
