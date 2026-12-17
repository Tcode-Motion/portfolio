import React, { useEffect, useRef } from 'react';

/**
 * Lightweight 3D particle globe (Canvas 2D projection, no Three.js).
 * - lazy-loaded after hero paint (see HeroModule)
 * - pauses offscreen / tab hidden, reduced-motion = one static frame
 * - low DPR cap (1 small screens, 1.5 max), ~30fps, fewer points on mobile
 */
export const PlanetaryGlobe: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmall = window.innerWidth < 768;
    const count = isSmall ? 650 : 1300;
    const pts = new Float32Array(count * 3);
    const cols: string[] = new Array(count);
    const palette = ['#c4ff36', '#a3e635', '#f59e0b', '#e2e8f0', '#10b981', '#94a3b8'];
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      pts[i * 3] = Math.cos(theta) * Math.sin(phi);
      pts[i * 3 + 1] = Math.cos(phi);
      pts[i * 3 + 2] = Math.sin(theta) * Math.sin(phi);
      cols[i] = phi < 0.5 || phi > Math.PI - 0.5 ? '#f8fafc' : palette[i % palette.length];
    }
    let w = 0, h = 0, raf = 0, running = false, visible = true, last = 0, rot = 0.6;
    const tilt = 0.42, cosT = Math.cos(tilt), sinT = Math.sin(tilt);
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.36;
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.97, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(6,9,16,0.92)'; ctx.fill();
      ctx.strokeStyle = 'rgba(196,255,54,0.18)'; ctx.lineWidth = 1; ctx.stroke();
      const cosR = Math.cos(rot), sinR = Math.sin(rot);
      for (let i = 0; i < count; i++) {
        const x0 = pts[i * 3], y0 = pts[i * 3 + 1], z0 = pts[i * 3 + 2];
        const x = x0 * cosR + z0 * sinR;
        const z1 = -x0 * sinR + z0 * cosR;
        const y = y0 * cosT - z1 * sinT;
        const z = y0 * sinT + z1 * cosT;
        const depth = (z + 1) / 2;
        ctx.globalAlpha = 0.15 + depth * 0.85;
        ctx.fillStyle = cols[i];
        ctx.beginPath();
        ctx.arc(cx + x * R, cy + y * R, 0.7 + depth * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      for (const [scale, alpha, squash, phase] of [[1.32, 0.55, 0.34, 0.5], [1.55, 0.35, 0.42, -0.7]] as const) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, R * scale, R * scale * squash, phase, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(196,255,54,${alpha})`; ctx.lineWidth = 1; ctx.stroke();
        const a = rot * 1.6 + phase * 3;
        const sx = Math.cos(a) * R * scale, sy = Math.sin(a) * R * scale * squash;
        ctx.beginPath();
        ctx.arc(cx + sx * Math.cos(phase) - sy * Math.sin(phase), cy + sx * Math.sin(phase) + sy * Math.cos(phase), 2.4, 0, Math.PI * 2);
        ctx.fillStyle = '#c4ff36'; ctx.fill();
      }
    };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, isSmall ? 1 : 1.5);
      w = Math.max(1, Math.round(rect.width)); h = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw();
    };
    const frame = (t: number) => {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      if (t - last < 33) return;
      last = t; rot += 0.006; draw();
    };
    const start = () => { if (!running && !reduced && visible && !document.hidden) { running = true; raf = requestAnimationFrame(frame); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    const io = new IntersectionObserver((e) => { visible = e[0]?.isIntersecting ?? true; if (visible) start(); else stop(); }, { threshold: 0.02 });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    resize(); if (reduced) draw(); else start();
    return () => { stop(); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', onVis); };
  }, []);
  return (
    <canvas ref={canvasRef} aria-hidden="true"
      className="absolute pointer-events-none select-none opacity-60 sm:opacity-90 w-[520px] h-[520px] -right-40 top-16 sm:w-[640px] sm:h-[640px] sm:-right-32 lg:w-[760px] lg:h-[760px] lg:right-[-120px] lg:top-1/2 lg:-translate-y-1/2" />
  );
};
export default PlanetaryGlobe;
