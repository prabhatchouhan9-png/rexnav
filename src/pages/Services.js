/* ═══════════════════════════════════════════════
   REXNAV — Services Page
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
        <h1 class="page-hero__title reveal--up">Digital Services Built For Growth</h1>
        <p class="page-hero__desc reveal--up">
          We combine design, engineering, and AI to create digital experiences that drive measurable business outcomes.
        </p>
      </div>
    </section>

    <!-- ═══════ SERVICE DETAILS ═══════ -->
    <section class="section">
      <div class="container">

        <!-- 01 — Website Development -->
        <div class="service-detail reveal" data-service>
          <div class="service-detail__header">
            <span class="service-detail__number">01</span>
            <h2 class="service-detail__title">Website Development</h2>
            <span class="service-detail__toggle">+</span>
          </div>
          <div class="service-detail__body">
            <div class="service-detail__content">
              <div class="service-detail__info">
                <p class="service-detail__desc">
                  We build modern, fast, and SEO-friendly websites that represent your brand and drive results.
                </p>
                <div class="service-detail__list">
                  <div class="service-detail__list-item">Corporate Websites</div>
                  <div class="service-detail__list-item">Landing Pages</div>
                  <div class="service-detail__list-item">Startup Websites</div>
                  <div class="service-detail__list-item">Portfolio Websites</div>
                </div>
              </div>
              <div class="service-detail__tech">
                <span class="tag">Next.js</span>
                <span class="tag">React</span>
                <span class="tag">WordPress</span>
                <span class="tag">Webflow</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 02 — E-Commerce Development -->
        <div class="service-detail reveal" data-service>
          <div class="service-detail__header">
            <span class="service-detail__number">02</span>
            <h2 class="service-detail__title">E-Commerce Development</h2>
            <span class="service-detail__toggle">+</span>
          </div>
          <div class="service-detail__body">
            <div class="service-detail__content">
              <div class="service-detail__info">
                <p class="service-detail__desc">
                  Scalable e-commerce platforms that deliver seamless shopping experiences and drive revenue.
                </p>
                <div class="service-detail__list">
                  <div class="service-detail__list-item">Shopify Stores</div>
                  <div class="service-detail__list-item">WooCommerce</div>
                  <div class="service-detail__list-item">Headless Commerce</div>
                  <div class="service-detail__list-item">Custom Stores</div>
                </div>
              </div>
              <div class="service-detail__tech">
                <span class="tag">Shopify</span>
                <span class="tag">WooCommerce</span>
                <span class="tag">Stripe</span>
                <span class="tag">Medusa</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 03 — SaaS Development -->
        <div class="service-detail reveal" data-service>
          <div class="service-detail__header">
            <span class="service-detail__number">03</span>
            <h2 class="service-detail__title">SaaS Development</h2>
            <span class="service-detail__toggle">+</span>
          </div>
          <div class="service-detail__body">
            <div class="service-detail__content">
              <div class="service-detail__info">
                <p class="service-detail__desc">
                  Custom SaaS solutions from MVP to enterprise-grade applications.
                </p>
                <div class="service-detail__list">
                  <div class="service-detail__list-item">MVP Development</div>
                  <div class="service-detail__list-item">Dashboards</div>
                  <div class="service-detail__list-item">Subscription Systems</div>
                  <div class="service-detail__list-item">Admin Panels</div>
                </div>
              </div>
              <div class="service-detail__tech">
                <span class="tag">React</span>
                <span class="tag">Node.js</span>
                <span class="tag">PostgreSQL</span>
                <span class="tag">AWS</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 04 — AI Solutions -->
        <div class="service-detail reveal" data-service>
          <div class="service-detail__header">
            <span class="service-detail__number">04</span>
            <h2 class="service-detail__title">AI Solutions</h2>
            <span class="service-detail__toggle">+</span>
          </div>
          <div class="service-detail__body">
            <div class="service-detail__content">
              <div class="service-detail__info">
                <p class="service-detail__desc">
                  AI agents, automation, chatbots, and intelligent solutions that transform your operations.
                </p>
                <div class="service-detail__list">
                  <div class="service-detail__list-item">AI Chatbots</div>
                  <div class="service-detail__list-item">AI Agents</div>
                  <div class="service-detail__list-item">Knowledge Base AI</div>
                  <div class="service-detail__list-item">Workflow Automation</div>
                </div>
              </div>
              <div class="service-detail__tech">
                <span class="tag">OpenAI</span>
                <span class="tag">LangChain</span>
                <span class="tag">Python</span>
                <span class="tag">Vector DBs</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 05 — Cloud & DevOps -->
        <div class="service-detail reveal" data-service>
          <div class="service-detail__header">
            <span class="service-detail__number">05</span>
            <h2 class="service-detail__title">Cloud & DevOps</h2>
            <span class="service-detail__toggle">+</span>
          </div>
          <div class="service-detail__body">
            <div class="service-detail__content">
              <div class="service-detail__info">
                <p class="service-detail__desc">
                  Reliable infrastructure, CI/CD, monitoring, and deployment optimization.
                </p>
                <div class="service-detail__list">
                  <div class="service-detail__list-item">CI/CD Pipelines</div>
                  <div class="service-detail__list-item">AWS Infrastructure</div>
                  <div class="service-detail__list-item">Docker/Kubernetes</div>
                  <div class="service-detail__list-item">Monitoring</div>
                </div>
              </div>
              <div class="service-detail__tech">
                <span class="tag">AWS</span>
                <span class="tag">Docker</span>
                <span class="tag">GitHub Actions</span>
                <span class="tag">Terraform</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 06 — Support & Maintenance -->
        <div class="service-detail reveal" data-service>
          <div class="service-detail__header">
            <span class="service-detail__number">06</span>
            <h2 class="service-detail__title">Support & Maintenance</h2>
            <span class="service-detail__toggle">+</span>
          </div>
          <div class="service-detail__body">
            <div class="service-detail__content">
              <div class="service-detail__info">
                <p class="service-detail__desc">
                  Ongoing support, security updates, and feature improvements after launch.
                </p>
                <div class="service-detail__list">
                  <div class="service-detail__list-item">Bug Fixes</div>
                  <div class="service-detail__list-item">Security Updates</div>
                  <div class="service-detail__list-item">Performance Optimization</div>
                  <div class="service-detail__list-item">Feature Additions</div>
                </div>
              </div>
              <div class="service-detail__tech">
                <span class="tag">Varies by project</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- ═══════ CTA ═══════ -->
    <section class="section cta-section">
      <div class="cta-section__bg"></div>
      <div class="container cta-section__content reveal--scale">
        <h2 class="cta-section__title">Ready To Get Started?</h2>
        <p class="cta-section__desc">Let's discuss which services are right for your project.</p>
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

  // Accordion toggle functionality
  const serviceDetails = document.querySelectorAll('[data-service]');

  serviceDetails.forEach(service => {
    const header = service.querySelector('.service-detail__header');

    header.addEventListener('click', () => {
      const isActive = service.classList.contains('active');

      // Close all other accordions
      serviceDetails.forEach(s => s.classList.remove('active'));

      // Toggle current
      if (!isActive) {
        service.classList.add('active');
      }
    });
  });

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
