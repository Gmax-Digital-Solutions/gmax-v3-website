"use client";

import { useEffect, useRef } from "react";

/*
 * Lead engine lines: a full-bleed 2D canvas behind a section. Lines stream in from every edge to one
 * target point (the centre of `target`, measured from the DOM), dots travel along them (about 1 in 10
 * Teal), lines part around the mouse (fine pointers only), and the target pulses when dots arrive.
 * Ported from docs/reference/background-effects-preview.html.
 */

const S = 36; // points per line
const R = 150; // mouse radius (px)
const SPRING = 0.12;
const LINE = "176,190,255"; // Indigo 300
const LINE_ALPHA = 0.91; // preview drew rgb(150,160,255); same brightness in Indigo 300
const DOT = "176,190,255"; // Indigo 300
const TEAL = "46,216,195";

type Pt = { bx: number; by: number; ox: number; oy: number };
type Line = { pts: Pt[]; w: number; alpha: number };
type Dot = { l: number; s: number; v: number; teal: boolean };

export default function EngineLines({ target }: { target: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const sec = cv?.parentElement;
    const ctx = cv?.getContext("2d");
    if (!cv || !sec || !ctx) return;

    const reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)").matches;
    let motion = !reduceMQ.matches;
    let W = 0, H = 0, d = 1, raf = 0, onScreen = false, last = 0, hitT = 0, pulse = 0;
    let lines: Line[] = [], dots: Dot[] = [];
    let T = { x: 0, y: 0 }, box = { x: 0, y: 0, w: 0, h: 0, r: 0 };
    const mouse = { x: -9999, y: -9999, on: false };
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);

    const measure = () => {
      const sr = sec.getBoundingClientRect();
      const el = sec.querySelector<HTMLElement>(target);
      if (!el) return { x: sr.width * 0.72, y: sr.height / 2 };
      const nr = el.getBoundingClientRect();
      box = { x: nr.left - sr.left, y: nr.top - sr.top, w: nr.width, h: nr.height, r: parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0 };
      return { x: box.x + nr.width / 2, y: box.y + nr.height / 2 };
    };

    const build = () => {
      d = Math.min(window.devicePixelRatio || 1, 1.5);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = Math.round(W * d);
      cv.height = Math.round(H * d);
      T = measure();
      const n = W < 700 ? 90 : 150;
      lines = [];
      for (let i = 0; i < n; i++) {
        const per = 2 * (W + H), u = ((i + rnd(0, 0.8)) / n) * per;
        let sx: number, sy: number;
        if (u < W) { sx = u; sy = -20; }
        else if (u < W + H) { sx = W + 20; sy = u - W; }
        else if (u < 2 * W + H) { sx = 2 * W + H - u; sy = H + 20; }
        else { sx = -20; sy = per - u; }
        const mx = (sx + T.x) / 2, my = (sy + T.y) / 2, dx = T.x - sx, dy = T.y - sy, len = Math.hypot(dx, dy) || 1;
        const bend = rnd(-0.35, 0.35) * len;
        const cx = mx - (dy / len) * bend, cy = my + (dx / len) * bend;
        const pts: Pt[] = [];
        for (let k = 0; k < S; k++) {
          const s = k / (S - 1), a = 1 - s;
          pts.push({ bx: a * a * sx + 2 * a * s * cx + s * s * T.x, by: a * a * sy + 2 * a * s * cy + s * s * T.y, ox: 0, oy: 0 });
        }
        lines.push({ pts, w: rnd(0.5, 1.1), alpha: rnd(0.06, 0.16) * LINE_ALPHA });
      }
      dots = [];
      const nd = W < 700 ? 34 : 60;
      for (let i = 0; i < nd; i++) dots.push({ l: (Math.random() * lines.length) | 0, s: Math.random(), v: rnd(0.05, 0.12), teal: Math.random() < 0.1 });
      paint(0);
      cv.dataset.ready = "";
    };

    const at = (L: Line, s: number): [number, number] => {
      const f = s * (S - 1), k = Math.min(S - 2, f | 0), r = f - k, a = L.pts[k], b = L.pts[k + 1];
      return [a.bx + a.ox + (b.bx + b.ox - a.bx - a.ox) * r, a.by + a.oy + (b.by + b.oy - a.by - a.oy) * r];
    };

    const paint = (dt: number) => {
      const R2 = R * R;
      for (const L of lines)
        for (const p of L.pts) {
          let tx = 0, ty = 0;
          if (mouse.on && motion) {
            const dx = p.bx - mouse.x, dy = p.by - mouse.y, q = dx * dx + dy * dy;
            if (q < R2) {
              const dd = Math.sqrt(q) || 1, f = (1 - dd / R) ** 2 * 46;
              tx = (dx / dd) * f;
              ty = (dy / dd) * f;
            }
          }
          p.ox += (tx - p.ox) * SPRING;
          p.oy += (ty - p.oy) * SPRING;
        }
      ctx.setTransform(d, 0, 0, d, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (const L of lines) {
        ctx.beginPath();
        L.pts.forEach((p, k) => (k ? ctx.lineTo(p.bx + p.ox, p.by + p.oy) : ctx.moveTo(p.bx + p.ox, p.by + p.oy)));
        ctx.strokeStyle = `rgba(${LINE},${L.alpha})`;
        ctx.lineWidth = L.w;
        ctx.stroke();
      }
      for (const D of dots) {
        if (dt) {
          D.s += D.v * dt * (0.6 + D.s);
          if (D.s >= 1) {
            D.s = 0;
            D.l = (Math.random() * lines.length) | 0;
            D.teal = Math.random() < 0.1;
            const now = performance.now();
            if (now - hitT > 700) {
              hitT = now;
              pulse = 1;
            }
          }
        }
        const L = lines[D.l], [x, y] = at(L, D.s), fade = Math.min(1, D.s * 6) * (1 - Math.max(0, D.s - 0.92) / 0.08);
        const [x2, y2] = at(L, Math.max(0, D.s - 0.06));
        const g = ctx.createLinearGradient(x2, y2, x, y);
        const c = D.teal ? TEAL : DOT;
        g.addColorStop(0, `rgba(${c},0)`);
        g.addColorStop(1, `rgba(${c},${0.75 * fade})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = `rgba(${c},${fade})`;
        ctx.beginPath();
        ctx.arc(x, y, D.teal ? 2.4 : 1.8, 0, 6.283);
        ctx.fill();
      }
      // Pulse on the target when dots arrive: an Indigo glow around its outline, fading over 0.6s.
      if (pulse > 0 && box.w) {
        ctx.globalCompositeOperation = "source-over";
        ctx.save();
        ctx.shadowColor = `rgba(88,93,225,${0.6 * pulse})`;
        ctx.shadowBlur = 60;
        ctx.strokeStyle = `rgba(176,190,255,${0.35 * pulse})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(box.x, box.y, box.w, box.h, box.r);
        ctx.stroke();
        ctx.restore();
        pulse = Math.max(0, pulse - dt / 0.6);
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const running = () => onScreen && motion && !document.hidden;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      paint(dt);
      raf = running() ? requestAnimationFrame(loop) : 0;
    };
    const refresh = () => {
      if (running() && !raf) {
        last = 0;
        raf = requestAnimationFrame(loop);
      } else if (!running() && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      if (!motion) {
        mouse.on = false;
        pulse = 0;
        for (const L of lines) for (const p of L.pts) p.ox = p.oy = 0;
        paint(0);
      }
    };

    const ro = new ResizeObserver(build);
    ro.observe(cv);
    const targetEl = sec.querySelector<HTMLElement>(target);
    if (targetEl) ro.observe(targetEl);
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      refresh();
    });
    io.observe(cv);
    const onMotion = (e: MediaQueryListEvent) => {
      motion = !e.matches;
      refresh();
    };
    reduceMQ.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", refresh);

    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.on = true;
    };
    const leave = () => {
      mouse.on = false;
    };
    if (fine) {
      sec.addEventListener("pointermove", move, { passive: true });
      sec.addEventListener("pointerleave", leave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      reduceMQ.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", refresh);
      sec.removeEventListener("pointermove", move);
      sec.removeEventListener("pointerleave", leave);
    };
  }, [target]);

  return <canvas ref={ref} className="fx-canvas" aria-hidden="true" />;
}
