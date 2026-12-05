import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Package,
  IndianRupee,
  Store,
  TrendingUp,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { navigateToSection } from '../navigation';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center overflow-hidden hero-surface pt-24 pb-16"
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-1.5 mb-6"
            >
              <ShieldCheck size={15} className="text-teal-300" />
              <span className="text-slate-200 text-xs sm:text-sm font-medium">
                Automotive aftermarket technology
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold font-heading text-white leading-[1.12] tracking-tight mb-6"
            >
              Move your automotive business{' '}
              <span className="gradient-text-hero">forward.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-xl"
            >
              Connected software for distributors, manufacturers, dealers, and service
              networks. Simplify operations, empower sales teams, and build stronger
              customer relationships.
            </motion.p>

            {/* Key value points */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-slate-300 mb-9"
            >
              {[
                'Connected operations',
                'Clearer decisions',
                'Better experiences',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-teal-300 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <button
                type="button"
                onClick={() => navigateToSection('#contact')}
                className="btn-primary text-sm sm:text-base"
              >
                Schedule a Free Demo <ArrowRight size={18} />
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('#products')}
                className="btn-outline-light text-sm sm:text-base"
              >
                Explore Products
              </button>
            </motion.div>

            {/* Trust metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10 max-w-md"
            >
              {[
                { num: '10+', label: 'SaaS Products' },
                { num: '50+', label: 'Enterprise Clients' },
                { num: '5+ Yrs', label: 'Industry Experience' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold font-heading text-white">{stat.num}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Executive Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="lg:col-span-6 relative min-w-0"
          >
            <div className="relative bg-slate-900/90 backdrop-blur-xl border border-white/15 rounded-2xl p-3 sm:p-6 shadow-2xl">
              {/* Browser top bar */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="ml-2 sm:ml-3 text-[9px] sm:text-xs text-slate-400 font-mono bg-white/5 px-2 sm:px-3 py-1 rounded-md border border-white/10 truncate">
                    portal.microlence.com
                  </span>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Live Sync
                </span>
              </div>

              {/* KPI Row */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-3.5 mb-4 sm:mb-5">
                {[
                  {
                    label: 'Daily Orders',
                    val: '1,284',
                    delta: '+18%',
                    icon: <Package size={16} className="text-teal-300" />,
                  },
                  {
                    label: 'Active dealers',
                    val: '846',
                    delta: '+8.2%',
                    icon: <Store size={16} className="text-teal-300" />,
                  },
                  {
                    label: 'Sales value',
                    val: '₹42.6L',
                    delta: '+16.4%',
                    icon: <IndianRupee size={16} className="text-teal-300" />,
                  },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="bg-white/[0.04] border border-white/10 rounded-xl p-2 sm:p-3.5 min-w-0"
                  >
                    <div className="flex items-center justify-between mb-2">
                      {kpi.icon}
                      <span className="text-[11px] font-semibold text-emerald-400">
                        {kpi.delta}
                      </span>
                    </div>
                    <div className="text-white font-bold text-base sm:text-lg font-heading leading-none">
                      {kpi.val}
                    </div>
                    <div className="text-slate-400 text-[9px] sm:text-[11px] mt-1 leading-tight">{kpi.label}</div>
                  </div>
                ))}
              </div>

              {/* Revenue Chart */}
              <div className="bg-white/[0.03] border border-white/10 rounded-xl p-3 sm:p-4 mb-4 sm:mb-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <TrendingUp size={14} className="text-teal-300" />
                    Sales performance
                  </div>
                  <span className="text-[11px] text-slate-400">Last 12 Months</span>
                </div>
                <div className="flex items-end gap-1.5 sm:gap-2 h-20 sm:h-24">
                  {[38, 55, 48, 72, 62, 84, 68, 78, 58, 74, 94, 82].map((h, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-t"
                      style={{
                        height: `${h}%`,
                        background:
                          idx === 10
                            ? 'linear-gradient(180deg, #25C7B7 0%, #109E93 100%)'
                            : 'rgba(37, 199, 183, 0.35)',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Recent Dispatch Table */}
              <div className="hidden sm:block space-y-2">
                <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 px-2">
                  <span>Distributor</span>
                  <span>Dispatch Value</span>
                </div>
                {[
                  { name: 'Agarwal Auto Distributors', amount: '₹12,500', status: 'Delivered', badge: 'bg-emerald-500/15 text-emerald-400' },
                  { name: 'SpeedTrack Dealers', amount: '₹8,200', status: 'In Transit', badge: 'bg-sky-500/15 text-sky-400' },
                  { name: 'Central MP Motors', amount: '₹21,000', status: 'Processing', badge: 'bg-amber-500/15 text-amber-400' },
                ].map((order) => (
                  <div
                    key={order.name}
                    className="flex items-center justify-between bg-white/[0.04] border border-white/5 rounded-lg px-3 py-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <MapPin size={13} className="text-slate-400" />
                      <span className="text-xs font-medium text-slate-200">{order.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-white">{order.amount}</span>
                      <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${order.badge}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
