/* ═══════════════════════════════════════════════
   REXNAV — Contact Page
   ═══════════════════════════════════════════════ */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animateReveals } from '../components/ScrollAnimations.js';

gsap.registerPlugin(ScrollTrigger);

let formHandler = null;

export function render() {
  return `
    <section class="page-hero">
      <div class="page-hero__bg"></div>
      <div class="page-hero__content container">
        <h1 class="page-hero__title reveal reveal--up">Let's Build Something <span class="gradient-text">Great Together</span></h1>
        <p class="page-hero__desc reveal reveal--up">Have a project in mind? Let's discuss how we can help bring it to life.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="contact-layout">
          <div class="contact-info reveal reveal--left">
            <div class="contact-info__item">
              <span class="contact-info__label">Email</span>
              <a href="mailto:hello@rexnav.com" class="contact-info__value">hello@rexnav.com</a>
            </div>
            <div class="contact-info__item">
              <span class="contact-info__label">Schedule a Call</span>
              <a href="/discovery" data-link class="contact-info__value">Book a meeting with us</a>
            </div>
            <div class="contact-info__item">
              <span class="contact-info__label">Location</span>
              <span class="contact-info__value">India (Working with clients worldwide)</span>
            </div>
          </div>

          <div class="contact-form reveal reveal--right">
            <form id="contact-form">
              <div class="form-row">
                <div class="form-group">
                  <label for="name">Name</label>
                  <input type="text" id="name" name="name" placeholder="Your name" required>
                </div>
                <div class="form-group">
                  <label for="email">Email</label>
                  <input type="email" id="email" name="email" placeholder="your@email.com" required>
                </div>
              </div>
              <div class="form-group">
                <label for="company">Company Name</label>
                <input type="text" id="company" name="company" placeholder="Your company">
              </div>
              <div class="form-group">
                <label for="budget">Budget</label>
                <select id="budget" name="budget">
                  <option value="">Select Budget Range</option>
                  <option value="5k-10k">$5K - $10K</option>
                  <option value="10k-25k">$10K - $25K</option>
                  <option value="25k-50k">$25K - $50K</option>
                  <option value="50k+">$50K+</option>
                </select>
              </div>
              <div class="form-group">
                <label for="details">Project Details</label>
                <textarea id="details" name="details" rows="5" placeholder="Tell us about your project, goals, and timeline..."></textarea>
              </div>
              <button type="submit" class="btn btn--primary" style="width: 100%; justify-content: center;">
                Send Message
                <span class="btn__arrow">→</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function init() {
  animateReveals();

  const form = document.getElementById('contact-form');
  if (form) {
    formHandler = (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalHTML = submitBtn.innerHTML;

      submitBtn.innerHTML = 'Message Sent ✓';
      submitBtn.style.pointerEvents = 'none';
      submitBtn.style.opacity = '0.7';

      setTimeout(() => {
        submitBtn.innerHTML = originalHTML;
        submitBtn.style.pointerEvents = '';
        submitBtn.style.opacity = '';
        form.reset();
      }, 3000);
    };

    form.addEventListener('submit', formHandler);
  }
}

export function destroy() {
  const form = document.getElementById('contact-form');
  if (form && formHandler) {
    form.removeEventListener('submit', formHandler);
    formHandler = null;
  }

  ScrollTrigger.getAll().forEach(t => t.kill());
}
