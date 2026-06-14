/* ═══════════════════════════════════════════════
   REXNAV — Main Application Entry
   ═══════════════════════════════════════════════ */

import './styles/main.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

import { registerRoute, initRouter } from './router.js';
import { initCursor } from './components/Cursor.js';
import { initLoader } from './components/Loader.js';
import { initNavigation } from './components/Navigation.js';
import { initScrollAnimations } from './components/ScrollAnimations.js';

// Pages
import * as HomePage from './pages/Home.js';
import * as ServicesPage from './pages/Services.js';
import * as WorkPage from './pages/Work.js';
import * as AISolutionsPage from './pages/AISolutions.js';
import * as AboutPage from './pages/About.js';
import * as ContactPage from './pages/Contact.js';
import * as DiscoveryPage from './pages/Discovery.js';
import * as BlogPage from './pages/Blog.js';
import * as NotFoundPage from './pages/NotFound.js';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Make ScrollTrigger globally available for router
window.ScrollTrigger = ScrollTrigger;

/* ─── Lenis Smooth Scroll ─── */
function initLenis() {
  const lenis = new Lenis({
    duration: 1.4,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    syncTouch: false,
    touchMultiplier: 2,
  });

  // Sync Lenis with GSAP ticker
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  // Store globally for access
  window.__lenis = lenis;

  return lenis;
}

/* ─── Register Routes ─── */
function setupRoutes() {
  registerRoute('/', HomePage);
  registerRoute('/services', ServicesPage);
  registerRoute('/work', WorkPage);
  registerRoute('/ai-solutions', AISolutionsPage);
  registerRoute('/about', AboutPage);
  registerRoute('/contact', ContactPage);
  registerRoute('/discovery', DiscoveryPage);
  registerRoute('/blog', BlogPage);
  registerRoute('/404', NotFoundPage);
}

/* ─── Initialize Application ─── */
async function init() {
  // Setup routes first
  setupRoutes();

  // Show loader
  await initLoader();

  // Init smooth scroll
  initLenis();

  // Init custom cursor
  initCursor();

  // Init navigation
  initNavigation();

  // Init router (renders first page)
  initRouter();

  // Init scroll animations
  initScrollAnimations();

  // Log
  console.log(
    '%c REXNAV %c AI-Powered Digital Experiences ',
    'background: #E5195E; color: white; font-weight: bold; padding: 4px 8px; border-radius: 4px 0 0 4px;',
    'background: #111; color: #F8F8F8; padding: 4px 8px; border-radius: 0 4px 4px 0;'
  );
}

// Start
document.addEventListener('DOMContentLoaded', init);
