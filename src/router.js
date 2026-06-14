/* ═══════════════════════════════════════════════
   REXNAV — Router (SPA with KOTA-Style Transitions)
   Cinematic page transitions with clip-path reveals,
   staggered text entrances, and smooth content reveals
   ═══════════════════════════════════════════════ */

import gsap from 'gsap';

const routes = {};
let currentPage = null;
let isTransitioning = false;

export function registerRoute(path, pageModule) {
  routes[path] = pageModule;
}

export function getCurrentPath() {
  return window.location.pathname;
}

function getPage(path) {
  if (routes[path]) return routes[path];
  return routes['/404'] || routes['/'];
}

function updateActiveNav(path) {
  document.querySelectorAll('.nav__link, .mobile-menu__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path !== '/' && href !== '/' && path.startsWith(href))) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ─── KOTA-Style Page Transition ─── */
async function transitionTo(path, pushState = true) {
  if (isTransitioning) return;
  if (path === getCurrentPath()) return;
  
  isTransitioning = true;
  
  const app = document.getElementById('app');
  const transition = document.getElementById('page-transition');
  const layer1 = transition.querySelector('.page-transition__layer--1');
  const layer2 = transition.querySelector('.page-transition__layer--2');
  const label = transition.querySelector('.page-transition__label');
  
  // Close mobile menu if open
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburger = document.getElementById('hamburger');
  if (mobileMenu?.classList.contains('active')) {
    mobileMenu.classList.remove('active');
    hamburger?.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Get target page name for transition label
  const pageNames = {
    '/': 'Home',
    '/services': 'Services',
    '/work': 'Work',
    '/ai-solutions': 'AI Solutions',
    '/about': 'About',
    '/contact': 'Contact',
    '/discovery': 'Discovery',
    '/blog': 'Blog',
  };
  if (label) {
    label.textContent = pageNames[path] || '';
  }

  // Phase 1: Fade out current content + slide in transition layers
  const tl = gsap.timeline();
  
  // First, fade out current page content smoothly
  tl.to(app, {
    opacity: 0,
    y: -30,
    duration: 0.4,
    ease: 'power3.in',
  })
  // Then reveal the transition overlay with clip-path
  .set(layer1, { 
    clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
    visibility: 'visible',
  })
  .set(layer2, { 
    clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
    visibility: 'visible',
  })
  .to(layer1, {
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    duration: 0.7,
    ease: 'power4.inOut',
  }, '-=0.1')
  .to(layer2, {
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
    duration: 0.6,
    ease: 'power4.inOut',
  }, '-=0.4');
  
  // Animate label in
  if (label) {
    tl.fromTo(label, 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' },
      '-=0.3'
    );
  }

  await tl;

  // ── Swap content while covered ──
  if (currentPage?.destroy) {
    currentPage.destroy();
  }

  if (pushState) {
    window.history.pushState({}, '', path);
  }

  const page = getPage(path);
  currentPage = page;
  app.innerHTML = page.render();
  updateActiveNav(path);

  // Scroll to top
  window.scrollTo(0, 0);
  if (window.__lenis) {
    window.__lenis.scrollTo(0, { immediate: true });
  }

  // Reset app for entrance
  gsap.set(app, { opacity: 1, y: 0 });

  // Phase 2: Reveal new page — KOTA-style upward slide reveal
  const tl2 = gsap.timeline();
  
  // Fade out label
  if (label) {
    tl2.to(label, {
      opacity: 0,
      y: -15,
      duration: 0.3,
      ease: 'power3.in',
    });
  }
  
  // Slide layers up to reveal new content
  tl2.to(layer2, {
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
    duration: 0.6,
    ease: 'power4.inOut',
  }, '-=0.1')
  .to(layer1, {
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
    duration: 0.7,
    ease: 'power4.inOut',
    onComplete: () => {
      gsap.set([layer1, layer2], { visibility: 'hidden' });
    }
  }, '-=0.4');

  // Initialize new page (animations start while layers are still leaving)
  if (page.init) {
    page.init();
  }

  // Refresh ScrollTrigger
  if (window.ScrollTrigger) {
    window.ScrollTrigger.refresh();
  }

  await tl2;
  
  isTransitioning = false;
}

export function navigateTo(path) {
  transitionTo(path, true);
}

export function initRouter() {
  // Handle link clicks
  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-link]');
    if (link) {
      e.preventDefault();
      const href = link.getAttribute('href');
      if (href) {
        navigateTo(href);
      }
    }
  });

  // Handle browser back/forward
  window.addEventListener('popstate', () => {
    transitionTo(getCurrentPath(), false);
  });

  // Initial page load (no transition)
  const path = getCurrentPath();
  const page = getPage(path);
  const app = document.getElementById('app');
  
  currentPage = page;
  app.innerHTML = page.render();
  updateActiveNav(path);
  
  if (page.init) {
    page.init();
  }
}
