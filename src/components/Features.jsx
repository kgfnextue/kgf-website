import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Cloud, BarChart2, Shield, Smartphone, Zap,
  Users, MapPin, PieChart, Package, Plug, ArrowRight,
} from 'lucide-react';

/* ── Custom animated counter ── */
function useCounter(end, duration = 2000, active = false, decimals = 0) {
  const [count, setCount] = useState(0);
  const frameRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const animate = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(parseFloat((eased * end).toFixed(decimals)));
      if (progress < 1) frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [active, end, duration, decimals]);

  return count;
}

/* ── Individual stat counter card ── */
function StatCard({ stat, active, darkMode }) {
  const count = useCounter(
    stat.val,
    2400,
    active,
    stat.val % 1 !== 0 ? 1 : 0,
  );

  return (
    <div className="stat-card">
      <div className="text-4xl mb-3">{stat.icon}</div>
      <div className="text-4xl font-black font-heading gradient-text mb-2">
        {count}{stat.suffix}
      </div>
      <div className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        {stat.label}
      </div>
    </div>
  );
}

/* ── Data ── */
const features = [
  { icon: <Cloud size={28} />, title: 'Cloud Based', desc: 'Secure cloud infrastructure with 99.9% uptime and automatic backups.', color: 'from-blue-500 to-cyan-500' },
  { icon: <BarChart2 size={28} />, title: 'Real-Time Analytics', desc: 'Live dashboards and business intelligence for data-driven decisions.', color: 'from-purple-500 to-primary' },
  { icon: <Shield size={28} />, title: 'Secure Login', desc: 'Multi-factor authentication, role-based access, and end-to-end encryption.', color: 'from-green-500 to-emerald-500' },
  { icon: <Smartphone size={28} />, title: 'Mobile Friendly', desc: 'Responsive web apps and native mobile applications for iOS and Android.', color: 'from-pink-500 to-rose-500' },
  { icon: <Zap size={28} />, title: 'Fast Performance', desc: 'Optimized for speed with CDN delivery and lazy loading for instant access.', color: 'from-yellow-500 to-amber-500' },
  { icon: <Users size={28} />, title: 'Multi-User Access', desc: 'Granular role and permission management for teams of any size.', color: 'from-teal-500 to-cyan-500' },
  { icon: <MapPin size={28} />, title: 'GPS Tracking', desc: 'Real-time location tracking for field agents, deliveries, and assets.', color: 'from-red-500 to-rose-500' },
  { icon: <PieChart size={28} />, title: 'Reports & Dashboards', desc: 'Customizable reports with export to PDF, Excel, and automated email delivery.', color: 'from-indigo-500 to-violet-600' },
  { icon: <Package size={28} />, title: 'Inventory Management', desc: 'Real-time stock tracking, low stock alerts, and batch/expiry management.', color: 'from-orange-500 to-amber-600' },
  { icon: <Plug size={28} />, title: 'Easy Integration', desc: 'REST API-first architecture for seamless integration with ERP and 3rd-party tools.', color: 'from-violet-500 to-purple-700' },
];

const stats = [
  { val: 50, suffix: '+', label: 'Happy Clients', icon: '🏆' },
  { val: 10, suffix: '+', label: 'SaaS Products', icon: '💻' },
  { val: 99.9, suffix: '%', label: 'Uptime SLA', icon: '⚡' },
  { val: 5, suffix: '+', label: 'Years of Innovation', icon: '🚀' },
];

/* ── Stats row ── */
function StatsSection({ darkMode }) {
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section
      ref={statsRef}
      className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gradient-to-r from-primary/5 via-white to-accent/5'}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
            >
              <StatCard stat={stat} active={statsInView} darkMode={darkMode} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Features grid ── */
export default function Features({ darkMode }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <>
      <StatsSection darkMode={darkMode} />

      <section id="features" className={`section-padding ${darkMode ? 'bg-gray-950' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-6">
              <span className="text-primary text-sm font-semibold">Platform Capabilities</span>
            </div>
            <h2 className={`text-4xl lg:text-5xl font-black font-heading mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Powerful <span className="gradient-text">Features</span>
            </h2>
            <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Everything your business needs to operate efficiently, scale rapidly, and stay competitive in today's digital world.
            </p>
          </motion.div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ delay: i * 0.08 }}
                className={`relative group p-6 rounded-2xl cursor-default transition-all duration-300 hover-lift ${
                  darkMode
                    ? 'bg-white/5 border border-white/10 hover:border-primary/50'
                    : 'bg-white border border-gray-100 shadow-sm hover:shadow-purple-100 hover:border-purple-200'
                }`}
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${feat.color} mb-4 text-white shadow-lg group-hover:scale-110 transition-transform`}>
                  {feat.icon}
                </div>
                <h3 className={`text-sm font-bold font-heading mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {feat.title}
                </h3>
                <p className={`text-xs leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {feat.desc}
                </p>
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feat.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 1 }}
            className="text-center mt-16"
          >
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary text-base"
            >
              Start Your Free Demo <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
