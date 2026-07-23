(function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const selectors = [
    'main > section',
    '.product-card',
    '.featured-grid > div',
    '.newsletter',
    'form',
    'footer > div',
    '.admin-card',
    '.stat-card',
    '.top-product',
    '.admin-table tbody tr',
    '.cart-item',
    '.cart-summary',
    '.lookbook-story',
    '.lookbook-strip figure'
  ];

  function getRevealElements() {
    return Array.from(document.querySelectorAll(selectors.join(',')))
      .filter((element) => !element.closest('.pt-overlay'));
  }

  function revealImmediately(elements) {
    elements.forEach((element) => element.classList.add('is-visible'));
  }

  function init() {
    const elements = getRevealElements();
    if (!elements.length) return;

    elements.forEach((element, index) => {
      element.classList.add('scroll-reveal');
      element.style.transitionDelay = `${Math.min(index % 6, 5) * 55}ms`;
    });

    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealImmediately(elements);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -8% 0px'
    });

    elements.forEach((element) => observer.observe(element));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
