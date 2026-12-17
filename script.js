/* Optional extra: highlights the current menu category tab while scrolling.
   The whole site works without this file. */
const tabs = [...document.querySelectorAll('.tabs a')];
const sections = tabs.map((a) => document.querySelector(a.getAttribute('href')));
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      tabs.forEach((t) => t.classList.toggle('is-active', t.getAttribute('href') === `#${e.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => s && spy.observe(s));
}
