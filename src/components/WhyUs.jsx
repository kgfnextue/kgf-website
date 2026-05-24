import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Briefcase, Palette, Server, HeadphonesIcon, Lock, Code2, DollarSign, Users } from 'lucide-react';

const reasons = [
  {
    icon: <Briefcase size={24} />,
    title: 'Industry Experience',
    desc: 'Deep domain expertise in FMCG and Automobile industries with 5+ years of building specialized SaaS platforms.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
  },
  {
    icon: <Palette size={24} />,
    title: 'Modern UI/UX',
    desc: 'Pixel-perfect, intuitive interfaces designed for real users — not just engineers. Beautiful and functional.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
  },
  {
    icon: <Server size={24} />,
    title: 'Scalable Architecture',
    desc: 'Cloud-native, microservices-ready architecture that grows seamlessly from 10 to 10,000+ users.',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
  },
  {
    icon: <HeadphonesIcon size={24} />,
    title: 'Fast Support',
    desc: 'Dedicated support team with rapid response times. We\'re with you 24/7 to ensure your operations run smoothly.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
  },
  {
    icon: <Lock size={24} />,
    title: 'Secure Systems',
    desc: 'Enterprise-grade security with data encryption, SSL, role-based access, and regular security audits.',
    color: 'text-red-400',
    bg: 'bg-red-500/10',
  },
  {
    icon: <Code2 size={24} />,
    title: 'Custom Development',
    desc: 'Fully bespoke solutions tailored to your exact business workflow, not generic off-the-shelf software.',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
  },
  {
    icon: <DollarSign size={24} />,
    title: 'Affordable Pricing',
    desc: 'Enterprise-quality software at startup-friendly pricing. Transparent, flexible plans with no hidden costs.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    icon: <Users size={24} />,
    title: 'Dedicated Team',
    desc: 'A passionate team of developers and domain experts fully committed to your product\'s success and growth.',
    color: 'text-pink-400',
    bg: 'bg-pink-500/10',
  },
];

export default function WhyUs({ darkMode }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className={`section-padding ${darkMode ? 'section-dark' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-accent text-sm font-semibold">Why KGFNextue?</span>
          </div>
          <h2 className={`text-4xl lg:text-5xl font-black font-heading mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Why <span className="gradient-text">Choose Us?</span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            We don't just build software — we build long-term digital partnerships that drive measurable business growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="why-card group"
            >
              <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${reason.bg} flex items-center justify-center ${reason.color} group-hover:scale-110 transition-transform`}>
                {reason.icon}
              </div>
              <div>
                <h3 className={`text-lg font-bold font-heading mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {reason.title}
                </h3>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {reason.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9 }}
          className="mt-16 cta-section rounded-3xl p-10 text-center overflow-hidden"
        >
          <div className="relative z-10">
            <h3 className="text-3xl font-black font-heading text-white mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
              Join 50+ businesses already using KGFNextue Software platforms to grow faster and operate smarter.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-primary font-bold px-8 py-4 rounded-full hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 font-heading"
              >
                Request a Free Demo <ArrowRight size={18} />
              </button>
              <button
                onClick={() => document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline border-white text-white hover:bg-white hover:text-primary"
              >
                View Portfolio
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
