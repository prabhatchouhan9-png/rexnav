/* ═══════════════════════════════════════════════
   REXNAV — Three.js Particle Network
   ═══════════════════════════════════════════════ */

import * as THREE from 'three';

export class ParticleNetwork {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.options = {
      particleCount: options.particleCount || 120,
      particleColor: options.particleColor || 0xE5195E,
      lineColor: options.lineColor || 0xE5195E,
      connectionDistance: options.connectionDistance || 1.8,
      mouseInfluence: options.mouseInfluence || 2,
      spread: options.spread || 8,
      ...options,
    };

    this.mouse = new THREE.Vector2(0, 0);
    this.isDestroyed = false;
    this.animationId = null;

    this.init();
  }

  init() {
    // Scene
    this.scene = new THREE.Scene();

    // Camera
    this.camera = new THREE.PerspectiveCamera(
      60,
      this.canvas.clientWidth / this.canvas.clientHeight,
      0.1,
      100
    );
    this.camera.position.z = 6;

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true,
    });
    this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Particles
    this.createParticles();
    this.createLines();

    // Events
    this.handleResize = this.onResize.bind(this);
    this.handleMouseMove = this.onMouseMove.bind(this);
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('mousemove', this.handleMouseMove);

    // Animate
    this.animate();
  }

  createParticles() {
    const { particleCount, spread } = this.options;
    
    this.particlePositions = new Float32Array(particleCount * 3);
    this.particleVelocities = [];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      this.particlePositions[i3] = (Math.random() - 0.5) * spread;
      this.particlePositions[i3 + 1] = (Math.random() - 0.5) * spread;
      this.particlePositions[i3 + 2] = (Math.random() - 0.5) * spread * 0.5;

      this.particleVelocities.push({
        x: (Math.random() - 0.5) * 0.005,
        y: (Math.random() - 0.5) * 0.005,
        z: (Math.random() - 0.5) * 0.002,
      });
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(this.particlePositions, 3));

    const material = new THREE.PointsMaterial({
      color: this.options.particleColor,
      size: 0.04,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);
  }

  createLines() {
    const maxConnections = this.options.particleCount * 3;
    this.linePositions = new Float32Array(maxConnections * 6);
    this.lineColors = new Float32Array(maxConnections * 6);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(this.linePositions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(this.lineColors, 3));
    geometry.setDrawRange(0, 0);

    const material = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.lines = new THREE.LineSegments(geometry, material);
    this.scene.add(this.lines);
  }

  updateParticles() {
    const { particleCount, spread, connectionDistance } = this.options;
    const positions = this.particlePositions;
    const halfSpread = spread * 0.5;

    // Update positions
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const vel = this.particleVelocities[i];

      positions[i3] += vel.x;
      positions[i3 + 1] += vel.y;
      positions[i3 + 2] += vel.z;

      // Boundary wrap
      if (positions[i3] > halfSpread) positions[i3] = -halfSpread;
      if (positions[i3] < -halfSpread) positions[i3] = halfSpread;
      if (positions[i3 + 1] > halfSpread) positions[i3 + 1] = -halfSpread;
      if (positions[i3 + 1] < -halfSpread) positions[i3 + 1] = halfSpread;
      if (positions[i3 + 2] > halfSpread * 0.5) positions[i3 + 2] = -halfSpread * 0.5;
      if (positions[i3 + 2] < -halfSpread * 0.5) positions[i3 + 2] = halfSpread * 0.5;
    }

    this.particles.geometry.attributes.position.needsUpdate = true;

    // Update connections
    let lineIdx = 0;
    const linePos = this.linePositions;
    const lineCol = this.lineColors;

    // Pink color components
    const r = 0.898;
    const g = 0.098;
    const b = 0.369;

    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const i3 = i * 3;
        const j3 = j * 3;
        const dx = positions[i3] - positions[j3];
        const dy = positions[i3 + 1] - positions[j3 + 1];
        const dz = positions[i3 + 2] - positions[j3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < connectionDistance) {
          const alpha = 1 - dist / connectionDistance;
          const l = lineIdx * 6;

          linePos[l] = positions[i3];
          linePos[l + 1] = positions[i3 + 1];
          linePos[l + 2] = positions[i3 + 2];
          linePos[l + 3] = positions[j3];
          linePos[l + 4] = positions[j3 + 1];
          linePos[l + 5] = positions[j3 + 2];

          lineCol[l] = r * alpha;
          lineCol[l + 1] = g * alpha;
          lineCol[l + 2] = b * alpha;
          lineCol[l + 3] = r * alpha;
          lineCol[l + 4] = g * alpha;
          lineCol[l + 5] = b * alpha;

          lineIdx++;
          if (lineIdx >= this.options.particleCount * 3) break;
        }
      }
      if (lineIdx >= this.options.particleCount * 3) break;
    }

    this.lines.geometry.setDrawRange(0, lineIdx * 2);
    this.lines.geometry.attributes.position.needsUpdate = true;
    this.lines.geometry.attributes.color.needsUpdate = true;
  }

  animate() {
    if (this.isDestroyed) return;

    this.animationId = requestAnimationFrame(() => this.animate());
    this.updateParticles();
    
    // Subtle camera movement following mouse
    this.camera.position.x += (this.mouse.x * 0.5 - this.camera.position.x) * 0.02;
    this.camera.position.y += (this.mouse.y * 0.3 - this.camera.position.y) * 0.02;
    this.camera.lookAt(0, 0, 0);

    this.renderer.render(this.scene, this.camera);
  }

  onResize() {
    if (!this.canvas) return;
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  onMouseMove(e) {
    this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }

  destroy() {
    this.isDestroyed = true;
    if (this.animationId) cancelAnimationFrame(this.animationId);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('mousemove', this.handleMouseMove);
    
    if (this.particles) {
      this.particles.geometry.dispose();
      this.particles.material.dispose();
    }
    if (this.lines) {
      this.lines.geometry.dispose();
      this.lines.material.dispose();
    }
    if (this.renderer) {
      this.renderer.dispose();
    }
  }
}
