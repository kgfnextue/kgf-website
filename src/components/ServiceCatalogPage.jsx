import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { navigateToContactPage, navigateToServicePage } from '../navigation';
import services from '../servicesData';

export default function ServiceCatalogPage() {
  return (
    <>
      <section className="hero-surface px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal-200">
            <span className="h-0.5 w-6 bg-current" />
            Services
          </span>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Software and support for the way your business works.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Explore our services for automotive networks, FMCG distribution, retailers, and
            community businesses. Each solution can be tailored to your workflows and teams.
          </p>
          <button
            type="button"
            onClick={navigateToContactPage}
            className="btn-primary mt-8"
          >
            Discuss your requirements <ArrowRight size={17} />
          </button>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Explore our capabilities
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Services built around real workflows
            </h2>
            <p className="mt-3 text-slate-600">
              Select a service to see its capabilities, intended outcomes, and how to get started.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.slug} className="enterprise-card flex flex-col p-6 sm:p-7">
                  <div className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border ${service.accent}`}>
                    <Icon size={23} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{service.full}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.desc}
                  </p>
                  <ul className="my-5 space-y-2 border-t border-slate-100 pt-4">
                    {service.capabilities.slice(0, 3).map((capability) => (
                      <li key={capability} className="flex items-start gap-2 text-xs leading-relaxed text-slate-600">
                        <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-primary" />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => navigateToServicePage(service.slug)}
                    className="inline-flex items-center gap-2 self-start text-sm font-semibold text-primary hover:text-primary-dark"
                  >
                    Explore service <ArrowRight size={16} />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
