const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const revealTargets = document.querySelectorAll('.reveal');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReduced) {
  revealTargets.forEach((el) => el.classList.add('show'));
} else if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('show'));
}

const onReady = () => {
  if (!prefersReduced) {
    document.body.classList.add('loaded');
    const nav = document.querySelector('.nav-bar');
    if (nav) {
      const toggleNav = () => {
        nav.classList.toggle('scrolled', window.scrollY > 40);
      };
      toggleNav();
      window.addEventListener('scroll', toggleNav, { passive: true });
    }
  } else {
    document.body.classList.remove('loaded');
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', onReady);
} else {
  onReady();
}
