/* ═══════════════════════════════════════════════
   REXNAV — About Page
   ═══════════════════════════════════════════════ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animateReveals } from '../components/ScrollAnimations.js';

gsap.registerPlugin(ScrollTrigger);

const values = [
  { icon: '💡', title: 'Innovation', text: 'Constantly exploring new technologies' },
  { icon: '🔍', title: 'Transparency', text: 'Open communication always' },
  { icon: '⚡', title: 'Reliability', text: 'Delivering on promises' },
  { icon: '✨', title: 'Quality', text: 'Excellence in every detail' },
  { icon: '🤝', title: 'Partnership', text: 'Growing together with clients' }
];

export function render() {
  return `
    <section class="page-hero">
      <div class="page-hero__bg"></div>
      <div class="page-hero__content container">
        <h1 class="page-hero__title reveal reveal--up">Building Digital Products <span class="gradient-text">With Purpose</span></h1>
        <p class="page-hero__desc reveal reveal--up">Technology, design, and AI — working together to help businesses grow.</p>
      </div>
    </section>

    <section class="section story-section">
      <div class="container container--narrow">
        <p class="story-section__text reveal reveal--up" style="font-size: 1.75rem; font-weight: 500; color: #F8F8F8; line-height: 1.6; margin-bottom: 2rem;">
          RexNav was founded with a simple goal: <strong>help businesses leverage modern technology, AI, and design to grow faster.</strong>
        </p>
        <p class="reveal reveal--up" style="font-size: 1.1rem; color: #A1A1A1; line-height: 1.8;">
          We focus on delivering scalable, high-quality digital solutions without unnecessary complexity. Every project is approached with the same commitment to excellence, whether it's a startup website or an enterprise AI integration.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header reveal reveal--up">
          <span class="section-label">What Drives Us</span>
          <h2 class="section-title">Mission & <span class="gradient-text">Vision</span></h2>
        </div>
        <div class="mission-vision" data-stagger>
          <div class="card" style="padding: 2.5rem;">
            <span class="card__icon" style="font-size: 1.5rem; margin-bottom: 1rem; display: block;">🎯</span>
            <h3 class="card__title" style="margin-bottom: 1rem;">Our Mission</h3>
            <p class="card__text">Empower businesses through scalable, modern digital solutions that combine design excellence with technical innovation and AI intelligence.</p>
          </div>
          <div class="card" style="padding: 2.5rem;">
            <span class="card__icon" style="font-size: 1.5rem; margin-bottom: 1rem; display: block;">🔭</span>
            <h3 class="card__title" style="margin-bottom: 1rem;">Our Vision</h3>
            <p class="card__text">Become a trusted technology partner for startups and modern businesses globally, known for quality, transparency, and long-term impact.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header reveal reveal--up">
          <span class="section-label">Our Values</span>
          <h2 class="section-title">What We <span class="gradient-text">Stand For</span></h2>
        </div>
        <div class="values-grid" data-stagger>
          ${values.map(value => `
            <div class="value-card">
              <span style="font-size: 2rem; display: block; margin-bottom: 1rem;">${value.icon}</span>
              <h3 style="font-size: 1.1rem; font-weight: 700; color: #F8F8F8; margin-bottom: 0.5rem;">${value.title}</h3>
              <p style="font-size: 0.9rem; color: #A1A1A1; line-height: 1.6;">${value.text}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section founder-section">
      <div class="container">
        <div style="display: grid; grid-template-columns: 1fr 1.5fr; gap: 4rem; align-items: center;">
          <div class="reveal reveal--left" style="background: #0A0A0A; border: 1px solid rgba(229, 25, 94, 0.15); border-radius: 16px; padding: 4rem; display: flex; align-items: center; justify-content: center; aspect-ratio: 1;">
            <span style="font-size: 6rem; opacity: 0.6;">👤</span>
          </div>
          <div class="reveal reveal--right">
            <span class="section-label" style="margin-bottom: 1.5rem; display: block;">Founder-Led</span>
            <blockquote style="font-size: 1.5rem; font-weight: 600; color: #F8F8F8; line-height: 1.5; margin-bottom: 1.5rem; border-left: 3px solid #E5195E; padding-left: 1.5rem;">
              Every project receives direct founder involvement to ensure quality, communication, and execution. We don't just build products — we build partnerships.
            </blockquote>
            <p style="font-size: 1.05rem; color: #A1A1A1; line-height: 1.8;">
              At RexNav, you work directly with the founder and a dedicated team. This means faster decisions, clearer communication, and higher accountability on every project.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="cta-section__bg"></div>
      <div class="cta-section__content container">
        <h2 class="cta-section__title reveal reveal--up">Let's Build <span class="gradient-text">Together</span></h2>
        <p class="cta-section__desc reveal reveal--up">Ready to start your next project with a team that cares?</p>
        <div class="cta-section__buttons reveal reveal--up">
          <a href="/contact" data-link class="btn btn--primary magnetic-btn">
            Start Your Project
            <span class="btn__arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  `;
}

export function init() {
  animateReveals();
}

export function destroy() {
  ScrollTrigger.getAll().forEach(t => t.kill());
}
