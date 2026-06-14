/* ═══════════════════════════════════════════════
   REXNAV — Loader Component
   ═══════════════════════════════════════════════ */

import gsap from 'gsap';
import * as THREE from 'three';

let loaderScene, loaderCamera, loaderRenderer;
let particles;

function createParticleLoader() {
  const canvas = document.getElementById('loader-canvas');
  if (!canvas) return;

  loaderScene = new THREE.Scene();
  loaderCamera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  loaderCamera.position.z = 5;

  loaderRenderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  loaderRenderer.setSize(window.innerWidth, window.innerHeight);
  loaderRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Create particles
  const count = 500;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    // Spread particles in a sphere
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 2 + Math.random() * 3;
    
    positions[i3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = r * Math.cos(phi);

    // Pink to white gradient
    const pinkMix = Math.random();
    colors[i3] = 0.9 + pinkMix * 0.1;     // R
    colors[i3 + 1] = 0.1 * (1 - pinkMix);  // G
    colors[i3 + 2] = 0.37 * pinkMix + 0.5 * (1 - pinkMix); // B

    sizes[i] = Math.random() * 3 + 1;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.PointsMaterial({
    size: 0.03,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  particles = new THREE.Points(geometry, material);
  loaderScene.add(particles);

  // Animate
  function animate() {
    if (!loaderRenderer) return;
    requestAnimationFrame(animate);
    particles.rotation.x += 0.002;
    particles.rotation.y += 0.003;
    loaderRenderer.render(loaderScene, loaderCamera);
  }
  animate();
}

function destroyParticleLoader() {
  if (loaderRenderer) {
    loaderRenderer.dispose();
    loaderRenderer = null;
  }
  if (particles) {
    particles.geometry.dispose();
    particles.material.dispose();
  }
  loaderScene = null;
  loaderCamera = null;
}

export function initLoader() {
  return new Promise((resolve) => {
    const loader = document.getElementById('loader');
    if (!loader) { resolve(); return; }

    const logoSvg = loader.querySelector('.loader__logo-svg');
    const tagline = loader.querySelector('.loader__tagline');
    const progress = loader.querySelector('.loader__progress');
    const progressBar = loader.querySelector('.loader__progress-bar');

    // Create particle background
    createParticleLoader();

    const tl = gsap.timeline({
      onComplete: () => {
        // Exit animation
        gsap.to(loader, {
          opacity: 0,
          duration: 0.8,
          ease: 'power4.inOut',
          onComplete: () => {
            loader.style.display = 'none';
            destroyParticleLoader();
            resolve();
          }
        });
      }
    });

    tl.to(logoSvg, { opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.3)
      .to(tagline, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 0.8)
      .to(progress, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 1)
      .to(progressBar, { width: '100%', duration: 2, ease: 'power2.inOut' }, 1.2)
      .to(logoSvg, { scale: 1.1, duration: 0.3, ease: 'power2.out' }, 3.2)
      .to(logoSvg, { scale: 1, duration: 0.2, ease: 'power2.in' }, 3.5);
  });
}
