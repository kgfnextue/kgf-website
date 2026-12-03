import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Users, Award, Zap, ArrowRight } from 'lucide-react';
import { navigateToSection } from '../navigation';

const highlights = [
  { icon: <MapPin size={18} />, label: 'Headquartered in Indore, MP' },
  { icon: <Users size={18} />, label: 'FMCG & Automobile Specialists' },
  { icon: <Award size={18} />, label: 'Enterprise-Grade Reliability' },
  { icon: <Zap size={18} />, label: 'Scalable Cloud Architecture' },
];

const teamMembers = [
  {
    name: 'Bhavesh Gupta',
    degree: 'MCA',
    role: 'Founder, Director & Project Manager',
    initials: 'BG',
    gradient: 'from-indigo-600 to-blue-600',
    highlight: true,
  },
  {
    name: 'Pranjal Mundra',
    degree: 'B.Tech',
    role: 'Full Stack Developer',
    initials: 'PM',
    gradient: 'from-violet-600 to-indigo-600',
  },
  {
    name: 'Aman Dhariwal',
    degree: 'MCA',
    role: 'CTO & Full Stack Developer',
    initials: 'AD',
    gradient: 'from-sky-500 to-blue-600',
  },
  {
    name: 'Goutam Dhariwal',
    degree: 'MCA',
    role: 'Full Stack Developer',
    initials: 'GD',
    gradient: 'from-emerald-600 to-teal-600',
  },
  {
    name: 'Rahul Kumar Patel',
    degree: 'B.Tech',
    role: 'DevOps Engineer',
    initials: 'RP',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    name: 'Devendra Verma',
    degree: 'B.Com',
    role: 'Accountant & Finance',
    initials: 'DV',
    gradient: 'from-slate-600 to-slate-800',
  },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.12 });

  return (
    <section id="about" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left - Company Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-card">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-sm">
                  <span className="text-white font-black text-2xl font-heading">M</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading text-slate-900">
                    Microlence Digital Technologies
                  </h3>
                  <p className="text-sm font-medium text-primary">
                    Indore, Madhya Pradesh, India
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { label: 'Founded', val: '2019' },
                  { label: 'SaaS Products', val: '10+' },
                  { label: 'Clients Served', val: '50+' },
                  { label: 'Core Verticals', val: 'FMCG & Auto' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl p-4 bg-slate-50 border border-slate-100"
                  >
                    <div className="text-2xl font-extrabold font-heading gradient-text">
                      {item.val}
                    </div>
                    <div className="text-xs font-medium text-slate-500 mt-1">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Leadership & Engineering Snapshot */}
              <div className="rounded-xl p-4 bg-indigo-50/70 border border-indigo-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {teamMembers.map((m) => (
                      <div
                        key={m.name}
                        title={`${m.name} — ${m.role}`}
                        className={`w-8 h-8 rounded-full ring-2 ring-white bg-gradient-to-br ${m.gradient} flex items-center justify-center text-white text-[10px] font-bold`}
                      >
                        {m.initials}
                      </div>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-slate-700">
                    Dedicated Engineering &amp; Delivery Team
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-indigo-50 border border-indigo-100 rounded-full px-3.5 py-1 mb-4">
              About Our Company
            </span>

            <h2 className="text-3xl lg:text-4xl font-extrabold font-heading text-slate-900 mb-5 leading-tight">
              Technology Partner for <span className="gradient-text">Modern Distribution</span> &amp; Enterprises
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-5">
              Microlence Digital Technologies (<strong className="text-slate-900 font-semibold">Microlence</strong>) is a B2B software engineering company based in{' '}
              <strong className="text-slate-900 font-semibold">Indore, Madhya Pradesh</strong>,
              specializing in enterprise SaaS platforms for the FMCG and Automobile industries.
            </p>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-8">
              We build scalable, secure, and intuitive systems including Distributor Management
              Systems (DMS), Sales Force Automation (SFA), Dealer Loyalty Platforms, Retailer
              Delivery Apps, Society Management, and Gym ERPs tailored for growing Indian businesses.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-8">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200"
                >
                  <div className="text-primary flex-shrink-0">{h.icon}</div>
                  <span className="text-sm font-medium text-slate-700">{h.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3.5">
              <button type="button" onClick={() => navigateToSection('#services')} className="btn-primary text-sm">
                Explore Services <ArrowRight size={16} />
              </button>
              <button type="button" onClick={() => navigateToSection('#contact')} className="btn-outline text-sm">
                Get In Touch
              </button>
            </div>
          </motion.div>
        </div>

        {/* Team Subsection */}
        <div className="mt-20 pt-16 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-indigo-50 border border-indigo-100 rounded-full px-3.5 py-1 mb-3">
              Leadership &amp; Team
            </span>
            <h3 className="text-2xl lg:text-3xl font-extrabold font-heading text-slate-900">
              Meet the Team Behind <span className="gradient-text">Microlence</span>
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-slate-500">
              Experienced software engineers, architects, and operations specialists committed to dependable delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="enterprise-card p-6"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${m.gradient} flex items-center justify-center text-white font-bold text-base font-heading shadow-sm flex-shrink-0`}
                  >
                    {m.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-base font-bold font-heading text-slate-900 truncate">
                        {m.name}
                      </h4>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                        {m.degree}
                      </span>
                    </div>
                    <p
                      className={`text-xs mt-1.5 font-medium leading-relaxed ${m.highlight ? 'text-primary font-semibold' : 'text-slate-500'
                        }`}
                    >
                      {m.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
