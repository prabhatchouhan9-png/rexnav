/* ═══════════════════════════════════════════════
   REXNAV — Scroll Animations (KOTA-Level)
   Word-by-word text reveals, parallax, image reveals,
   counter animations, and cinematic scroll storytelling
   ═══════════════════════════════════════════════ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations() {
  animateReveals();
}

export function animateReveals() {
  // Kill existing reveal triggers
  ScrollTrigger.getAll().forEach(t => {
    if (t.vars?.id?.startsWith('reveal-')) t.kill();
  });

  /* ─── Text Split Reveal (KOTA signature) ─── */
  gsap.utils.toArray('.reveal-text').forEach((el, i) => {
    // Split text into words and wrap each in a span
    if (!el.dataset.split) {
      const text = el.innerHTML;
      const words = text.split(/\s+/).map(word => 
        `<span class="word-wrap"><span class="word">${word}</span></span>`
      ).join(' ');
      el.innerHTML = words;
      el.dataset.split = 'true';
    }

    const words = el.querySelectorAll('.word');
    gsap.fromTo(words,
      { y: '110%', opacity: 0 },
      {
        y: '0%',
        opacity: 1,
        duration: 0.8,
        ease: 'power4.out',
        stagger: 0.03,
        scrollTrigger: {
          id: `reveal-text-${i}`,
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      }
    );
  });

  /* ─── Heading Character Reveal ─── */
  gsap.utils.toArray('.reveal-heading').forEach((el, i) => {
    if (!el.dataset.split) {
      const text = el.textContent;
      const chars = text.split('').map(char => 
        char === ' ' ? ' ' : `<span class="char-wrap"><span class="char">${char}</span></span>`
      ).join('');
      el.innerHTML = chars;
      el.dataset.split = 'true';
    }

    const chars = el.querySelectorAll('.char');
    gsap.fromTo(chars,
      { y: '100%', opacity: 0 },
      {
        y: '0%',
        opacity: 1,
        duration: 0.6,
        ease: 'power4.out',
        stagger: 0.015,
        scrollTrigger: {
          id: `reveal-heading-${i}`,
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      }
    );
  });

  /* ─── Basic reveal up ─── */
  gsap.utils.toArray('.reveal').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          id: `reveal-${i}`,
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        }
      }
    );
  });

  /* ─── Reveal up (larger) ─── */
  gsap.utils.toArray('.reveal--up').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1.4,
        ease: 'power4.out',
        scrollTrigger: {
          id: `reveal-up-${i}`,
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        }
      }
    );
  });

  /* ─── Reveal from left ─── */
  gsap.utils.toArray('.reveal--left').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, x: -60 },
      {
        opacity: 1,
        x: 0,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          id: `reveal-left-${i}`,
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        }
      }
    );
  });

  /* ─── Reveal from right ─── */
  gsap.utils.toArray('.reveal--right').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, x: 60 },
      {
        opacity: 1,
        x: 0,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          id: `reveal-right-${i}`,
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        }
      }
    );
  });

  /* ─── Scale in ─── */
  gsap.utils.toArray('.reveal--scale').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, scale: 0.85 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          id: `reveal-scale-${i}`,
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        }
      }
    );
  });

  /* ─── Fade in ─── */
  gsap.utils.toArray('.reveal--fade').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          id: `reveal-fade-${i}`,
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        }
      }
    );
  });

  /* ─── Stagger children (KOTA: cards rising from darkness) ─── */
  gsap.utils.toArray('[data-stagger]').forEach((container, i) => {
    const children = container.children;
    gsap.fromTo(children,
      { opacity: 0, y: 50, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.12,
        scrollTrigger: {
          id: `reveal-stagger-${i}`,
          trigger: container,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      }
    );
  });

  /* ─── Image/Card parallax on scroll ─── */
  gsap.utils.toArray('[data-parallax]').forEach((el, i) => {
    const speed = parseFloat(el.dataset.parallax) || 0.1;
    gsap.to(el, {
      y: () => -ScrollTrigger.maxScroll(window) * speed * 0.15,
      ease: 'none',
      scrollTrigger: {
        id: `reveal-parallax-${i}`,
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      }
    });
  });

  /* ─── Image reveal (KOTA: clip-path wipe) ─── */
  gsap.utils.toArray('.reveal-image').forEach((el, i) => {
    gsap.fromTo(el,
      { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' },
      {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        duration: 1.4,
        ease: 'power4.inOut',
        scrollTrigger: {
          id: `reveal-image-${i}`,
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      }
    );
  });

  /* ─── Counter animation ─── */
  gsap.utils.toArray('[data-counter]').forEach((el, i) => {
    const target = parseFloat(el.dataset.counter) || 0;
    const suffix = el.dataset.counterSuffix || '';
    const prefix = el.dataset.counterPrefix || '';
    gsap.fromTo(el,
      { innerText: 0 },
      {
        innerText: target,
        duration: 2,
        ease: 'power2.out',
        snap: { innerText: 1 },
        scrollTrigger: {
          id: `reveal-counter-${i}`,
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        onUpdate: function() {
          el.textContent = prefix + Math.round(gsap.getProperty(el, 'innerText')) + suffix;
        }
      }
    );
  });

  /* ─── Animated lines ─── */
  gsap.utils.toArray('.footer__line, .line-reveal').forEach((el, i) => {
    gsap.fromTo(el,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.8,
        ease: 'power4.inOut',
        scrollTrigger: {
          id: `reveal-line-${i}`,
          trigger: el,
          start: 'top 92%',
          toggleActions: 'play none none none',
        }
      }
    );
  });

  /* ─── Section divider lines ─── */
  gsap.utils.toArray('.section-divider').forEach((el, i) => {
    gsap.fromTo(el,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.5,
        ease: 'power4.inOut',
        transformOrigin: 'left center',
        scrollTrigger: {
          id: `reveal-divider-${i}`,
          trigger: el,
          start: 'top 90%',
          toggleActions: 'play none none none',
        }
      }
    );
  });
}

/* ─── Horizontal Scroll (KOTA: pinned sections) ─── */
export function createHorizontalScroll(container, track) {
  if (!container || !track) return null;
  
  const scrollWidth = track.scrollWidth - container.offsetWidth;
  
  const st = gsap.to(track, {
    x: -scrollWidth,
    ease: 'none',
    scrollTrigger: {
      trigger: container,
      start: 'top top',
      end: () => `+=${scrollWidth}`,
      scrub: 1.5,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    }
  });

  return st;
}
