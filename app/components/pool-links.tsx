"use client";

import { useEffect, useRef } from "react";
import { SocialIcon } from "@/app/components/social-icon";

/*
  Her contact links as balls that rest on the floor of the footer band
  (9 Dec, after ajanwachuku.work's "Give the logos a nudge.").

  9 Dec, her video "study aj's logos' movement": on his site you don't click,
  you only HOVER, and the logo pops up; the ones packed beside it feel the
  knock too, like real balls set against each other, then everything settles,
  sometimes resting on top of another. So:
  - the balls start touching, shoulder to shoulder, so a knock travels;
  - hovering a ball pops it up, thrown the way the mouse was moving;
  - real 2D rigid-disk physics: every ball has spin and friction, so a hit
    drags its neighbours round, they roll, slow, and come to rest, and a ball
    can sit in the dip between two others.
  Drag and let go still throws a ball; a tap without dragging opens the link.
  Positions are written straight to the DOM each frame; the loop sleeps once
  everything is still.
*/

export type PoolLink = { label: string; href: string; color: string };

type Ball = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number; // spin, rad/s
  a: number; // angle, rad
  im: number; // 1/mass (0 while held: a held ball pushes, it isn't pushed)
  cool: number; // time of its last hover pop
  el: HTMLElement | null;
  face: HTMLElement | null;
};

const GRAVITY = 2600; // px/s²
const AIR = 0.15; // per second
const SPIN_DRAG = 1.6; // per second while touching something: rolling resistance
const E_BALL = 0.28; // bounce between balls: dull, like his logos, not pool-hard
const E_FLOOR = 0.3;
const E_WALL = 0.5;
const MU = 0.55; // friction at every contact: what makes a knock spread and stacks hold
const CAP = 3200; // fastest throw, px/s
const SUBSTEPS = 8;
const ITERS = 4;

export function PoolLinks({ links, hint }: { links: PoolLink[]; hint?: string }) {
  const table = useRef<HTMLDivElement>(null);
  const balls = useRef<Ball[]>([]);
  const size = useRef({ w: 0, h: 0, r: 44, left: 64 });
  const raf = useRef<number | null>(null);
  const last = useRef(0);
  const calm = useRef(0); // seconds everything has been nearly still
  const drag = useRef<{ i: number; id: number; moved: number; hist: { x: number; y: number; t: number }[] } | null>(null);
  const suppressClick = useRef(false);
  const mouse = useRef<{ x: number; y: number; t: number; vx: number; vy: number } | null>(null);

  // At rest in a row on the floor, touching, from the page's left edge (64px, 16 on phones).
  // A slight random tilt on each icon, as his logos sit.
  function lineUp() {
    const { h, r, left } = size.current;
    balls.current.forEach((b, i) => {
      b.x = left + r + i * r * 2;
      b.y = h - r;
      b.vx = b.vy = b.w = 0;
      b.a = ((i * 37) % 11 - 5) * 0.03;
    });
  }

  // One contact between ball A and ball B (or a wall/floor when B is null). n points from A to B.
  function contact(A: Ball, B: Ball | null, nx: number, ny: number, e: number) {
    const r = size.current.r;
    const imA = A.im, imB = B ? B.im : 0;
    if (imA + imB === 0) return;
    const iiA = imA * (2 / (r * r)), iiB = imB * (2 / (r * r)); // solid disk: I = m r² / 2
    // Velocity of each surface at the contact point.
    const cax = A.vx - A.w * ny * r, cay = A.vy + A.w * nx * r;
    const cbx = B ? B.vx + B.w * ny * r : 0, cby = B ? B.vy - B.w * nx * r : 0;
    const rx = cbx - cax, ry = cby - cay;
    const vn = rx * nx + ry * ny;
    if (vn >= 0) return; // already parting
    const bounce = -vn < 140 ? 0 : e; // a slow touch just stops: no buzzing at rest
    const jn = (-(1 + bounce) * vn) / (imA + imB);
    A.vx -= jn * nx * imA; A.vy -= jn * ny * imA;
    if (B) { B.vx += jn * nx * imB; B.vy += jn * ny * imB; }
    // Friction along the surface: this is what turns a knock into spin and drags neighbours along.
    const tx = -ny, ty = nx;
    const vt = rx * tx + ry * ty;
    const kt = imA + imB + r * r * (iiA + iiB);
    let jt = -vt / kt;
    const max = MU * jn;
    jt = Math.max(-max, Math.min(max, jt));
    A.vx -= jt * tx * imA; A.vy -= jt * ty * imA; A.w -= jt * r * iiA;
    if (B) { B.vx += jt * tx * imB; B.vy += jt * ty * imB; B.w -= jt * r * iiB; }
  }

  function step(dt: number) {
    const { w, h, r } = size.current;
    const bs = balls.current;
    const air = Math.exp(-AIR * dt);
    for (const b of bs) {
      if (!b.im) continue;
      b.vy += GRAVITY * dt;
      b.vx *= air;
      b.vy *= air;
    }
    for (let it = 0; it < ITERS; it++) {
      for (const b of bs) {
        if (b.y >= h - r - 0.5) contact(b, null, 0, 1, E_FLOOR);
        if (b.x <= r + 0.5) contact(b, null, -1, 0, E_WALL);
        if (b.x >= w - r - 0.5) contact(b, null, 1, 0, E_WALL);
        if (b.y <= r + 0.5) contact(b, null, 0, -1, E_WALL);
      }
      for (let i = 0; i < bs.length; i++)
        for (let j = i + 1; j < bs.length; j++) {
          const a = bs[i], b = bs[j];
          const dx = b.x - a.x, dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.01;
          if (d <= 2 * r + 0.5) contact(a, b, dx / d, dy / d, E_BALL);
        }
    }
    const touching = new Set<Ball>();
    for (const b of bs) {
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.a += b.w * dt;
    }
    // Push overlaps apart (by mass), then keep everyone inside the band.
    for (let i = 0; i < bs.length; i++)
      for (let j = i + 1; j < bs.length; j++) {
        const a = bs[i], b = bs[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 0.01;
        const over = 2 * r - d;
        if (over <= 0) continue;
        touching.add(a); touching.add(b);
        const sum = a.im + b.im;
        if (!sum) continue;
        const k = (Math.max(0, over - 0.2) * 0.8) / sum;
        a.x -= (dx / d) * k * a.im; a.y -= (dy / d) * k * a.im;
        b.x += (dx / d) * k * b.im; b.y += (dy / d) * k * b.im;
      }
    for (const b of bs) {
      if (b.y >= h - r - 0.5) touching.add(b);
      b.x = Math.min(Math.max(b.x, r), w - r);
      b.y = Math.min(Math.max(b.y, r), h - r);
      if (touching.has(b)) b.w *= Math.exp(-SPIN_DRAG * dt);
    }
  }

  function paint() {
    const { r } = size.current;
    for (const b of balls.current) {
      if (b.el) b.el.style.transform = `translate(${b.x - r}px, ${b.y - r}px)`;
      if (b.face) b.face.style.transform = `rotate(${b.a}rad)`;
    }
  }

  function loop(now: number) {
    const dt = Math.min(0.032, (now - last.current) / 1000 || 0.016);
    last.current = now;
    for (let s = 0; s < SUBSTEPS; s++) step(dt / SUBSTEPS);
    paint();
    const { r } = size.current;
    const fastest = Math.max(0, ...balls.current.map((b) => Math.hypot(b.vx, b.vy) + Math.abs(b.w) * r));
    calm.current = fastest < 10 ? calm.current + dt : 0;
    if (drag.current || calm.current < 0.5) raf.current = requestAnimationFrame(loop);
    else {
      for (const b of balls.current) b.vx = b.vy = b.w = 0;
      raf.current = null;
    }
  }

  function wake() {
    calm.current = 0;
    if (raf.current) return;
    last.current = performance.now();
    raf.current = requestAnimationFrame(loop);
  }

  useEffect(() => {
    const el = table.current!;
    const measure = () => {
      const w = el.clientWidth, h = el.clientHeight;
      // Bold, after ajanwachuku.work: 88px balls, 56px on phones (six fit in a row at 390).
      const r = w < 520 ? 28 : 44;
      const left = w >= 1024 ? 64 : 16;
      const first = size.current.w === 0;
      size.current = { w, h, r, left };
      el.style.setProperty("--ball", `${r * 2}px`);
      if (first) lineUp();
      else {
        for (const b of balls.current) {
          b.x = Math.min(Math.max(b.x, r), w - r);
          b.y = Math.min(Math.max(b.y, r), h - r);
        }
        wake(); // let them fall back onto the new floor
      }
      paint();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      ro.disconnect();
      if (raf.current) cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The mouse's own speed over the band, so a hover pops a ball the way the hand was moving.
  function onTableMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    const rect = table.current!.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top, t = e.timeStamp;
    const m = mouse.current;
    if (m && t > m.t) {
      const k = Math.min(1, (t - m.t) / 60);
      m.vx = m.vx * (1 - k) + (((x - m.x) / (t - m.t)) * 1000) * k;
      m.vy = m.vy * (1 - k) + (((y - m.y) / (t - m.t)) * 1000) * k;
      m.x = x; m.y = y; m.t = t;
    } else mouse.current = { x, y, t, vx: 0, vy: 0 };
  }

  // Hover = a nudge: up, plus a push away from where the pointer came in and along its path.
  function onEnter(i: number, e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || drag.current) return;
    const b = balls.current[i];
    const now = performance.now();
    if (now - b.cool < 280) return;
    b.cool = now;
    const rect = table.current!.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const m = mouse.current;
    const hand = m ? Math.max(-900, Math.min(900, m.vx * 0.35)) : 0;
    const side = (b.x - px) * 5; // touched on its left edge → it goes right
    b.vy = Math.min(b.vy, 0) - (820 + Math.random() * 260);
    b.vx += hand + side;
    b.w += (hand + side) / size.current.r + (Math.random() - 0.5) * 6;
    wake();
  }

  // Throw: drag a ball and let go; its speed when released is its new speed.
  function onDown(i: number, e: React.PointerEvent) {
    if (e.button !== 0) return;
    const rect = table.current!.getBoundingClientRect();
    const p = { x: e.clientX - rect.left, y: e.clientY - rect.top, t: e.timeStamp };
    drag.current = { i, id: e.pointerId, moved: 0, hist: [p] };
    suppressClick.current = false;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const b = balls.current[i];
    b.vx = b.vy = b.w = 0;
    b.im = 0;
    wake();
  }
  function onMove(e: React.PointerEvent) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const rect = table.current!.getBoundingClientRect();
    const { w, h, r } = size.current;
    const x = Math.min(Math.max(e.clientX - rect.left, r), w - r);
    const y = Math.min(Math.max(e.clientY - rect.top, r), h - r);
    const prev = d.hist[d.hist.length - 1];
    d.moved += Math.hypot(x - prev.x, y - prev.y);
    d.hist.push({ x, y, t: e.timeStamp });
    if (d.hist.length > 6) d.hist.shift();
    const b = balls.current[d.i];
    // While held it moves with the hand, and the others feel it (its speed counts in their contacts).
    const dt = Math.max(0.008, (e.timeStamp - prev.t) / 1000);
    b.vx = (x - b.x) / dt;
    b.vy = (y - b.y) / dt;
    b.x = x;
    b.y = y;
    if (d.moved > 6) suppressClick.current = true;
  }
  function onUp(e: React.PointerEvent) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const b = balls.current[d.i];
    b.im = 1;
    b.vx = b.vy = 0;
    const a = d.hist[0], z = d.hist[d.hist.length - 1];
    const dt = (z.t - a.t) / 1000;
    if (dt > 0 && d.moved > 6) {
      b.vx = Math.max(-CAP, Math.min(CAP, (z.x - a.x) / dt));
      b.vy = Math.max(-CAP, Math.min(CAP, (z.y - a.y) / dt));
      b.w = b.vx / size.current.r;
    }
    b.cool = performance.now(); // no hover pop the moment it's let go
    drag.current = null;
    wake();
  }

  return (
    <div
      ref={table}
      onPointerMove={onTableMove}
      className="relative h-[420px] w-full overflow-hidden bg-pool sm:h-[560px]"
    >
      {hint && (
        <p className="pointer-events-none absolute left-4 top-5 text-sm leading-5 text-work-label lg:left-16 lg:top-6">
          {hint}
        </p>
      )}
      {links.map((l, i) => (
        <a
          key={l.label}
          ref={(el) => { (balls.current[i] ??= blank()).el = el; }}
          href={l.href}
          target={l.href.startsWith("mailto:") ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={l.label}
          draggable={false}
          onPointerEnter={(e) => onEnter(i, e)}
          onPointerDown={(e) => onDown(i, e)}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onClick={(e) => { if (suppressClick.current) e.preventDefault(); }}
          className="pool-ball group absolute left-0 top-0 block cursor-grab touch-none select-none rounded-full active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fg"
          style={{ width: "var(--ball)", height: "var(--ball)", background: ballFill(l.color) }}
        >
          {/* The icon big and white straight on the ball (no white disc), so it reads bold. */}
          <span
            ref={(el) => { (balls.current[i] ??= blank()).face = el; }}
            className="absolute inset-[29%] grid place-items-center text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)] [&_svg]:size-full"
          >
            <SocialIcon label={l.label} size={24} />
          </span>
          {/* Name on hover, above the ball (they rest on the floor). */}
          <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-fg px-2.5 py-1 text-xs font-medium text-work opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            {l.label}
          </span>
        </a>
      ))}
    </div>
  );
}

function blank(): Ball {
  return { x: 0, y: 0, vx: 0, vy: 0, w: 0, a: 0, im: 1, cool: 0, el: null, face: null };
}

/** A glossy ball: the colour, a soft highlight top-left, a shade bottom-right. */
function ballFill(color: string) {
  return `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.55) 0, rgba(255,255,255,0) 34%), radial-gradient(circle at 70% 75%, rgba(0,0,0,0.28) 0, rgba(0,0,0,0) 55%), ${color}`;
}
