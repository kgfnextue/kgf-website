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
    avatarColor: 'from-indigo-600 to-blue-600',
    rating: 5,
    text: 'Microlence’s DMS platform streamlined our entire distribution workflow. We now process 300+ orders daily with zero manual billing errors, and real-time inventory visibility saves our team hours every day.',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Operations Manager, SpeedTrack Logistics',
    location: 'Bhopal, MP',
    avatar: 'PS',
    avatarColor: 'from-sky-600 to-indigo-600',
    rating: 5,
    text: 'The Retailer Delivery APK is dependable and easy for our drivers to adopt. GPS verification and digital proof of delivery helped us improve on-time fulfillment by 40%.',
  },
  {
    id: 3,
    name: 'Amit Verma',
    role: 'CEO, AutoPrime Dealership Network',
    location: 'Indore, MP',
    avatar: 'AV',
    avatarColor: 'from-violet-600 to-indigo-600',
    rating: 5,
    text: 'Their Automobile Loyalty Platform enabled us to onboard 150+ mechanics in two months. Automated reward points have noticeably increased dealer retention and repeat orders.',
  },
  {
    id: 4,
    name: 'Sunita Patel',
    role: 'Secretary, Greenview Residency Society',
    location: 'Ujjain, MP',
    avatar: 'SP',
    avatarColor: 'from-teal-600 to-emerald-600',
    rating: 5,
    text: 'Managing 200 flats used to require spreadsheets and manual follow-ups. With Microlence’s Society Management platform, maintenance billing and gate visitor tracking run automatically.',
  },
  {
    id: 5,
    name: 'Vikram Joshi',
    role: 'Owner, FitZone Gym & Fitness Center',
    location: 'Indore, MP',
    avatar: 'VJ',
    avatarColor: 'from-amber-600 to-orange-600',
    rating: 5,
    text: 'The Gym ERP covers member check-ins, biometric integration, and fee reminders in a single clean dashboard. Our membership renewal rate increased by 35% after switching.',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.12 });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-indigo-50 border border-indigo-100 rounded-full px-3.5 py-1 mb-4">
            Client Feedback
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold font-heading text-slate-900 mb-4">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-500">
            Feedback from distributors, dealerships, and businesses running on Microlence.
          </p>
        </motion.div>

        {/* Main Card */}
        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-50 rounded-2xl p-8 sm:p-12 border border-slate-200 shadow-soft text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 text-primary border border-indigo-100 mb-5">
                <Quote size={22} />
              </div>

              <div className="flex justify-center gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={17} className="text-amber-400 fill-amber-400" />
                ))}
              </div>

              <p className="text-lg sm:text-xl leading-relaxed font-medium text-slate-700 mb-8 max-w-3xl mx-auto">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center justify-center gap-3.5">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white font-bold text-sm shadow-sm`}
                >
                  {t.avatar}
                </div>
                <div className="text-left">
                  <div className="font-bold font-heading text-slate-900 text-sm sm:text-base">
                    {t.name}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-primary">{t.role}</div>
                  <div className="text-xs text-slate-400">{t.location}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-primary text-slate-600 hover:text-primary shadow-sm transition-colors"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`View testimonial from ${item.name}`}
                  onClick={() => setCurrent(i)}
                  className={`transition-all duration-300 rounded-full h-2 ${
                    i === current ? 'w-8 bg-primary' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-primary text-slate-600 hover:text-primary shadow-sm transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
