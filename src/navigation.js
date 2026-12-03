export function navigateToSection(target) {
  const hash = target.startsWith('#') ? target : `#${target.toLowerCase()}`;

  if (hash === '#contact' || hash === '#demo') {
    navigateToContactPage();
    return;
  }

  if (hash === '#services') {
    navigateToServicesPage();
    return;
  }

  if (window.location.pathname !== '/') {
    window.location.assign(`/${hash}`);
    return;
  }

  document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
}

export function navigateToContactPage() {
  if (window.location.pathname.replace(/\/+$/, '') === '/contact') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  window.location.assign('/contact');
}

export function navigateToServicesPage() {
  if (window.location.pathname.replace(/\/+$/, '') === '/services') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  window.location.assign('/services');
}

export function navigateToServicePage(slug) {
  const path = `/services/${slug}`;
  if (window.location.pathname.replace(/\/+$/, '') === path) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  window.location.assign(path);
}
