import { useEffect } from 'react';

// Blocks that rise into place as they scroll into view.
const REVEAL = [
  '.section-head', '.offers > li', '.steps > li', '.gal > li', '.reel > li', '.prod-card', '.caps > li', '.team > li',
  '.clients > li', '.quotes > li', '.qa', '.materials > li', '.finishes > li', '.align-grid > li', '.scales-grid > li',
  '.outputs-grid > li', '.mosaic > li', '.founder', '.story > *', '.cta-band .inner', '.qb .quote', '.fx', '.ex',
  '.svc-rows > li', '.rail > li', '.batches > li', '.duo-item', '.visit-copy > *',
].join(',');
const COUNT = '.batches b, .s-stats b, .batch b';

function countUp(el) {
  const node = el.firstChild;
  const m = /^([\d,]+)(.*)$/.exec(node?.nodeValue || '');
  if (!m) return;
  const full = node.nodeValue;
  const end = Number(m[1].replace(/,/g, ''));
  const t0 = performance.now();
  const step = (t) => {
    const p = Math.min(Math.max((t - t0) / 1400, 0), 1);
    node.nodeValue = p === 1 ? full : Math.round(end * (1 - (1 - p) ** 3)).toLocaleString('en-US') + m[2];
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Only blocks below the first screen are hidden, and only by this script, so the page
// is complete without JavaScript and for anyone who has asked for less motion.
export function useMotion(pathname) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    const main = document.getElementById('main');
    const io = new IntersectionObserver((entries) => {
      let i = 0;
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        if (e.target.matches(COUNT)) countUp(e.target);
        else {
          e.target.style.setProperty('--i', Math.min(i, 6));
          e.target.dataset.rv = 'in';
          i += 1;
        }
      });
    }, { rootMargin: '100000px 0px -8% 0px' });

    const below = [...main.querySelectorAll(`${REVEAL},${COUNT}`)].filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    below.forEach((el) => {
      if (!el.matches(COUNT)) el.dataset.rv = 'wait';
      io.observe(el);
    });
    const done = (e) => { if (e.animationName === 'rise') delete e.target.dataset.rv; };
    main.addEventListener('animationend', done);

    return () => {
      io.disconnect();
      main.removeEventListener('animationend', done);
      below.forEach((el) => delete el.dataset.rv);
    };
  }, [pathname]);
}
