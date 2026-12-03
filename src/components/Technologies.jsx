import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Code2,
  Cpu,
  Database,
  Cloud,
  Flame,
  Layers,
  Smartphone,
  Server,
  Globe,
  Terminal,
} from 'lucide-react';

const technologies = [
  { name: 'React', category: 'Frontend', icon: <Code2 size={22} />, accent: 'bg-sky-50 text-sky-600' },
  { name: 'Node.js', category: 'Backend', icon: <Server size={22} />, accent: 'bg-emerald-50 text-emerald-600' },
  { name: 'Python', category: 'Services & AI', icon: <Terminal size={22} />, accent: 'bg-indigo-50 text-indigo-600' },
  { name: 'MySQL', category: 'Database', icon: <Database size={22} />, accent: 'bg-amber-50 text-amber-600' },
  { name: 'AWS', category: 'Cloud Infra', icon: <Cloud size={22} />, accent: 'bg-orange-50 text-orange-600' },
  { name: 'Firebase', category: 'Realtime & Auth', icon: <Flame size={22} />, accent: 'bg-rose-50 text-rose-600' },
  { name: 'JavaScript', category: 'Language', icon: <Cpu size={22} />, accent: 'bg-yellow-50 text-yellow-700' },
  { name: 'HTML5 & CSS3', category: 'Web Standards', icon: <Globe size={22} />, accent: 'bg-blue-50 text-blue-600' },
  { name: 'React Native', category: 'Mobile Apps', icon: <Smartphone size={22} />, accent: 'bg-violet-50 text-violet-600' },
  { name: 'Tailwind CSS', category: 'Design System', icon: <Layers size={22} />, accent: 'bg-teal-50 text-teal-600' },
];

export default function Technologies() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.12 });

  return (
    <section className="section-padding bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-indigo-50 border border-indigo-100 rounded-full px-3.5 py-1 mb-4">
            Technology Stack
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold font-heading text-slate-900 mb-4">
            Modern <span className="gradient-text">Technologies We Use</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-500">
            Built on proven, maintainable frameworks and cloud services for long-term stability.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-5">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.04 }}
              className="enterprise-card p-5 flex flex-col items-center text-center"
            >
              <div className={`w-12 h-12 rounded-xl ${tech.accent} flex items-center justify-center mb-3`}>
                {tech.icon}
              </div>
              <div className="text-sm font-bold font-heading text-slate-900">
                {tech.name}
              </div>
              <div className="text-[11px] font-medium text-slate-500 mt-0.5">
                {tech.category}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
