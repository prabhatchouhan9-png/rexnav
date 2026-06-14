/* ═══════════════════════════════════════════════
   REXNAV — Custom Cursor (KOTA-Level Polish)
   Smooth dot cursor, magnetic circle, view labels,
   card tilt effects, and glow trail
   ═══════════════════════════════════════════════ */

import gsap from 'gsap';

let cursorEl, cursorGlow;
let isTouch = false;
let rafId = null;

export function initCursor() {
  isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouch) return;

  cursorEl = document.getElementById('cursor');
  cursorGlow = document.getElementById('cursor-glow');
  if (!cursorEl || !cursorGlow) return;

  // Use quickTo for buttery smooth cursor lag
  const xDot = gsap.quickTo(cursorEl, 'left', { duration: 0.1, ease: 'power2.out' });
  const yDot = gsap.quickTo(cursorEl, 'top', { duration: 0.1, ease: 'power2.out' });
  const xGlow = gsap.quickTo(cursorGlow, 'left', { duration: 0.8, ease: 'power3.out' });
  const yGlow = gsap.quickTo(cursorGlow, 'top', { duration: 0.8, ease: 'power3.out' });

  document.addEventListener('mousemove', (e) => {
    xDot(e.clientX);
    yDot(e.clientY);
    xGlow(e.clientX);
    yGlow(e.clientY);
  });

  // Hide cursor when it leaves the window
  document.addEventListener('mouseleave', () => {
    gsap.to(cursorEl, { opacity: 0, duration: 0.3 });
    gsap.to(cursorGlow, { opacity: 0, duration: 0.3 });
  });
  document.addEventListener('mouseenter', () => {
    gsap.to(cursorEl, { opacity: 1, duration: 0.3 });
    gsap.to(cursorGlow, { opacity: 1, duration: 0.3 });
  });

  // Setup hover listeners
  setupHoverListeners();

  // Re-attach on DOM changes (route change)
  const observer = new MutationObserver(() => {
    setupHoverListeners();
    setupCardTilt();
  });
  const app = document.getElementById('app');
  if (app) {
    observer.observe(app, { childList: true, subtree: false });
  }

  // Magnetic buttons
  setupMagneticButtons();

  // Card tilt effect
  setupCardTilt();
}

function setupHoverListeners() {
  // Links, buttons → scale up cursor circle
  document.querySelectorAll('a, button, .magnetic-btn, [data-cursor="hover"]').forEach(el => {
    el.removeEventListener('mouseenter', onHoverEnter);
    el.removeEventListener('mouseleave', onHoverLeave);
    el.addEventListener('mouseenter', onHoverEnter);
    el.addEventListener('mouseleave', onHoverLeave);
  });

  // Large text → expand cursor
  document.querySelectorAll('h1, h2, .hero__heading, [data-cursor="text"]').forEach(el => {
    el.removeEventListener('mouseenter', onTextEnter);
    el.removeEventListener('mouseleave', onTextLeave);
    el.addEventListener('mouseenter', onTextEnter);
    el.addEventListener('mouseleave', onTextLeave);
  });

  // Cards → view label
  document.querySelectorAll('.card, .project-card, .blog-card, [data-cursor="view"]').forEach(el => {
    el.removeEventListener('mouseenter', onViewEnter);
    el.removeEventListener('mouseleave', onViewLeave);
    el.addEventListener('mouseenter', onViewEnter);
    el.addEventListener('mouseleave', onViewLeave);
  });
}

function onHoverEnter() { cursorEl?.classList.add('cursor--hover'); }
function onHoverLeave() { cursorEl?.classList.remove('cursor--hover'); }
function onTextEnter() { cursorEl?.classList.add('cursor--text'); }
function onTextLeave() { cursorEl?.classList.remove('cursor--text'); }
function onViewEnter() { cursorEl?.classList.add('cursor--view'); }
function onViewLeave() { cursorEl?.classList.remove('cursor--view'); }

function setupMagneticButtons() {
  document.addEventListener('mousemove', (e) => {
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
      const rect = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;
      const dist = Math.sqrt(distX * distX + distY * distY);
      const threshold = 120;

      if (dist < threshold) {
        const strength = (1 - dist / threshold) * 0.4;
        gsap.to(btn, {
          x: distX * strength,
          y: distY * strength,
          duration: 0.4,
          ease: 'power3.out',
        });
      } else {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1, 0.5)',
        });
      }
    });
  });
}

function setupCardTilt() {
  document.querySelectorAll('.card, .project-card, .ai-card, .why-card, [data-tilt]').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      
      gsap.to(el, {
        rotateY: x * 8,
        rotateX: -y * 8,
        transformPerspective: 800,
        duration: 0.4,
        ease: 'power2.out',
      });
    });

    el.addEventListener('mouseleave', () => {
      gsap.to(el, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
      });
    });
  });
}
