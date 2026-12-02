(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Typewriter: types the hero line once, then leaves it in place.
     The full text is already in the HTML (and in an sr-only copy), so nothing is
     hidden from readers, assistive tech, or visitors without JavaScript. */
  const typeline = document.querySelector('.typeline');
  const out = typeline && typeline.querySelector('.type-out');

  if (out && !reduceMotion) {
    const text = out.dataset.text || out.textContent;
    let i = 0;

    out.textContent = '';
    typeline.classList.add('is-typing');

    const step = () => {
      i += 1;
      out.textContent = text.slice(0, i);
      if (i >= text.length) {
        typeline.classList.remove('is-typing');
        typeline.classList.add('is-done');
        return;
      }
      const ch = text[i - 1];
      let delay = 34 + Math.random() * 26;
      if (ch === ' ') delay += 14;
      if (ch === ',' || ch === '.') delay += 160;
      setTimeout(step, delay);
    };

    setTimeout(step, 350);
  }

  /* Section reveal: one short fade as each section first enters the viewport. */
  const sections = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
    sections.forEach((s) => revealer.observe(s));
  } else {
    sections.forEach((s) => s.classList.add('is-in'));
  }

  /* Photos: a short clip reveal the first time each one comes into view. */
  const photos = document.querySelectorAll('.photo');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const photoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          photoObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
    photos.forEach((p) => photoObserver.observe(p));
  } else {
    photos.forEach((p) => p.classList.add('is-in'));
  }

  /* Current-section indicator in the nav. */
  const links = new Map();
  document.querySelectorAll('.site-nav nav a[href^="#"]').forEach((a) => {
    links.set(a.getAttribute('href').slice(1), a);
  });

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        const link = links.get(entry.target.id);
        if (link) link.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    document.querySelectorAll('main > section[id]').forEach((s) => spy.observe(s));

    /* Contact is short and sits at the very end, so it may never reach the
       middle band above. Mark it current once the footer is on screen. */
    const footer = document.querySelector('.site-footer');
    const contactLink = links.get('contact');
    if (footer && contactLink) {
      new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        contactLink.setAttribute('aria-current', 'true');
      }).observe(footer);
    }
  }
})();
