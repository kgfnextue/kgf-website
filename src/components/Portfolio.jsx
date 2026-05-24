import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'FMCG Distribution System',
    category: 'FMCG',
    desc: 'Complete end-to-end distribution platform for a leading FMCG company covering 500+ distributors across MP & CG.',
    emoji: '📦',
    gradient: 'from-purple-600 to-indigo-700',
    tags: ['React', 'Node.js', 'MySQL'],
    stats: '500+ Distributors',
  },
  {
    id: 2,
    title: 'Society Management Platform',
    category: 'Society',
    desc: 'Smart digital society platform serving 3,000+ residents with maintenance billing, visitor management, and amenity booking.',
    emoji: '🏢',
    gradient: 'from-teal-500 to-emerald-600',
    tags: ['React', 'Firebase', 'Node.js'],
    stats: '3,000+ Residents',
  },
  {
    id: 3,
    title: 'Gym Management Application',
    category: 'Fitness',
    desc: 'Full-featured gym ERP with biometric attendance, membership management, and automated payment reminders.',
    emoji: '💪',
    gradient: 'from-orange-500 to-red-600',
    tags: ['React', 'Python', 'MySQL'],
    stats: '20+ Gyms Deployed',
  },
  {
    id: 4,
    title: 'Retailer Delivery Application',
    category: 'FMCG',
    desc: 'GPS-enabled mobile app for field agents to manage deliveries, collect payments, and sync with DMS in real time.',
    emoji: '🚚',
    gradient: 'from-blue-500 to-cyan-600',
    tags: ['React Native', 'Node.js', 'AWS'],
    stats: '2,000+ Deliveries/Day',
  },
  {
    id: 5,
    title: 'Loyalty Management Software',
    category: 'Automobile',
    desc: 'Automobile dealer loyalty platform rewarding mechanics and dealers with points, gifts, and performance incentives.',
    emoji: '🏆',
    gradient: 'from-pink-500 to-rose-700',
    tags: ['React', 'Node.js', 'MySQL'],
    stats: '200+ Dealers Enrolled',
  },
];

const categories = ['All', 'FMCG', 'Automobile', 'Society', 'Fitness'];

export default function Portfolio({ darkMode }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className={`section-padding ${darkMode ? 'section-dark' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-primary text-sm font-semibold">Our Work</span>
          </div>
          <h2 className={`text-4xl lg:text-5xl font-black font-heading mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Portfolio & <span className="gradient-text">Projects</span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Real solutions delivering real results. Explore our track record of successful digital transformations.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-glow-purple'
                  : darkMode
                  ? 'bg-white/10 text-gray-300 hover:bg-primary/20 hover:text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.08 }}
                className="portfolio-card group cursor-pointer"
              >
                {/* Card Body */}
                <div className={`h-full rounded-2xl overflow-hidden border transition-all duration-300 ${
                  darkMode
                    ? 'bg-white/5 border-white/10 hover:border-primary/50'
                    : 'bg-white border-gray-100 shadow-md hover:shadow-xl hover:border-purple-200'
                }`}>
                  {/* Top Gradient Banner */}
                  <div className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-4 right-4 w-24 h-24 bg-white/30 rounded-full blur-2xl" />
                      <div className="absolute bottom-4 left-4 w-16 h-16 bg-white/20 rounded-full blur-xl" />
                    </div>
                    <span className="text-7xl relative z-10 group-hover:scale-110 transition-transform duration-300">
                      {project.emoji}
                    </span>

                    {/* Hover Overlay */}
                    <div className="overlay rounded-t-none">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                        <ExternalLink size={22} className="text-white" />
                      </div>
                      <span className="text-white font-semibold text-sm">View Project</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        darkMode ? 'bg-primary/20 text-primary' : 'bg-purple-50 text-primary'
                      }`}>
                        {project.category}
                      </span>
                      <span className={`text-xs font-medium ${darkMode ? 'text-accent' : 'text-primary'}`}>
                        {project.stats}
                      </span>
                    </div>

                    <h3 className={`text-lg font-bold font-heading mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {project.title}
                    </h3>
                    <p className={`text-sm leading-relaxed mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {project.desc}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`text-xs px-2.5 py-1 rounded-lg font-medium ${
                            darkMode ? 'bg-white/10 text-gray-300' : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-14"
        >
          <p className={`text-base mb-5 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Want to see your project here? Let's build something amazing together.
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Start a Project <ArrowRight size={18} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
