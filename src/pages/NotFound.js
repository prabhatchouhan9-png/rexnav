import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animateReveals } from '../components/ScrollAnimations.js';
import { ParticleNetwork } from '../components/ParticleNetwork.js';

gsap.registerPlugin(ScrollTrigger);

let particleNetwork = null;

export function render() {
  return `
    <section class="not-found">
      <canvas class="not-found__canvas"></canvas>
      <div class="not-found__content">
        <h1 class="not-found__code gradient-text reveal reveal--scale">404</h1>
        <h2 class="not-found__text reveal reveal--up">Page Not Found</h2>
        <p class="not-found__subtitle reveal reveal--up" style="color: #A1A1A1; font-size: 1.05rem; max-width: 440px; margin: 1rem auto 2rem; line-height: 1.7;">The page you're looking for doesn't exist or has been moved.</p>
        <a href="/" data-link class="btn btn--primary magnetic-btn reveal reveal--up">
          Return Home
          <span class="btn__arrow">→</span>
        </a>
      </div>
    </section>
  `;
}

export function init() {
  animateReveals();

  const canvas = document.querySelector('.not-found__canvas');
  if (canvas) {
    particleNetwork = new ParticleNetwork(canvas, {
      particleCount: 60,
      spread: 6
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
