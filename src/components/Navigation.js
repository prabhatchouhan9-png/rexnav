/* ═══════════════════════════════════════════════
   REXNAV — Navigation Component
   ═══════════════════════════════════════════════ */

import gsap from 'gsap';

export function initNavigation() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (!navbar) return;

  // Scroll behavior — add scrolled class
  let lastScroll = 0;
  
  function onScroll() {
    const currentScroll = window.scrollY || document.documentElement.scrollTop;
    
    if (currentScroll > 80) {
      navbar.classList.add('nav--scrolled');
    } else {
      navbar.classList.remove('nav--scrolled');
    }
    
    lastScroll = currentScroll;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Check initial state

  // Mobile menu toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('active');
      
      if (isOpen) {
        mobileMenu.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.style.overflow = '';
      } else {
        mobileMenu.classList.add('active');
        hamburger.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Stagger animate links
        const links = mobileMenu.querySelectorAll('.mobile-menu__link, .mobile-menu__cta');
        gsap.fromTo(links, 
          { y: 30, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 0.5, 
            stagger: 0.08, 
            ease: 'power4.out',
            delay: 0.1 
          }
        );
      }
    });
  }
}
