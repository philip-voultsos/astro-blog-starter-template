import { gsap } from 'gsap';

const header = document.querySelector<HTMLElement>('.top-app-bar');
if (header) {
  const syncHeaderElevation = () => {
    header.dataset.scrolled = window.scrollY > 8 ? 'true' : 'false';
  };
  syncHeaderElevation();
  window.addEventListener('scroll', syncHeaderElevation, { passive: true });
}

const nav = document.querySelector<HTMLElement>('.primary-nav');
const pill = nav?.querySelector<HTMLElement>('.nav-liquid-pill');
const links = nav ? Array.from(nav.querySelectorAll<HTMLAnchorElement>('.nav-link')) : [];

if (nav && pill && links.length) {
  const activeLink = links.find((link) => link.classList.contains('is-active')) ?? links[0];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let displayedLink = activeLink;

  const measure = (link: HTMLAnchorElement) => {
    const navBounds = nav.getBoundingClientRect();
    const linkBounds = link.getBoundingClientRect();
    return {
      x: linkBounds.left - navBounds.left,
      y: linkBounds.top - navBounds.top,
      width: linkBounds.width,
      height: linkBounds.height
    };
  };

  gsap.set(pill, { ...measure(activeLink), opacity: 1 });
  nav.dataset.navReady = 'true';

  const xTo = gsap.quickTo(pill, 'x', { duration: 0.28, ease: 'power3.out', overwrite: 'auto' });
  const yTo = gsap.quickTo(pill, 'y', { duration: 0.28, ease: 'power3.out', overwrite: 'auto' });
  const widthTo = gsap.quickTo(pill, 'width', { duration: 0.28, ease: 'power3.out', overwrite: 'auto' });
  const heightTo = gsap.quickTo(pill, 'height', { duration: 0.28, ease: 'power3.out', overwrite: 'auto' });

  const movePill = (link: HTMLAnchorElement, immediate = false) => {
    displayedLink = link;
    const position = measure(link);

    if (reduceMotion || immediate) {
      gsap.set(pill, position);
      return;
    }

    xTo(position.x);
    yTo(position.y);
    widthTo(position.width);
    heightTo(position.height);
  };

  links.forEach((link) => {
    link.addEventListener('pointerenter', () => movePill(link));
    link.addEventListener('focus', () => movePill(link));
    link.addEventListener('click', () => movePill(link));
  });

  nav.addEventListener('pointerleave', () => movePill(activeLink));
  nav.addEventListener('focusout', (event: FocusEvent) => {
    if (!(event.relatedTarget instanceof Node) || !nav.contains(event.relatedTarget)) {
      movePill(activeLink);
    }
  });

  window.addEventListener('resize', () => movePill(displayedLink, true), { passive: true });
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(() => movePill(displayedLink, true));
    observer.observe(nav);
    links.forEach((link) => observer.observe(link));
  }

  if (document.fonts) {
    void document.fonts.ready.then(() => movePill(displayedLink, true));
  }
}
