import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { navigateToContactPage, navigateToServicesPage } from '../navigation';

export default function ServiceDetailPage({ service }) {
  const Icon = service.icon;

  return (
    <>
      <section className="hero-surface px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <button
            type="button"
            onClick={navigateToServicesPage}
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft size={16} /> All services
          </button>
          <div className="flex max-w-4xl items-start gap-4 sm:gap-6">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal-200 sm:flex">
              <Icon size={27} />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-200">
                {service.full}
              </span>
              <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                {service.full}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {service.desc}
              </p>
              <button
                type="button"
                onClick={navigateToContactPage}
                className="btn-primary mt-8"
              >
                Request a consultation <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Service overview
            </span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              A clearer way to manage day-to-day work.
            </h2>
            <p className="mt-5 leading-relaxed text-slate-600">{service.overview}</p>
            <button
              type="button"
              onClick={navigateToServicesPage}
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark"
            >
              <ArrowLeft size={16} /> Browse all services
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:col-span-3">
            <h3 className="text-xl font-bold text-slate-900">What the service can include</h3>
            <ul className="mt-5 space-y-4">
              {service.capabilities.map((capability) => (
                <li key={capability} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Business outcomes
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Make work easier to see and manage.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {service.outcomes.map((outcome, index) => (
              <div key={outcome} className="enterprise-card p-6">
                <div className="text-sm font-bold uppercase tracking-wider text-primary">
                  0{index + 1}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl bg-slate-900 p-7 text-white sm:p-10 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Let’s discuss your {service.title} requirements.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              We’ll learn about your current workflow and help identify a practical next step.
            </p>
          </div>
          <button type="button" onClick={navigateToContactPage} className="btn-primary shrink-0">
            Talk to our team <ArrowRight size={17} />
          </button>
        </div>
      </section>
    </>
  );
}
