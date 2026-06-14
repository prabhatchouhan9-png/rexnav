import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animateReveals } from '../components/ScrollAnimations.js';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: '🌐',
    title: 'Website Projects',
    text: 'New websites, redesigns, and web applications'
  },
  {
    icon: '💻',
    title: 'SaaS Development',
    text: 'MVP development, dashboards, and subscription platforms'
  },
  {
    icon: '🤖',
    title: 'AI Solutions',
    text: 'Chatbots, AI agents, and automation systems'
  },
  {
    icon: '🛒',
    title: 'E-Commerce',
    text: 'Online stores, payment integration, and scaling'
  }
];

export function render() {
  return `
    <section class="page-hero">
      <div class="page-hero__bg"></div>
      <div class="page-hero__content container">
        <h1 class="page-hero__title reveal reveal--up">Book A Free <span class="gradient-text">Discovery Call</span></h1>
        <p class="page-hero__desc reveal reveal--up">Schedule a 30-minute call to discuss your project, goals, and how we can help.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="discovery-layout">
          <div class="discovery-info reveal reveal--left">
            <h2 style="font-size: 1.75rem; font-weight: 700; color: #F8F8F8; margin-bottom: 2rem;">What We'll Discuss</h2>
            <div class="discovery-features">
              ${features.map(f => `
                <div class="discovery-feature">
                  <span class="discovery-feature__icon">${f.icon}</span>
                  <div class="discovery-feature__content">
                    <h3 class="discovery-feature__title">${f.title}</h3>
                    <p class="discovery-feature__text">${f.text}</p>
                  </div>
                </div>
              `).join('')}
            </div>
            <p style="color: #A1A1A1; font-size: 0.95rem; margin-top: 2rem; font-style: italic;">No commitment required. Let's just talk about your vision.</p>
          </div>

          <div class="discovery-embed reveal reveal--right">
            <div style="background: #0A0A0A; border: 1px solid rgba(229, 25, 94, 0.15); border-radius: 16px; padding: 3rem 2rem; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; min-height: 400px; gap: 1rem;">
              <span style="font-size: 4rem; display: block; margin-bottom: 0.5rem;">📅</span>
              <h3 style="font-size: 1.25rem; font-weight: 600; color: #F8F8F8;">Calendly Integration</h3>
              <p style="color: #A1A1A1; font-size: 0.9rem; max-width: 280px; line-height: 1.6;">Connect your Calendly account to enable booking</p>
              <div style="width: 60px; height: 1px; background: rgba(229, 25, 94, 0.3); margin: 0.5rem 0;"></div>
              <p style="color: #A1A1A1; font-size: 0.85rem;">Or schedule a call directly</p>
              <a href="mailto:hello@rexnav.com" class="btn btn--primary" style="margin-top: 0.5rem;">
                hello@rexnav.com
                <span class="btn__arrow">→</span>
              </a>
            </div>
          </div>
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
