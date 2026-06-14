import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animateReveals } from '../components/ScrollAnimations.js';

gsap.registerPlugin(ScrollTrigger);

const blogPosts = [
  {
    category: 'AI',
    title: 'How AI Chatbots Are Transforming Customer Support',
    excerpt: 'Discover how businesses are using AI-powered chatbots to improve response times and customer satisfaction.',
    date: 'Coming Soon',
    gradient: 'linear-gradient(135deg, #E5195E 0%, #8B0F3A 100%)'
  },
  {
    category: 'Web Development',
    title: 'Why Next.js Is The Future of Web Development',
    excerpt: 'A deep dive into why Next.js has become the go-to framework for modern web applications.',
    date: 'Coming Soon',
    gradient: 'linear-gradient(135deg, #1E3A5F 0%, #0D1B2A 100%)'
  },
  {
    category: 'SaaS',
    title: 'Building Your First SaaS MVP: A Complete Guide',
    excerpt: 'Everything you need to know about building, launching, and scaling your first SaaS product.',
    date: 'Coming Soon',
    gradient: 'linear-gradient(135deg, #5E1E8E 0%, #2A0D4E 100%)'
  },
  {
    category: 'Startups',
    title: 'Digital Strategy For Startups: Where To Begin',
    excerpt: 'A practical guide to building your digital presence as a startup founder.',
    date: 'Coming Soon',
    gradient: 'linear-gradient(135deg, #1E5E3A 0%, #0D2A1B 100%)'
  },
  {
    category: 'Design',
    title: 'The Psychology of Premium Web Design',
    excerpt: 'How design choices influence user perception, trust, and conversion rates.',
    date: 'Coming Soon',
    gradient: 'linear-gradient(135deg, #5E4A1E 0%, #2A210D 100%)'
  },
  {
    category: 'AI',
    title: 'AI Agents: The Next Evolution of Automation',
    excerpt: 'Understanding autonomous AI agents and how they can revolutionize your business workflows.',
    date: 'Coming Soon',
    gradient: 'linear-gradient(135deg, #E5195E 0%, #4A0D2A 100%)'
  }
];

const categories = ['All', 'Web Development', 'SaaS', 'AI', 'Startups', 'Design'];

function renderBlogCard(post) {
  return `
    <article class="blog-card reveal reveal--up">
      <div class="blog-card__image" style="background: ${post.gradient}; min-height: 200px; display: flex; align-items: center; justify-content: center; border-radius: 12px 12px 0 0;">
        <span style="color: #F8F8F8; font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; opacity: 0.7;">${post.category}</span>
      </div>
      <div class="blog-card__content">
        <span class="blog-card__category">${post.category}</span>
        <h3 class="blog-card__title">${post.title}</h3>
        <p class="blog-card__excerpt">${post.excerpt}</p>
        <span class="blog-card__date">${post.date}</span>
      </div>
    </article>
  `;
}

export function render() {
  return `
    <section class="page-hero">
      <div class="page-hero__bg"></div>
      <div class="page-hero__content container">
        <h1 class="page-hero__title reveal reveal--up">Insights On Design, <span class="gradient-text">Technology & AI</span></h1>
        <p class="page-hero__desc reveal reveal--up">Thoughts, guides, and deep dives into web development, SaaS, AI, and modern technology.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="blog-filters reveal reveal--up">
          ${categories.map((cat, i) => `
            <button class="blog-filter${i === 0 ? ' active' : ''}" data-filter="${cat}">${cat}</button>
          `).join('')}
        </div>

        <div class="blog-grid" data-stagger>
          ${blogPosts.map(post => renderBlogCard(post)).join('')}
        </div>
      </div>
    </section>
  `;
}

let filterListeners = [];

export function init() {
  animateReveals();

  const filterButtons = document.querySelectorAll('.blog-filter');

  filterButtons.forEach(btn => {
    const handler = () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    };
    btn.addEventListener('click', handler);
    filterListeners.push({ el: btn, handler });
  });
}

export function destroy() {
  filterListeners.forEach(({ el, handler }) => {
    el.removeEventListener('click', handler);
  });
  filterListeners = [];

  ScrollTrigger.getAll().forEach(t => t.kill());
}
