import { gsap } from 'gsap';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!prefersReducedMotion.matches && 'IntersectionObserver' in window) {
  const revealElements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
  const viewportFold = window.innerHeight * 0.94;

  const belowFoldElements = revealElements.filter((element) => {
    const rect = element.getBoundingClientRect();
    return rect.top > viewportFold;
  });

  if (belowFoldElements.length) {
    gsap.set(belowFoldElements, { opacity: 0, y: 14 });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          gsap.to(entry.target, {
            y: 0,
            opacity: 1,
            duration: 0.42,
            ease: 'power3.out',
            clearProps: 'opacity,transform'
          });

          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
    );

    belowFoldElements.forEach((element) => revealObserver.observe(element));
  }
}
