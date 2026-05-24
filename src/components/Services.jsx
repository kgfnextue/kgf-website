import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, BarChart2, Truck, Gift, ShoppingBag, Package, Car, Dumbbell, Building2, Store, Code2 } from 'lucide-react';

const services = [
  {
    icon: <BarChart2 size={32} />,
    title: 'DMS',
    full: 'Distributor Management System',
    desc: 'End-to-end distribution management covering order booking, inventory, billing, and real-time tracking for FMCG distributors.',
    color: 'from-purple-600 to-indigo-600',
  },
  {
    icon: <Truck size={32} />,
    title: 'SFA',
    full: 'Sales Force Automation',
    desc: 'Empower your field sales team with digital order booking, beat planning, attendance, and GPS-based field tracking.',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    icon: <Gift size={32} />,
    title: 'Loyalty Programs',
    full: 'Loyalty & Rewards Platform',
    desc: 'Custom loyalty programs to retain customers, reward retailers and dealers with points, redemptions, and digital vouchers.',
    color: 'from-pink-500 to-rose-600',
  },
  {
    icon: <ShoppingBag size={32} />,
    title: 'Retailer Delivery App',
    full: 'Retailer Delivery Application',
    desc: 'Mobile-first delivery tracking app for retailers with live order status, digital invoices, and payment tracking.',
    color: 'from-amber-500 to-orange-600',
  },
  {
    icon: <Package size={32} />,
    title: 'FMCG Distribution',
    full: 'FMCG Distribution Software',
    desc: 'Complete FMCG distribution suite with secondary sales, return management, and van sales automation.',
    color: 'from-green-500 to-emerald-600',
  },
  {
    icon: <Car size={32} />,
    title: 'Automobile Loyalty',
    full: 'Automobile Loyalty Platform',
    desc: 'Dealer loyalty management for automobile companies with reward points, vehicle service tracking, and customer engagement.',
    color: 'from-violet-500 to-purple-700',
  },
  {
    icon: <Dumbbell size={32} />,
    title: 'Gym Management',
    full: 'Gym Management Software',
    desc: 'Complete gym ERP with member management, attendance, fee collection, trainer scheduling, and fitness tracking.',
    color: 'from-red-500 to-pink-600',
  },
  {
    icon: <Building2 size={32} />,
    title: 'Society Management',
    full: 'Society Management Web & App',
    desc: 'Smart society platform for resident management, maintenance billing, visitor tracking, and amenity bookings.',
    color: 'from-teal-500 to-cyan-600',
  },
  {
    icon: <Store size={32} />,
    title: 'Retailer Shop App',
    full: 'Retailer Shop Web & Mobile App',
    desc: 'Digital storefront for retailers with online catalogue, order management, UPI payments, and customer analytics.',
    color: 'from-orange-500 to-amber-600',
  },
  {
    icon: <Code2 size={32} />,
    title: 'Custom SaaS Dev',
    full: 'Custom SaaS Development',
    desc: 'Bespoke SaaS applications built to your specifications with modern tech stack, API-first architecture, and cloud deployment.',
    color: 'from-indigo-500 to-blue-700',
  },
];

export default function Services({ darkMode }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className={`section-padding ${darkMode ? 'bg-gray-950' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-primary text-sm font-semibold">What We Build</span>
          </div>
          <h2 className={`text-4xl lg:text-5xl font-black font-heading mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Premium SaaS products designed specifically for the FMCG and Automobile sectors, built with modern technology and scalable architecture.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07 }}
              className={`service-card group ${darkMode ? '' : 'bg-white border-purple-100 shadow-md hover:shadow-purple-200'}`}
            >
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} mb-5 shadow-lg text-white group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>

              <h3 className={`text-lg font-bold font-heading mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {service.title}
              </h3>
              <p className={`text-xs font-medium mb-3 ${darkMode ? 'text-accent' : 'text-primary'}`}>
                {service.full}
              </p>
              <p className={`text-sm leading-relaxed mb-5 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {service.desc}
              </p>

              <button className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${darkMode ? 'text-accent hover:text-white' : 'text-primary hover:text-primary-dark'} group/btn`}>
                Read More
                <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <div className={`inline-flex flex-col sm:flex-row items-center gap-4 rounded-2xl px-8 py-5 ${darkMode ? 'glass-card border border-primary/20' : 'bg-gradient-to-r from-purple-50 to-cyan-50 border border-purple-100'}`}>
            <p className={`text-base font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Need a custom solution? Let's build it together!
            </p>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary whitespace-nowrap"
            >
              Talk to Our Team <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
