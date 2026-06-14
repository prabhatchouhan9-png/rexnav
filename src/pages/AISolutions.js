/* ═══════════════════════════════════════════════
   REXNAV — AI Solutions Page
   ═══════════════════════════════════════════════ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animateReveals } from '../components/ScrollAnimations.js';
import { ParticleNetwork } from '../components/ParticleNetwork.js';

gsap.registerPlugin(ScrollTrigger);

let particleNetwork = null;

const aiServices = [
  {
    icon: '💬',
    title: 'AI Chatbots',
    text: 'Intelligent chatbots for customer support with next-gen conversational AI. Handle queries, qualify leads, and provide 24/7 support.'
  },
  {
    icon: '🤖',
    title: 'AI Agents',
    text: 'Autonomous AI agents that handle complex tasks, make decisions, and execute workflows independently.'
  },
  {
    icon: '🔄',
    title: 'Workflow Automation',
    text: 'Automate repetitive tasks and streamline business operations for maximum operational efficiency.'
  },
  {
    icon: '📚',
    title: 'Knowledge Base AI',
    text: 'AI-powered internal knowledge assistants that help teams find information instantly from your company documents.'
  },
  {
    icon: '📄',
    title: 'Document Intelligence',
    text: 'Extract, analyze, and process information from documents using AI. Handle invoices, contracts, and reports.'
  },
  {
    icon: '🔗',
    title: 'Custom AI Integrations',
    text: 'Integrate AI capabilities into your existing systems. Connect AI with your CRM, ERP, or custom applications.'
  }
];

const stats = [
  { value: '1+', label: 'Years of Innovation' },
  { value: '100%', label: 'Client Satisfaction' },
  { value: 'Modern', label: 'Tech Stack' },
  { value: 'Founder-Led', label: 'Approach' }
];

export function render() {
  return `
    <section class="page-hero">
      <div class="page-hero__bg"></div>
      <div class="page-hero__content container">
        <h1 class="page-hero__title reveal reveal--up">AI Solutions That Drive <span class="gradient-text">Real Business Results</span></h1>
        <p class="page-hero__desc reveal reveal--up">We build AI-powered solutions and automation systems that help businesses save time, reduce costs, and scale smarter.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header reveal reveal--up">
          <span class="section-label">What We Build</span>
          <h2 class="section-title">AI-Powered <span class="gradient-text">Solutions</span></h2>
          <p class="section-desc">From intelligent chatbots to autonomous agents — we build AI systems that deliver measurable impact.</p>
        </div>
        <div class="ai-cards" data-stagger>
          ${aiServices.map(service => `
            <div class="ai-card">
              <span class="ai-card__icon">${service.icon}</span>
              <h3 class="ai-card__title">${service.title}</h3>
              <p class="ai-card__text">${service.text}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="ai-section">
      <canvas class="ai-section__canvas"></canvas>
      <div class="ai-section__content container">
        <h2 class="section-title reveal reveal--up" style="max-width: 700px; margin: 0 auto;">The Future of <span class="gradient-text">Business Intelligence</span></h2>
        <p class="section-desc reveal reveal--up" style="max-width: 560px; margin: 1.5rem auto 0;">AI is transforming how businesses operate, make decisions, and serve customers. We help you harness that power with practical, scalable solutions tailored to your needs.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header reveal reveal--up">
          <span class="section-label">Impact</span>
          <h2 class="section-title">Why <span class="gradient-text">RexNav</span></h2>
        </div>
        <div class="reveal" style="display: flex; justify-content: center; gap: 3rem; flex-wrap: wrap; text-align: center; padding: 2rem 0;">
          ${stats.map(stat => `
            <div style="flex: 1; min-width: 180px; max-width: 240px;">
              <div class="gradient-text" style="font-size: 2.5rem; font-weight: 800; line-height: 1.2; margin-bottom: 0.5rem;">${stat.value}</div>
              <p style="color: #A1A1A1; font-size: 0.95rem; font-weight: 500;">${stat.label}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="cta-section__bg"></div>
      <div class="cta-section__content container">
        <h2 class="cta-section__title reveal reveal--up">Ready To <span class="gradient-text">Leverage AI?</span></h2>
        <p class="cta-section__desc reveal reveal--up">Let's discuss how AI can transform your business operations.</p>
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

  const canvas = document.querySelector('.ai-section__canvas');
  if (canvas) {
    particleNetwork = new ParticleNetwork(canvas, {
      particleCount: 80,
      spread: 10,
      connectionDistance: 2
    });
  }
}

export function destroy() {
  if (particleNetwork) {
    particleNetwork.destroy();
    particleNetwork = null;
  }

  ScrollTrigger.getAll().forEach(t => t.kill());
}
