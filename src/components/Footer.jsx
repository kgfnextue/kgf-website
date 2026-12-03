import { Mail, MapPin, ArrowRight } from 'lucide-react';
import { navigateToSection, navigateToServicePage } from '../navigation';
import services from '../servicesData';

const quickLinks = ['Home', 'About', 'Services', 'Products', 'Features', 'Portfolio', 'Contact'];

const products = [
  'FMCG DMS Platform',
  'Retailer Delivery APK',
  'Automobile Loyalty System',
  'Society Management App',
  'Gym ERP Software',
];

export default function Footer() {
  const scrollTo = (id) => {
    navigateToSection(id);
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      {/* Top CTA Strip */}
      <div className="bg-slate-900 border-b border-slate-800 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h3 className="text-2xl lg:text-3xl font-extrabold font-heading text-white mb-3">
            Ready to Scale Your Digital Operations?
          </h3>
          <p className="text-slate-400 text-sm sm:text-base mb-6 max-w-xl mx-auto">
            Speak with Microlence Digital Technologies about DMS, SFA, or custom enterprise platforms.
          </p>
          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="btn-primary text-sm"
          >
            Contact Us Now <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-white font-black text-lg font-heading">M</span>
              </div>
              <div>
                <div className="font-bold text-base font-heading text-white leading-none">
                  Microlence
                </div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider mt-0.5">
                  Digital Technologies
                </div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Enterprise SaaS engineering for FMCG and Automobile businesses across India. Reliable cloud platforms built in Indore.
            </p>
            <div className="space-y-2.5 text-sm text-slate-400">
              <a
                href="mailto:microlencedigitaltechnologies@gmail.com"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail size={15} className="text-sky-400 flex-shrink-0" />
                <span>microlencedigitaltechnologies@gmail.com</span>
              </a>
              <div className="flex items-center gap-2.5">
                <MapPin size={15} className="text-indigo-400 flex-shrink-0" />
                <span>Flat No. 102, Ananda Bhavana Apartment, Ananda Premium Bungalow, Near Treasure Township, Bijalpur, Indore, Madhya Pradesh – 452012, India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold font-heading mb-4 text-xs uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link)}
                    className="text-slate-400 text-sm hover:text-white transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold font-heading mb-4 text-xs uppercase tracking-wider">
              Solutions
            </h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <button
                    type="button"
                    onClick={() => navigateToServicePage(service.slug)}
                    className="text-slate-400 text-sm hover:text-white transition-colors text-left"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-bold font-heading mb-4 text-xs uppercase tracking-wider">
              Flagship Products
            </h4>
            <ul className="space-y-2.5 mb-6">
              {products.map((p) => (
                <li key={p}>
                  <button
                    type="button"
                    onClick={() => scrollTo('products')}
                    className="text-slate-400 text-sm hover:text-white transition-colors text-left"
                  >
                    {p}
                  </button>
                </li>
              ))}
            </ul>
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-4">
              <div className="text-xs font-semibold text-white mb-1">Enterprise Support</div>
              <div className="text-xs text-slate-400">
                24/7 SLA monitoring and dedicated onboarding for all active deployments.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Microlence Digital Technologies. All Rights Reserved.</p>
          <p>Flat No. 102, Ananda Bhavana Apartment, Ananda Premium Bungalow, Near Treasure Township, Bijalpur, Indore, Madhya Pradesh – 452012, India</p>
        </div>
      </div>
    </footer>
  );
}
