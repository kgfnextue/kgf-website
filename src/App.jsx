import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Products from './components/Products';
import Features from './components/Features';
import WhyUs from './components/WhyUs';
import Technologies from './components/Technologies';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ServiceCatalogPage from './components/ServiceCatalogPage';
import ServiceDetailPage from './components/ServiceDetailPage';
import services from './servicesData';

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const isContactPage = pathname === '/contact';
  const isServicesPage = pathname === '/services';
  const serviceSlug = pathname.startsWith('/services/')
    ? pathname.slice('/services/'.length)
    : '';
  const selectedService = services.find((service) => service.slug === serviceSlug);
  const isServicePage = isServicesPage || Boolean(selectedService);
  const isDedicatedPage = isContactPage || isServicePage;

  useEffect(() => {
    if (selectedService) {
      document.title = `${selectedService.full} | Micro Lence`;
    } else if (isServicesPage) {
      document.title = 'Services | Micro Lence';
    } else if (isContactPage) {
      document.title = 'Contact | Micro Lence';
    }
  }, [selectedService, isServicesPage, isContactPage]);

  useEffect(() => {
    if (isDedicatedPage || !window.location.hash) return;

    requestAnimationFrame(() => {
      document.querySelector(window.location.hash)?.scrollIntoView();
    });
  }, [isDedicatedPage]);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main className={isDedicatedPage ? 'pt-20' : ''}>
        {isContactPage ? (
          <Contact />
        ) : isServicesPage ? (
          <ServiceCatalogPage />
        ) : selectedService ? (
          <ServiceDetailPage service={selectedService} />
        ) : (
          <>
            <Hero />
            <About />
            <Services />
            <Products />
            <Features />
            <WhyUs />
            <Technologies />
            <Portfolio />
            <Testimonials />
          </>
        )}
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
