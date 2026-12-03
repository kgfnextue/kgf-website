import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Code2 } from 'lucide-react';
import { navigateToSection, navigateToServicePage } from '../navigation';
import services from '../servicesData';

export default function Services() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  const scrollToContact = () => navigateToSection('#contact');

  return (
    <section id="services" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-indigo-50 border border-indigo-100 rounded-full px-3.5 py-1 mb-4">
            What We Build
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold font-heading text-slate-900 mb-4">
            Enterprise <span className="gradient-text">Services &amp; Platforms</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-500">
            Purpose-built software products engineered for the FMCG, Automobile, and service sectors.
          </p>
        </motion.div>

        {/* Balanced 3x3 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.05 }}
                className="enterprise-card p-7 flex flex-col justify-between group"
              >
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl border ${service.accent} mb-5`}
                >
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-heading text-slate-900 mb-1">
                    {service.title}
                  </h3>
                  <p className="text-xs font-semibold text-primary mb-3">
                    {service.full}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <button
                    type="button"
                    onClick={() => navigateToServicePage(service.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors self-start group/btn"
                  >
                    Learn More
                    <ArrowRight
                      size={15}
                      className="group-hover/btn:translate-x-1 transition-transform"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors"
                  >
                    Request Demo
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Custom SaaS Development Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-10 rounded-2xl bg-slate-900 text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-sky-400 flex-shrink-0">
              <Code2 size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold font-heading mb-1">
                Need a tailored software solution?
              </h3>
              <p className="text-sm text-slate-300 max-w-2xl">
                Our engineering team can shape a bespoke web platform, mobile app, or API
                integration around your workflows, from architecture through deployment.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigateToServicePage('custom-software-development')}
              className="btn-outline-light whitespace-nowrap text-sm"
            >
              Explore Custom Development
            </button>
            <button
              type="button"
              onClick={scrollToContact}
              className="btn-primary whitespace-nowrap flex-shrink-0 text-sm"
            >
              Talk to Our Team <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
