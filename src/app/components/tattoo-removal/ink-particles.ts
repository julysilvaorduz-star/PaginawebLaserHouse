/**
 * Partículas de tinta: puntitos café que aparecen, se dispersan despacio y se
 * desvanecen, como la tinta que el láser fragmenta. Se dibujan en un canvas
 * en la parte izquierda de la sección.
 */

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  max: number;
  color: string;
};

const COLORS = ['#795c46', '#c9b69e', '#49372b'];
const COUNT = 70;

export function startInkParticles(canvas: HTMLCanvasElement): {
  play: () => void;
  pause: () => void;
  destroy: () => void;
} {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return { play: () => {}, pause: () => {}, destroy: () => {} };
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = 0;
  let height = 0;
  let frame = 0;
  let running = false;

  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const spawn = (randomAge = false): Particle => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.4;
    const speed = 0.08 + Math.random() * 0.3;
    const max = 260 + Math.random() * 260;
    return {
      // Nacen sobre todo cerca del borde izquierdo y se van apagando hacia la derecha
      x: Math.pow(Math.random(), 1.6) * width * 0.9,
      y: Math.random() * height,
      vx: Math.cos(angle) * speed + 0.12,
      vy: Math.sin(angle) * speed,
      r: 1 + Math.random() * 2.6,
      life: randomAge ? Math.random() * max : 0,
      max,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    };
  };

  let particles: Particle[] = [];

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life++;
      const t = p.life / p.max;
      if (t >= 1) {
        particles[i] = spawn();
        continue;
      }
      // Aparece suave, se mantiene y se desvanece mientras se encoge
      const alpha = (t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85) * 0.5;
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (1 - t * 0.6), 0, Math.PI * 2);
      ctx.fill();
    }
    frame = requestAnimationFrame(draw);
  };

  const onResize = () => resize();
  resize();
  particles = Array.from({ length: COUNT }, () => spawn(true));
  window.addEventListener('resize', onResize, { passive: true });

  return {
    play: () => {
      if (!running) {
        running = true;
        frame = requestAnimationFrame(draw);
      }
    },
    pause: () => {
      running = false;
      cancelAnimationFrame(frame);
    },
    destroy: () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
    },
  };
}
