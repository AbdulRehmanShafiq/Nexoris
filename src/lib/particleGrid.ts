interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  connections: number;
  phase: number;
  speed: number;
  hovered: boolean;
}

interface SpawnedParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  radius: number;
  color: string;
  trail: { x: number; y: number }[];
}

interface Mouse {
  x: number;
  y: number;
  isDown: boolean;
  trail: { x: number; y: number }[];
}

export class GridAnimation {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  particles: Particle[];
  mouse: Mouse;
  time: number;
  config: {
    baseRadius: number;
    hoverRadius: number;
    connectionOpacity: number;
    maxConnections: number;
    colors: { primary: string; secondary: string; accent: string };
  };
  spawnedParticles: SpawnedParticle[];
  maxSpawnedParticles: number;
  animFrame: number;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.width = 0;
    this.height = 0;
    this.particles = [];
    this.mouse = { x: -1000, y: -1000, isDown: false, trail: [] };
    this.time = 0;
    this.config = {
      baseRadius: 1.5,
      hoverRadius: 4,
      connectionOpacity: 0.4,
      maxConnections: 3,
      colors: { primary: '#3b82f6', secondary: '#22d3ee', accent: '#0ea5e9' },
    };
    this.spawnedParticles = [];
    this.maxSpawnedParticles = 300;
    this.animFrame = 0;

    this.handleMouseDown = this.handleMouseDown.bind(this);
    this.handleMouseMove = this.handleMouseMove.bind(this);
    this.handleMouseUp = this.handleMouseUp.bind(this);
    this.resize = this.resize.bind(this);
  }

  init() {
    this.canvas.addEventListener('mousedown', this.handleMouseDown);
    this.canvas.addEventListener('mousemove', this.handleMouseMove);
    this.canvas.addEventListener('mouseup', this.handleMouseUp);
    window.addEventListener('resize', this.resize);
    this.resize();
    this.update();
  }

  destroy() {
    this.canvas.removeEventListener('mousedown', this.handleMouseDown);
    this.canvas.removeEventListener('mousemove', this.handleMouseMove);
    this.canvas.removeEventListener('mouseup', this.handleMouseUp);
    window.removeEventListener('resize', this.resize);
    cancelAnimationFrame(this.animFrame);
  }

  createParticles() {
    this.particles = [];
    const spacing = 60;
    const rows = Math.ceil(this.height / spacing);
    const cols = Math.ceil(this.width / spacing);
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        this.particles.push({
          x: col * spacing + spacing / 2 + (Math.random() - 0.5) * 10,
          y: row * spacing + spacing / 2 + (Math.random() - 0.5) * 10,
          baseX: col * spacing + spacing / 2,
          baseY: row * spacing + spacing / 2,
          vx: 0,
          vy: 0,
          radius: Math.random() * 1.5 + 0.5,
          baseRadius: Math.random() * 1.5 + 0.5,
          connections: 0,
          phase: Math.random() * Math.PI * 2,
          speed: 0.02 + Math.random() * 0.03,
          hovered: false,
        });
      }
    }
  }

  resize() {
    this.width = this.canvas.parentElement?.offsetWidth || window.innerWidth;
    this.height = this.canvas.parentElement?.offsetHeight || window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.createParticles();
  }

  getDistance(p1: { x: number; y: number }, p2: { x: number; y: number }) {
    return Math.sqrt((p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2);
  }

  handleMouseDown(e: MouseEvent) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = e.clientX - rect.left;
    this.mouse.y = e.clientY - rect.top;
    this.mouse.isDown = true;
  }

  handleMouseMove(e: MouseEvent) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = e.clientX - rect.left;
    this.mouse.y = e.clientY - rect.top;
  }

  handleMouseUp() {
    this.mouse.isDown = false;
  }

  spawnParticles(x: number, y: number) {
    const toSpawn = 5;
    const existingSpawned = this.spawnedParticles.length;
    if (existingSpawned >= this.maxSpawnedParticles) {
      this.spawnedParticles.splice(0, 5);
    }
    for (let i = 0; i < toSpawn; i++) {
      const colorKeys = ['primary', 'secondary', 'accent'] as const;
      const randomColor = this.config.colors[colorKeys[Math.floor(Math.random() * colorKeys.length)]];
      this.spawnedParticles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 15,
        vy: (Math.random() - 0.5) * 15,
        life: 1.0,
        decay: 0.005 + Math.random() * 0.01,
        radius: 2 + Math.random() * 3,
        color: randomColor,
        trail: [],
      });
    }
  }

  update() {
    this.time += 0.016;
    this.ctx.clearRect(0, 0, this.width, this.height);

    if (this.time < 5) {
      const progress = Math.min(this.time / 3, 1);
      this.ctx.fillStyle = `rgba(5, 5, 5, ${progress * 1})`;
      this.ctx.fillRect(0, 0, this.width, this.height);
    }

    // Update main grid particles
    for (let i = 0; i < this.particles.length; i++) {
      const particle = this.particles[i];
      particle.connections = 0;
      const wave1 = Math.sin(this.time * particle.speed + particle.phase) * 15;
      const wave2 = Math.cos(this.time * particle.speed * 0.8 + particle.phase) * 10;
      let repulsionX = 0;
      let repulsionY = 0;
      let mouseDist = this.getDistance(particle, this.mouse);
      if (mouseDist < 150) {
        const force = (150 - mouseDist) / 150;
        const angle = Math.atan2(particle.y - this.mouse.y, particle.x - this.mouse.x);
        repulsionX = Math.cos(angle) * force * 30;
        repulsionY = Math.sin(angle) * force * 30;
      }
      const targetX = particle.baseX + wave1 + repulsionX;
      const targetY = particle.baseY + wave2 + repulsionY;
      particle.vx += (targetX - particle.x) * 0.05;
      particle.vy += (targetY - particle.y) * 0.05;
      particle.vx *= 0.9;
      particle.vy *= 0.9;
      particle.x += particle.vx;
      particle.y += particle.vy;
      mouseDist = this.getDistance(particle, this.mouse);
      if (mouseDist < 80) {
        particle.hovered = true;
        particle.radius += (this.config.hoverRadius - particle.radius) * 0.2;
      } else {
        particle.hovered = false;
        particle.radius += (particle.baseRadius - particle.radius) * 0.1;
      }

      // Draw connections
      for (let j = i + 1; j < this.particles.length; j++) {
        const other = this.particles[j];
        if (other.connections >= this.config.maxConnections || particle.connections >= this.config.maxConnections) continue;
        const dist = this.getDistance(particle, other);
        if (dist < 100) {
          particle.connections++;
          other.connections++;
          const opacity = (1 - dist / 100) * this.config.connectionOpacity;
          this.ctx.beginPath();
          this.ctx.moveTo(particle.x, particle.y);
          this.ctx.lineTo(other.x, other.y);
          this.ctx.strokeStyle = `rgba(59, 130, 246, ${opacity})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.stroke();
        }
      }

      // Draw particle
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = particle.hovered ? '#22d3ee' : 'rgba(59, 130, 246, 0.6)';
      this.ctx.fill();
    }

    // Update spawned particles
    for (let i = this.spawnedParticles.length - 1; i >= 0; i--) {
      const p = this.spawnedParticles[i];
      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > 10) p.trail.shift();
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.95;
      p.vy *= 0.95;
      p.life -= p.decay;

      // Draw trail
      if (p.trail.length > 1) {
        const avgLife = Math.max(0.2, p.life);
        this.ctx.strokeStyle = p.color;
        this.ctx.lineWidth = p.radius * avgLife * 0.5;
        this.ctx.lineCap = 'round';
        this.ctx.beginPath();
        this.ctx.moveTo(p.trail[0].x, p.trail[0].y);
        for (let j = 1; j < p.trail.length; j++) {
          this.ctx.lineTo(p.trail[j].x, p.trail[j].y);
        }
        this.ctx.stroke();
      }

      // Draw particle head
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius * Math.max(0.2, p.life), 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.fill();

      if (p.life <= 0) {
        this.spawnedParticles.splice(i, 1);
      }
    }

    if (this.mouse.isDown) {
      this.spawnParticles(this.mouse.x, this.mouse.y);
    }

    this.animFrame = requestAnimationFrame(() => this.update());
  }
}
