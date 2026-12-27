import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Smooth scroll (Lenis) + GSAP ticker sync ---------- */
let lenis: Lenis | null = null;
if (!reduceMotion) {
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- Anchor links (offset for sticky nav) ---------- */
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    closeMobileMenu();
    if (lenis) {
      const y = window.scrollY + (target as HTMLElement).getBoundingClientRect().top - 84;
      lenis.scrollTo(Math.max(0, y), { duration: 1.15 });
    }
    else (target as HTMLElement).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    history.replaceState(null, '', id);
  });
});

/* ---------- Sticky nav shadow ---------- */
const nav = document.getElementById('site-nav');
const onScrollNav = () => nav?.classList.toggle('scrolled', window.scrollY > 12);
window.addEventListener('scroll', onScrollNav, { passive: true });
onScrollNav();

/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
function closeMobileMenu() {
  mobileMenu?.classList.add('hidden');
  menuBtn?.setAttribute('aria-expanded', 'false');
}
menuBtn?.addEventListener('click', () => {
  const open = mobileMenu?.classList.toggle('hidden') === false;
  menuBtn.setAttribute('aria-expanded', String(open));
});

/* ---------- FAQ accordion ---------- */
document.querySelectorAll<HTMLElement>('.faq-item').forEach((item) => {
  const btn = item.querySelector<HTMLButtonElement>('.faq-btn');
  btn?.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach((other) => {
      other.classList.remove('open');
      other.querySelector('.faq-btn')?.setAttribute('aria-expanded', 'false');
    });
    if (!wasOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
    // Layout height changed — recalculate trigger positions after the transition.
    window.setTimeout(() => ScrollTrigger.refresh(), 480);
  });
});

/* ---------- Latest release tag from GitHub (graceful fallback) ---------- */
(async () => {
  try {
    const res = await fetch('https://api.github.com/repos/chethanavishmika/PDFectly-releases/releases/latest', {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) return;
    const data = await res.json();
    if (data?.tag_name) {
      document.querySelectorAll('[data-version]').forEach((el) => {
        el.textContent = `Latest release ${data.tag_name} · Free for Windows`;
      });
      // Point every download button straight at the .exe installer so a
      // click downloads the file instead of opening the GitHub releases page.
      const exe = (data.assets || []).find(
        (a: { name?: string }) => a.name?.toLowerCase().endsWith('.exe')
      );
      if (exe?.browser_download_url) {
        document.querySelectorAll<HTMLAnchorElement>('[data-download]').forEach((el) => {
          el.href = exe.browser_download_url;
        });
      }
    }
  } catch {
    /* offline / rate-limited — keep the default label */
  }
})();

/* ---------- Animations (transform/opacity only) ---------- */
if (!reduceMotion) {
  // Hero entrance
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .fromTo('[data-hero]', { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.09 })
    .fromTo('#hero-shot', { y: 56, autoAlpha: 0, scale: 0.975 }, { y: 0, autoAlpha: 1, scale: 1, duration: 1.1 }, '-=0.55')
    .fromTo('.float-chip', { y: 16, autoAlpha: 0, scale: 0.9 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.7, stagger: 0.1, ease: 'back.out(1.8)' }, '-=0.6');

  // Gentle idle float on hero chips
  gsap.utils.toArray<HTMLElement>('.float-chip').forEach((chip, i) => {
    gsap.to(chip, { y: -9, duration: 2.2 + i * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.4 });
  });

  // Hero screenshot subtle parallax while scrolling away
  gsap.to('#hero-shot-inner', {
    y: -26,
    ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.6 },
  });

  // Scroll reveals — one level only (cards themselves, never their container too)
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.fromTo(el, { y: 26, autoAlpha: 0 }, {
      y: 0,
      autoAlpha: 1,
      duration: 0.85,
      ease: 'power3.out',
      delay: Number(el.dataset.revealDelay || 0),
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      clearProps: 'transform',
    });
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
}
