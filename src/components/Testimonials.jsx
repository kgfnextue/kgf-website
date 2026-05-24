import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Agarwal',
    role: 'Director, Agarwal FMCG Distributors',
    location: 'Indore, MP',
    avatar: 'RA',
    avatarColor: 'from-purple-500 to-indigo-600',
    rating: 5,
    text: 'KGFNextue Software\'s DMS platform completely transformed our distribution operations. We now process 300+ orders daily with zero manual errors. The real-time inventory tracking alone saved us 2 hours every day. Truly game-changing!',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Operations Manager, SpeedTrack Logistics',
    location: 'Bhopal, MP',
    avatar: 'PS',
    avatarColor: 'from-cyan-500 to-blue-600',
    rating: 5,
    text: 'The Retailer Delivery APK is outstanding! Our field teams love it and we\'ve seen a 40% improvement in delivery efficiency. The GPS tracking and digital proof of delivery feature is exactly what we needed.',
  },
  {
    id: 3,
    name: 'Amit Verma',
    role: 'CEO, AutoPrime Dealership Network',
    location: 'Indore, MP',
    avatar: 'AV',
    avatarColor: 'from-rose-500 to-pink-600',
    rating: 5,
    text: 'Their Automobile Loyalty Platform helped us onboard 150+ mechanics in just 2 months. The reward points system has increased dealer engagement by 60%. The team\'s support is always prompt and professional.',
  },
  {
    id: 4,
    name: 'Sunita Patel',
    role: 'Secretary, Greenview Residency Society',
    location: 'Ujjain, MP',
    avatar: 'SP',
    avatarColor: 'from-teal-500 to-emerald-600',
    rating: 5,
    text: 'Managing 200 flats was a headache before KGFNextue\'s Society Management App. Now maintenance billing is automated, visitor management is seamless, and residents love the mobile app. Best investment we made!',
  },
  {
    id: 5,
    name: 'Vikram Joshi',
    role: 'Owner, FitZone Gym & Fitness Center',
    location: 'Indore, MP',
    avatar: 'VJ',
    avatarColor: 'from-orange-500 to-red-600',
    rating: 5,
    text: 'The Gym ERP is exactly what modern gyms need. Member management, fee automation, biometric attendance — all in one platform. Our renewal rate improved by 35% since we started using it!',
  },
];

export default function Testimonials({ darkMode }) {
  const [current, setCurrent] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className={`section-padding ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-accent text-sm font-semibold">Client Stories</span>
          </div>
          <h2 className={`text-4xl lg:text-5xl font-black font-heading mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Real stories from real businesses transformed by KGFNextue Software.
          </p>
        </motion.div>

        {/* Main testimonial */}
        <div className="relative">
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 rounded-3xl blur-2xl" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.97 }}
              transition={{ duration: 0.4 }}
              className={`relative rounded-3xl p-10 lg:p-14 text-center ${
                darkMode
                  ? 'glass-card border border-primary/20'
                  : 'bg-white border border-purple-100 shadow-2xl'
              }`}
            >
              {/* Quote icon */}
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent mb-6 shadow-glow-purple">
                <Quote size={24} className="text-white" />
              </div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Text */}
              <p className={`text-xl lg:text-2xl leading-relaxed font-medium mb-8 ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-center gap-4">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                  {t.avatar}
                </div>
                <div className="text-left">
                  <div className={`font-bold font-heading ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {t.name}
                  </div>
                  <div className={`text-sm ${darkMode ? 'text-accent' : 'text-primary'}`}>{t.role}</div>
                  <div className={`text-xs mt-0.5 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{t.location}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className={`p-3 rounded-full transition-all ${darkMode ? 'bg-white/10 hover:bg-primary/30 text-white' : 'bg-white border border-gray-200 hover:border-primary text-gray-600 hover:text-primary shadow-sm'}`}
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === current ? 'w-8 h-2.5 bg-primary' : `w-2.5 h-2.5 ${darkMode ? 'bg-white/30' : 'bg-gray-300'}`
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className={`p-3 rounded-full transition-all ${darkMode ? 'bg-white/10 hover:bg-primary/30 text-white' : 'bg-white border border-gray-200 hover:border-primary text-gray-600 hover:text-primary shadow-sm'}`}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Bottom avatars strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="flex justify-center items-center gap-3 mt-10"
        >
          {testimonials.map((t2, i) => (
            <button
              key={t2.id}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current ? 'ring-2 ring-primary ring-offset-2 ring-offset-transparent scale-110' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t2.avatarColor} flex items-center justify-center text-white text-xs font-bold`}>
                {t2.avatar}
              </div>
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
