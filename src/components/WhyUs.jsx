import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  ArrowRight,
  Briefcase,
  Palette,
  Server,
  Headphones,
  Lock,
  Code2,
  BadgeIndianRupee,
  Users,
} from 'lucide-react';
import { navigateToSection } from '../navigation';

const reasons = [
  {
    icon: <Briefcase size={22} />,
    title: 'Domain Expertise',
    desc: 'Over 5 years of specialized experience building software for FMCG distribution networks and automotive dealerships.',
    color: 'text-indigo-600 bg-indigo-50',
  },
  {
    icon: <Palette size={22} />,
    title: 'Intuitive User Experience',
    desc: 'Clean, practical interfaces designed for field sales reps, warehouse staff, and business owners alike.',
    color: 'text-sky-600 bg-sky-50',
  },
  {
    icon: <Server size={22} />,
    title: 'Scalable Architecture',
    desc: 'Cloud-native backend engineered to grow smoothly from a single distributor to thousands of active outlets.',
    color: 'text-emerald-600 bg-emerald-50',
  },
  {
    icon: <Headphones size={22} />,
    title: 'Responsive Support',
    desc: 'Dedicated onboarding, training, and rapid technical support to keep your daily operations uninterrupted.',
    color: 'text-amber-600 bg-amber-50',
  },
  {
    icon: <Lock size={22} />,
    title: 'Data Security',
    desc: 'HTTPS encryption, role-based access control, and automated backups to safeguard your business data.',
    color: 'text-rose-600 bg-rose-50',
  },
  {
    icon: <Code2 size={22} />,
    title: 'Tailored Customization',
    desc: 'Flexible workflows adapted to your pricing schemes, GST rules, and regional distribution hierarchy.',
    color: 'text-violet-600 bg-violet-50',
  },
  {
    icon: <BadgeIndianRupee size={22} />,
    title: 'Transparent Pricing',
    desc: 'Enterprise capabilities at clear, predictable pricing plans designed for growing Indian enterprises.',
    color: 'text-teal-600 bg-teal-50',
  },
  {
    icon: <Users size={22} />,
    title: 'Dedicated Delivery Team',
    desc: 'Work directly with experienced engineers and project managers invested in your long-term growth.',
    color: 'text-slate-700 bg-slate-100',
  },
];

export default function WhyUs() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-indigo-50 border border-indigo-100 rounded-full px-3.5 py-1 mb-4">
            Why Microlence
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold font-heading text-slate-900 mb-4">
            Why Businesses <span className="gradient-text">Choose Us</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-500">
            We build dependable technology partnerships focused on measurable operational efficiency.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.05 }}
              className="enterprise-card p-6 flex items-start gap-4"
            >
              <div className={`flex-shrink-0 w-11 h-11 rounded-xl ${reason.color} flex items-center justify-center`}>
                {reason.icon}
              </div>
              <div>
                <h3 className="text-base font-bold font-heading text-slate-900 mb-1.5">
                  {reason.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {reason.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Executive CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.35 }}
          className="mt-14 rounded-2xl bg-gradient-to-r from-indigo-600 to-teal-700 p-8 sm:p-12 text-center text-white shadow-card"
        >
          <h3 className="text-2xl sm:text-3xl font-extrabold font-heading mb-3">
            Ready to Modernize Your Operations?
          </h3>
          <p className="text-indigo-100 text-base sm:text-lg mb-8 max-w-xl mx-auto">
            Join 50+ businesses using Microlence platforms to streamline sales, billing, and distribution.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => navigateToSection('#contact')}
              className="bg-white text-primary font-bold px-7 py-3.5 rounded-xl hover:bg-slate-50 shadow-md transition-all inline-flex items-center gap-2 font-heading text-sm"
            >
              Request a Free Demo <ArrowRight size={17} />
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('#portfolio')}
              className="btn-outline-light text-sm"
            >
              View Case Studies
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
