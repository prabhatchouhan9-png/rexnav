/* ═══════════════════════════════════════════════
   REXNAV — Home Page
   ═══════════════════════════════════════════════ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animateReveals, createHorizontalScroll } from '../components/ScrollAnimations.js';
import { ParticleNetwork } from '../components/ParticleNetwork.js';

gsap.registerPlugin(ScrollTrigger);

let heroParticles = null;
let aiParticles = null;
let horizontalScroll = null;

/* ─── Render ─── */
export function render() {
  return `
    <!-- ═══════ HERO ═══════ -->
    <section class="hero">
      <div class="hero__content">
        <div class="hero__text">
          <div class="hero__label">
            <span class="hero__label-dot"></span>
            AI-FIRST DIGITAL STUDIO
          </div>
          <h1 class="hero__heading">
            Building AI-Powered<br>Digital Experiences<br>That Drive <span class="gradient-text">Growth</span>
          </h1>
          <p class="hero__desc">
            We help startups and growing businesses launch websites, SaaS platforms, e-commerce experiences, and AI-powered solutions that are built for scale.
          </p>
          <div class="hero__buttons">
            <a href="/contact" data-link class="btn btn--primary magnetic-btn">
              Start Your Project
              <span class="btn__arrow">→</span>
            </a>
            <a href="/work" data-link class="btn btn--secondary magnetic-btn">
              Explore Our Work
              <span class="btn__arrow">→</span>
            </a>
          </div>
        </div>
        <div class="hero__visual">
          <canvas class="hero__logo-3d" id="hero-canvas"></canvas>
        </div>
      </div>
    </section>

    <!-- ═══════ TECH MARQUEE ═══════ -->
    <div class="marquee">
      <div class="marquee__track">
        <span class="marquee__item"><span class="marquee__dot"></span> Next.js</span>
        <span class="marquee__item"><span class="marquee__dot"></span> React</span>
        <span class="marquee__item"><span class="marquee__dot"></span> TypeScript</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Node.js</span>
        <span class="marquee__item"><span class="marquee__dot"></span> OpenAI</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Claude</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Supabase</span>
        <span class="marquee__item"><span class="marquee__dot"></span> PostgreSQL</span>
        <span class="marquee__item"><span class="marquee__dot"></span> AWS</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Docker</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Vercel</span>
        <!-- Duplicated for seamless loop -->
        <span class="marquee__item"><span class="marquee__dot"></span> Next.js</span>
        <span class="marquee__item"><span class="marquee__dot"></span> React</span>
        <span class="marquee__item"><span class="marquee__dot"></span> TypeScript</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Node.js</span>
        <span class="marquee__item"><span class="marquee__dot"></span> OpenAI</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Claude</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Supabase</span>
        <span class="marquee__item"><span class="marquee__dot"></span> PostgreSQL</span>
        <span class="marquee__item"><span class="marquee__dot"></span> AWS</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Docker</span>
        <span class="marquee__item"><span class="marquee__dot"></span> Vercel</span>
      </div>
    </div>

    <!-- ═══════ FEATURED PROJECT ═══════ -->
    <div class="section-divider"></div>

    <section class="section featured-project">
      <div class="container">
        <div class="featured-project__inner">
          <div class="featured-project__content reveal--left">
            <span class="section-label">Featured Project</span>
            <h2 class="featured-project__title reveal-text">Prisham Energy</h2>
            <p class="featured-project__desc">
              A modern EV charging solutions platform designed to help businesses showcase services, build credibility, and generate qualified leads.
            </p>
            <div class="featured-project__tags">
              <span class="tag">Strategy</span>
              <span class="tag">UI/UX Design</span>
              <span class="tag">Development</span>
              <span class="tag">SEO</span>
              <span class="tag">Performance Optimization</span>
            </div>
            <a href="/work" data-link class="card__link">
              View Case Study <span>→</span>
            </a>
          </div>
          <div class="featured-project__visual reveal-image" data-parallax="0.08">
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
        </div>
      </div>
    </section>

    <!-- ═══════ SERVICES GRID ═══════ -->
    <section class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-label">What We Do</span>
          <h2 class="section-title reveal-text">Services Designed For Growth</h2>
        </div>
        <div class="services-grid" data-stagger>
          <div class="card">
            <div class="card__icon">🌐</div>
            <h3 class="card__title">Website Development</h3>
            <p class="card__text">Premium websites designed for performance and growth.</p>
            <a href="/services" data-link class="card__link">Learn More <span>→</span></a>
          </div>
          <div class="card">
            <div class="card__icon">🛒</div>
            <h3 class="card__title">E-Commerce Development</h3>
            <p class="card__text">Scalable online stores that convert.</p>
            <a href="/services" data-link class="card__link">Learn More <span>→</span></a>
          </div>
          <div class="card">
            <div class="card__icon">💻</div>
            <h3 class="card__title">SaaS Development</h3>
            <p class="card__text">Custom SaaS products from MVP to enterprise.</p>
            <a href="/services" data-link class="card__link">Learn More <span>→</span></a>
          </div>
          <div class="card">
            <div class="card__icon">🤖</div>
            <h3 class="card__title">AI Solutions</h3>
            <p class="card__text">Automation, AI agents, and intelligent systems.</p>
            <a href="/services" data-link class="card__link">Learn More <span>→</span></a>
          </div>
          <div class="card">
            <div class="card__icon">☁️</div>
            <h3 class="card__title">Cloud & DevOps</h3>
            <p class="card__text">Infrastructure and deployment optimization.</p>
            <a href="/services" data-link class="card__link">Learn More <span>→</span></a>
          </div>
          <div class="card">
            <div class="card__icon">🛡️</div>
            <h3 class="card__title">Support & Maintenance</h3>
            <p class="card__text">Continuous improvement after launch.</p>
            <a href="/services" data-link class="card__link">Learn More <span>→</span></a>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════ WHY REXNAV ═══════ -->
    <section class="section">
      <div class="container">
        <div class="section-divider" style="margin-bottom: var(--space-section)"></div>
        <div class="section-header reveal">
          <span class="section-label">Why Choose Us</span>
          <h2 class="section-title reveal-text">Why Businesses Choose RexNav</h2>
        </div>
        <div class="why-grid" data-stagger>
          <div class="why-card">
            <div class="why-card__icon">🧠</div>
            <h3 class="why-card__title">AI-First Thinking</h3>
            <p class="why-card__text">We use AI to solve real business problems.</p>
          </div>
          <div class="why-card">
            <div class="why-card__icon">⚡</div>
            <h3 class="why-card__title">Modern Tech Stack</h3>
            <p class="why-card__text">We build with the latest, most reliable tools.</p>
          </div>
          <div class="why-card">
            <div class="why-card__icon">💬</div>
            <h3 class="why-card__title">Transparent Communication</h3>
            <p class="why-card__text">Clear updates, timelines, and honest communication.</p>
          </div>
          <div class="why-card">
            <div class="why-card__icon">🤝</div>
            <h3 class="why-card__title">Long-Term Partnership</h3>
            <p class="why-card__text">We grow together with your business.</p>
          </div>
          <div class="why-card">
            <div class="why-card__icon">📐</div>
            <h3 class="why-card__title">Scalable Architecture</h3>
            <p class="why-card__text">Future-ready solutions built for growth.</p>
          </div>
          <div class="why-card">
            <div class="why-card__icon">👤</div>
            <h3 class="why-card__title">Founder-Led</h3>
            <p class="why-card__text">Direct communication and accountability.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════ PROCESS (Horizontal Scroll) ═══════ -->
    <section class="section">
      <div class="container">
        <div class="section-header reveal">
          <span class="section-label">How We Work</span>
          <h2 class="section-title reveal-text">Our Process</h2>
        </div>
      </div>
      <div class="process" id="process-container">
        <div class="process__track" id="process-track">
          <div class="process__card">
            <div class="process__card-number">01</div>
            <h3 class="process__card-title">Discovery</h3>
            <p class="process__card-text">We understand your goals, challenges, and requirements.</p>
          </div>
          <div class="process__card">
            <div class="process__card-number">02</div>
            <h3 class="process__card-title">Strategy</h3>
            <p class="process__card-text">We define the scope, timeline, and strategic plan.</p>
          </div>
          <div class="process__card">
            <div class="process__card-number">03</div>
            <h3 class="process__card-title">Design</h3>
            <p class="process__card-text">We create modern, user-focused designs and high-fidelity mockups.</p>
          </div>
          <div class="process__card">
            <div class="process__card-number">04</div>
            <h3 class="process__card-title">Development</h3>
            <p class="process__card-text">We build secure, scalable, and high-performance systems.</p>
          </div>
          <div class="process__card">
            <div class="process__card-number">05</div>
            <h3 class="process__card-title">Testing</h3>
            <p class="process__card-text">We test, deploy, and ensure quality performance.</p>
          </div>
          <div class="process__card">
            <div class="process__card-number">06</div>
            <h3 class="process__card-title">Launch & Growth</h3>
            <p class="process__card-text">We provide continuous optimization and support.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════ AI SOLUTIONS PREVIEW ═══════ -->
    <section class="section ai-section">
      <canvas class="ai-section__canvas" id="ai-canvas"></canvas>
      <div class="container ai-section__content">
        <div class="section-header reveal">
          <span class="section-label">AI Solutions</span>
          <h2 class="section-title reveal-text">AI-Powered Intelligence</h2>
        </div>
        <div class="ai-cards" data-stagger>
          <div class="ai-card">
            <div class="ai-card__icon">🤖</div>
            <h3 class="ai-card__title">AI Chatbots</h3>
            <p class="ai-card__text">Intelligent chatbots for customer support and lead generation.</p>
          </div>
          <div class="ai-card">
            <div class="ai-card__icon">🔄</div>
            <h3 class="ai-card__title">Workflow Automation</h3>
            <p class="ai-card__text">Automate repetitive tasks and increase operational efficiency.</p>
          </div>
          <div class="ai-card">
            <div class="ai-card__icon">🧠</div>
            <h3 class="ai-card__title">AI Agents</h3>
            <p class="ai-card__text">Autonomous AI agents that handle complex tasks and decisions for you.</p>
          </div>
        </div>
        <div style="text-align: center; margin-top: var(--space-2xl);" class="reveal">
          <a href="/ai-solutions" data-link class="btn btn--primary magnetic-btn">
            Explore AI Solutions
            <span class="btn__arrow">→</span>
          </a>
        </div>
      </div>
    </section>

    <!-- ═══════ CTA ═══════ -->
    <section class="section cta-section">
      <div class="cta-section__bg"></div>
      <div class="section-divider" style="margin-bottom: var(--space-3xl)"></div>
      <div class="container cta-section__content reveal--scale">
        <h2 class="cta-section__title reveal-text">Ready To Build Something Great?</h2>
        <p class="cta-section__desc">Let's discuss your next website, product, or AI initiative.</p>
        <div class="cta-section__buttons">
          <a href="/discovery" data-link class="btn btn--primary magnetic-btn">
            Book Discovery Call
            <span class="btn__arrow">→</span>
          </a>
          <a href="/contact" data-link class="btn btn--secondary magnetic-btn">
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
  // Hero particle network
  const heroCanvas = document.getElementById('hero-canvas');
  if (heroCanvas) {
    heroParticles = new ParticleNetwork(heroCanvas, {
      particleCount: 120,
      spread: 8,
      connectionDistance: 1.8,
    });
  }

  // AI section particle network
  const aiCanvas = document.getElementById('ai-canvas');
  if (aiCanvas) {
    aiParticles = new ParticleNetwork(aiCanvas, {
      particleCount: 80,
      spread: 10,
      connectionDistance: 2,
    });
  }

  // Scroll reveal animations
  animateReveals();

  // Horizontal scroll for process section
  const processContainer = document.getElementById('process-container');
  const processTrack = document.getElementById('process-track');
  if (processContainer && processTrack) {
    horizontalScroll = createHorizontalScroll(processContainer, processTrack);
  }

  // Hero entrance animation
  const heroTl = gsap.timeline({ delay: 0.2 });
  heroTl
    .from('.hero__label', { opacity: 0, y: 20, duration: 0.8, ease: 'power4.out' })
    .from('.hero__heading', { opacity: 0, y: 30, duration: 1, ease: 'power4.out' }, '-=0.5')
    .from('.hero__desc', { opacity: 0, y: 20, duration: 0.8, ease: 'power4.out' }, '-=0.6')
    .from('.hero__buttons', { opacity: 0, y: 20, duration: 0.8, ease: 'power4.out' }, '-=0.5')
    .from('.hero__visual', { opacity: 0, scale: 0.9, duration: 1.2, ease: 'power4.out' }, '-=0.8');
}

/* ─── Destroy ─── */
export function destroy() {
  if (heroParticles) {
    heroParticles.destroy();
    heroParticles = null;
  }

  if (aiParticles) {
    aiParticles.destroy();
    aiParticles = null;
  }

  horizontalScroll = null;

  ScrollTrigger.getAll().forEach(t => t.kill());
}
