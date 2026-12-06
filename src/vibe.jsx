import { useEffect, useLayoutEffect, useRef } from 'react';

// Barra de progresso de leitura (topo da página)
export function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const p = max > 0 ? doc.scrollTop / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return <div className="scroll-progress" aria-hidden="true"><span ref={bar} /></div>;
}

// Divide um texto em palavras e revela uma a uma quando o título entra na tela.
export function MotionWords({ text, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.classList.add('is-inview'); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  return (
    <span ref={ref} className={`motion-words ${className}`}>
      {words.map((w, i) => (
        <span className="w" key={i} style={{ '--wd': `${Math.min(i * 55, 660)}ms` }}>
          <span className="wi">{w}</span>
        </span>
      )).reduce((acc, el) => acc === null ? [el] : [...acc, ' ', el], null)}
    </span>
  );
}

// Revela elementos no scroll (fade + subida + leve desfoque).
const REVEAL_SELECTORS = [
  '.hero-pill', '.hero-sub', '.hero-buy', '.section-kicker',
  '.section-title p', '.training-points article', '.training-image',
  '.bonus-card', '.value-stack', '.plan-badge', '.plan-mockup',
  '.main-included li', '.offer-bonuses', '.price', '.payment-trust',
  '.offer-close', '.access-steps li', '.guarantee-crest', '.guarantee-copy',
  '.syllabus-list details', '.faq details', '.closing-inner p',
  '.closing-inner small', '.comparison', '.compare-credit'
];

export function useScrollReveal() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = document.querySelectorAll(REVEAL_SELECTORS.join(','));
    const observed = [];
    els.forEach((el, i) => {
      el.classList.add('reveal-fx');
      el.style.setProperty('--rd', `${(i % 3) * 85}ms`);
      observed.push(el);
    });
    if (!observed.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-inview'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });
    observed.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
