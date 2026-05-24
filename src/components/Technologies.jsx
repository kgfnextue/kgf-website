import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const technologies = [
  { name: 'HTML5', emoji: '🌐', color: 'from-orange-500 to-red-500' },
  { name: 'CSS3', emoji: '🎨', color: 'from-blue-500 to-cyan-500' },
  { name: 'JavaScript', emoji: '⚡', color: 'from-yellow-400 to-amber-500' },
  { name: 'React', emoji: '⚛️', color: 'from-cyan-400 to-blue-500' },
  { name: 'Node.js', emoji: '🟢', color: 'from-green-500 to-emerald-600' },
  { name: 'Python', emoji: '🐍', color: 'from-blue-600 to-indigo-600' },
  { name: 'MySQL', emoji: '🗄️', color: 'from-orange-400 to-blue-600' },
  { name: 'Firebase', emoji: '🔥', color: 'from-yellow-500 to-orange-600' },
  { name: 'AWS', emoji: '☁️', color: 'from-orange-500 to-yellow-500' },
  { name: 'Bootstrap', emoji: '🅱️', color: 'from-purple-600 to-violet-700' },
];

export default function Technologies({ darkMode }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section className={`section-padding ${darkMode ? 'bg-gray-950' : 'bg-white'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-primary text-sm font-semibold">Our Stack</span>
          </div>
          <h2 className={`text-4xl lg:text-5xl font-black font-heading mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Technologies <span className="gradient-text">We Use</span>
          </h2>
          <p className={`text-lg max-w-xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Built with the most reliable, modern, and battle-tested technologies in the industry.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, type: 'spring', stiffness: 100 }}
              className="tech-badge group"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${tech.color} flex items-center justify-center text-2xl mb-3 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                {tech.emoji}
              </div>
              <span className={`text-sm font-semibold text-center ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Bottom decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
        />
      </div>
    </section>
  );
}
