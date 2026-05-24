import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Users, Award, Zap, ArrowRight } from 'lucide-react';

const highlights = [
  { icon: <MapPin size={20} />, label: 'Based in Indore, MP' },
  { icon: <Users size={20} />, label: 'FMCG & Automobile Experts' },
  { icon: <Award size={20} />, label: 'Enterprise-Grade Solutions' },
  { icon: <Zap size={20} />, label: 'Scalable & Secure Platforms' },
];

const teamMembers = [
  {
    name: 'Bhavesh Gupta',
    degree: 'MCA',
    role: 'Founder & Director & Project Manager & Software Developer',
    initials: 'BG',
    gradient: 'from-blue-600 via-indigo-600 to-purple-600',
    highlight: true,
  },
  {
    name: 'Pranjal Mundra',
    degree: 'B.Tech',
    role: 'Full Stack Developer',
    initials: 'PM',
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    name: 'Aman Dhariwal',
    degree: 'MCA',
    role: 'CTO & Fullstack Developer',
    initials: 'AD',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    name: 'Goutam Dhariwal',
    degree: 'MCA',
    role: 'Fullstack Developer',
    initials: 'GD',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    name: 'Rahul Kumar Patel',
    degree: 'B.Tech',
    role: 'DevOps Engineer',
    initials: 'RP',
    gradient: 'from-orange-500 to-red-600',
  },
  {
    name: 'Devendra Verma',
    degree: 'B.Com',
    role: 'Accountant',
    initials: 'DV',
    gradient: 'from-fuchsia-500 to-purple-600',
  },
];

export default function About({ darkMode }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="about" className={`section-padding ${darkMode ? 'section-dark' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main card */}
            <div className={`relative rounded-3xl p-8 overflow-hidden ${darkMode ? 'glass-card border border-primary/20' : 'bg-white shadow-2xl border border-purple-100'}`}>
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -translate-y-32 translate-x-32" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full translate-y-24 -translate-x-24" />

              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-light mb-6 shadow-glow-purple">
                  <span className="text-white font-black text-2xl font-heading">K</span>
                </div>
                <h3 className={`text-2xl font-bold font-heading mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>KGFNextue Software Solution</h3>
                <p className="text-primary font-medium mb-6">Indore, Madhya Pradesh, India</p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { label: 'Founded', val: '2019' },
                    { label: 'Products', val: '10+' },
                    { label: 'Clients Served', val: '50+' },
                    { label: 'Industries', val: '2+' },
                  ].map((item) => (
                    <div key={item.label} className={`rounded-xl p-4 ${darkMode ? 'bg-white/5' : 'bg-purple-50'}`}>
                      <div className="text-2xl font-black font-heading gradient-text">{item.val}</div>
                      <div className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{item.label}</div>
                    </div>
                  ))}
                </div>

                {/* Team */}
                <div className={`rounded-xl p-4 ${darkMode ? 'bg-primary/10 border border-primary/20' : 'bg-purple-50 border border-purple-100'}`}>
                  <p className={`text-xs font-semibold mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>OUR TEAM</p>
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-3 overflow-hidden">
                      {teamMembers.map((m, i) => (
                        <div 
                          key={m.name} 
                          title={`${m.name} (${m.role})`}
                          className={`inline-block w-8 h-8 rounded-full ring-2 ${darkMode ? 'ring-gray-900' : 'ring-white'} bg-gradient-to-br ${m.gradient} flex items-center justify-center text-white text-[10px] font-black shadow-lg cursor-pointer transform hover:-translate-y-1 transition-all`}
                        >
                          {m.initials}
                        </div>
                      ))}
                    </div>
                    <span className={`text-xs font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      6+ Professional Experts
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 glass-card border border-accent/30 px-5 py-3 shadow-glow-cyan"
            >
              <div className="text-xs text-gray-400">Trusted by</div>
              <div className="text-accent font-bold">50+ Businesses</div>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-6">
              <span className="text-primary text-sm font-semibold">Who We Are</span>
            </div>

            <h2 className={`text-4xl lg:text-5xl font-black font-heading mb-6 leading-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              About <span className="gradient-text">KGFNextue Software</span> Solution
            </h2>

            <p className={`text-lg leading-relaxed mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              KGFNextue Software Solution is a technology company based in <strong className="text-primary">Indore, Madhya Pradesh</strong>, specializing in SaaS products for FMCG and Automobile industries.
            </p>

            <p className={`text-base leading-relaxed mb-10 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              We build scalable, secure, and user-friendly digital platforms including DMS, SFA, Loyalty Systems, Retailer Delivery Applications, Society Management Platforms, Gym Management Systems, and custom business applications. Our mission is to digitally transform businesses across India with cutting-edge technology.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className={`flex items-center gap-3 p-4 rounded-xl ${darkMode ? 'bg-primary/10 border border-primary/20' : 'bg-purple-50 border border-purple-100'}`}
                >
                  <div className="text-primary">{h.icon}</div>
                  <span className={`text-sm font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{h.label}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-4">
              <button onClick={() => scrollTo('#services')} className="btn-primary">
                Our Services <ArrowRight size={18} />
              </button>
              <button onClick={() => scrollTo('#contact')} className="btn-outline">
                Get In Touch
              </button>
            </div>
          </motion.div>
        </div>

        {/* Team Grid Subsection */}
        <div className="mt-24 border-t border-purple-500/10 pt-16">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-4">
              <span className="text-primary text-sm font-semibold">Our Experts</span>
            </div>
            <h3 className={`text-3xl lg:text-4xl font-black font-heading ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Meet the <span className="gradient-text">Brilliant Minds</span> Behind KGFNextue
            </h3>
            <p className={`mt-3 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              A team of passionate developers, engineers, and financial professionals committed to driving enterprise innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative rounded-3xl p-6 overflow-hidden group transition-all duration-300 hover:-translate-y-2 ${
                  darkMode 
                    ? 'glass-card border border-white/5 hover:border-primary/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]' 
                    : 'bg-white border border-purple-100 hover:border-purple-300 shadow-xl shadow-purple-500/5'
                }`}
              >
                {/* Background ambient light */}
                <div className={`absolute -top-12 -right-12 w-24 h-24 rounded-full bg-gradient-to-br ${m.gradient} opacity-15 group-hover:scale-150 transition-transform duration-500 blur-xl`} />

                <div className="flex items-start gap-4 relative z-10">
                  {/* Initials Avatar */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${m.gradient} flex items-center justify-center text-white font-black text-xl font-heading shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                    {m.initials}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className={`text-lg font-black font-heading truncate ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {m.name}
                      </h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        darkMode ? 'bg-primary/20 text-accent border border-accent/20' : 'bg-purple-100 text-primary border border-purple-200'
                      }`}>
                        {m.degree}
                      </span>
                    </div>

                    <p className={`text-xs mt-2 font-semibold leading-relaxed tracking-wider uppercase ${
                      m.highlight 
                        ? 'text-accent' 
                        : darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>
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
