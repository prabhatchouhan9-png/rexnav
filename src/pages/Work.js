/* ═══════════════════════════════════════════════
   REXNAV — Work / Portfolio Page
   ═══════════════════════════════════════════════ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animateReveals } from '../components/ScrollAnimations.js';

gsap.registerPlugin(ScrollTrigger);

/* ─── Render ─── */
export function render() {
  return `
    <!-- ═══════ PAGE HERO ═══════ -->
    <section class="page-hero">
      <div class="page-hero__bg"></div>
      <div class="page-hero__content">
        <h1 class="page-hero__title reveal--up">Our Work</h1>
        <p class="page-hero__desc reveal--up">Real projects. Real impact.</p>
      </div>
    </section>

    <!-- ═══════ FEATURED PROJECT — PRISHAM ENERGY ═══════ -->
    <section class="section project-showcase">
      <div class="container">
        <div class="project-showcase__grid">
          <div class="project-card reveal--up">
            <div class="project-card__visual">
              <div class="featured-project__mockup">
                <div class="featured-project__mockup-screen">
                  <div class="featured-project__mockup-topbar">
                    <span class="featured-project__mockup-dot"></span>
                    <span class="featured-project__mockup-dot"></span>
                    <span class="featured-project__mockup-dot"></span>
                  </div>
                  <div class="featured-project__mockup-body">
                    <div class="featured-project__mockup-logo">Prisham Energy</div>
                    <div class="featured-project__mockup-text">Powering Sustainable Mobility</div>
                  </div>
                </div>
              </div>
            </div>
            <div class="project-card__info">
              <span class="tag">Featured Project</span>
              <h2 class="project-card__title">Prisham Energy</h2>
              <p style="color: var(--color-text-secondary); font-size: var(--fs-body);">
                EV Charging Solutions Website
              </p>
              <div class="project-card__meta">
                <div class="project-card__meta-item">
                  <span class="project-card__meta-label">Challenge</span>
                  <p class="project-card__meta-text">
                    Create a modern web presence for an EV charging company to showcase services, build credibility, and generate qualified leads.
                  </p>
                </div>
                <div class="project-card__meta-item">
                  <span class="project-card__meta-label">Solution</span>
                  <p class="project-card__meta-text">
                    Designed and developed a responsive, SEO-optimized website with modern UI/UX, performance optimization, and lead generation features.
                  </p>
                </div>
                <div class="project-card__meta-item">
                  <span class="project-card__meta-label">Deliverables</span>
                  <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.25rem;">
                    <span class="tag">Strategy</span>
                    <span class="tag">Responsive Development</span>
                    <span class="tag">SEO Optimization</span>
                    <span class="tag">Performance Optimization</span>
                    <span class="tag">Modern UI/UX Design</span>
                  </div>
                </div>
              </div>
              <a href="/work" data-link class="btn btn--primary magnetic-btn" style="align-self: flex-start; margin-top: var(--space-sm);">
                View Case Study
                <span class="btn__arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════ COMING SOON ═══════ -->
    <section class="section">
      <div class="container">
        <div class="coming-soon reveal--scale">
          <div class="coming-soon__icon">🚀</div>
          <h3 class="coming-soon__title">More success stories coming soon.</h3>
          <p class="coming-soon__text">
            We're actively partnering with startups and businesses to create our next showcase projects.
          </p>
        </div>
      </div>
    </section>

    <!-- ═══════ CTA ═══════ -->
    <section class="section cta-section">
      <div class="cta-section__bg"></div>
      <div class="container cta-section__content reveal--scale">
        <h2 class="cta-section__title">Become Our Next Featured Project</h2>
        <p class="cta-section__desc">Let's create something extraordinary together.</p>
        <div class="cta-section__buttons">
          <a href="/contact" data-link class="btn btn--primary magnetic-btn">
            Start Your Project
            <span class="btn__arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  `;
}

/* ─── Init ─── */
export function init() {
  // Scroll reveal animations
  animateReveals();

  // Page hero entrance animation
  const heroTl = gsap.timeline({ delay: 0.2 });
  heroTl
    .from('.page-hero__title', { opacity: 0, y: 30, duration: 1, ease: 'power4.out' })
    .from('.page-hero__desc', { opacity: 0, y: 20, duration: 0.8, ease: 'power4.out' }, '-=0.5');
}

/* ─── Destroy ─── */
export function destroy() {
  ScrollTrigger.getAll().forEach(t => t.kill());
}
