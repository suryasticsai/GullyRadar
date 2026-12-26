import { useEffect, useRef } from 'react';

/** Pure-canvas deep-space scene: layered parallax stars, twinkle, nebula and shooting stars. */
export default function SpaceScene({ bearing = 0 }) {
  const canvasRef = useRef(null);
  const bearingRef = useRef(0);
  useEffect(() => { bearingRef.current = Number(bearing) || 0; }, [bearing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    let ctx = null;
    try { ctx = canvas.getContext('2d'); } catch { ctx = null; }
    if (!ctx) return undefined;

    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let last = 0;
    let shooting = [];
    let nextShoot = 1400;
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const stars = [];
    const reduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const seedStars = () => {
      stars.length = 0;
      const count = Math.min(420, Math.max(180, Math.round((w * h) / 5200)));
      for (let i = 0; i < count; i++) {
        const depth = Math.random(); // 0 far → 1 near
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.35 + depth * 1.5,
          depth,
          baseAlpha: 0.35 + Math.random() * 0.6,
          twinkleSpeed: 0.6 + Math.random() * 2.2,
          phase: Math.random() * Math.PI * 2,
          driftX: (Math.random() - 0.5) * (0.02 + depth * 0.07),
          driftY: (Math.random() - 0.5) * (0.015 + depth * 0.05),
          hue: Math.random() < 0.16 ? 42 : Math.random() < 0.35 ? 205 : 0,
        });
      }
    };

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = window.innerWidth || 1024;
      h = window.innerHeight || 768;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!stars.length || stars.length < 100) seedStars();
    };

    const spawnShoot = (now) => {
      const fromLeft = Math.random() < 0.5;
      shooting.push({
        x: fromLeft ? -30 : w * (0.25 + Math.random() * 0.7),
        y: Math.random() * h * 0.55,
        vx: (fromLeft ? 1 : -1) * (420 + Math.random() * 320),
        vy: 170 + Math.random() * 150,
        life: 0,
        maxLife: 0.75 + Math.random() * 0.5,
        size: 1.4 + Math.random() * 1.2,
        startedAt: now,
      });
      nextShoot = 2600 + Math.random() * 5200;
    };

    const draw = (now, dt) => {
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      const px = (pointer.x - 0.5) * 2;
      const py = (pointer.y - 0.5) * 2;

      for (const s of stars) {
        if (!reduced) {
          s.x += s.driftX * dt * 60;
          s.y += s.driftY * dt * 60;
          if (s.x < -4) s.x = w + 4;
          if (s.x > w + 4) s.x = -4;
          if (s.y < -4) s.y = h + 4;
          if (s.y > h + 4) s.y = -4;
        }
        const brg = bearingRef.current || 0;
        const ox = -px * s.depth * 22 + Math.sin((brg * Math.PI) / 180) * s.depth * 34;
        const oy = -py * s.depth * 14 + Math.cos((brg * Math.PI) / 180) * s.depth * 10;
        const tw = 0.62 + 0.38 * Math.sin(now * 0.001 * s.twinkleSpeed + s.phase);
        const alpha = s.baseAlpha * tw;
        const x = s.x + ox;
        const y = s.y + oy;
        if (s.r > 1.15) {
          const g = ctx.createRadialGradient(x, y, 0, x, y, s.r * 5);
          g.addColorStop(0, s.hue === 42 ? `rgba(255,225,170,${alpha})` : s.hue === 205 ? `rgba(170,210,255,${alpha})` : `rgba(255,255,255,${alpha})`);
          g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, s.r * 5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = s.hue === 42
          ? `rgba(255,234,190,${alpha})`
          : s.hue === 205
            ? `rgba(196,222,255,${alpha})`
            : `rgba(255,255,255,${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shooting stars
      if (!reduced) {
        if (now > nextShoot) spawnShoot(now);
        const alive = [];
        for (const sh of shooting) {
          const age = (now - sh.startedAt) / 1000;
          if (age > sh.maxLife) continue;
          alive.push(sh);
          const t = age / sh.maxLife;
          const x = sh.x + sh.vx * age;
          const y = sh.y + sh.vy * age;
          const tailX = x - sh.vx * 0.16;
          const tailY = y - sh.vy * 0.16;
          const alpha = Math.sin(t * Math.PI) * 0.9;
          const grad = ctx.createLinearGradient(x, y, tailX, tailY);
          grad.addColorStop(0, `rgba(255,255,255,${alpha})`);
          grad.addColorStop(0.45, `rgba(150,200,255,${alpha * 0.55})`);
          grad.addColorStop(1, 'rgba(150,200,255,0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = sh.size;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();
          const glow = ctx.createRadialGradient(x, y, 0, x, y, 7);
          glow.addColorStop(0, `rgba(255,255,255,${alpha})`);
          glow.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(x, y, 7, 0, Math.PI * 2);
          ctx.fill();
        }
        shooting = alive;
      }
    };

    const loop = (now) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      draw(now, dt);
      raf = requestAnimationFrame(loop);
    };

    const onPointer = (e) => {
      if (w && h) {
        pointer.tx = (e.clientX || 0) / w;
        pointer.ty = (e.clientY || 0) / h;
      }
    };
    const onOrient = (e) => {
      if (e.gamma != null && e.beta != null) {
        pointer.tx = 0.5 + Math.max(-1, Math.min(1, e.gamma / 45)) * 0.5;
        pointer.ty = 0.5 + Math.max(-1, Math.min(1, (e.beta - 45) / 45)) * 0.5;
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('deviceorientation', onOrient, { passive: true });

    if (reduced) {
      draw(performance.now(), 0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('deviceorientation', onOrient);
    };
  }, []);

  return (
    <div className="space-scene" aria-hidden="true">
      <div className="space-nebula nebula-one"></div>
      <div className="space-nebula nebula-two"></div>
      <div className="space-planet"></div>
      <canvas ref={canvasRef} className="space-canvas"></canvas>
    </div>
  );
}
