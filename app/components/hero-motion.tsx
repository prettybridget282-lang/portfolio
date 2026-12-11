"use client";

import { useEffect } from "react";

/*
  The hero's movement, after the hero on onlines.com.ar (its home-hero script):

  1. Entrance, once the visitor is past the opening screen: the grid fades in,
     the panels fade up one after another, the app tiles pop in, and the six
     cursor tags fly in from outside.
  2. The tags then keep wandering on looping paths, pausing at each stop with
     a small "click".
  3. Panels and tiles float gently all the time, and drift at their own speed
     as the page scrolls (parallax, capped at 56px).
  4. The code window types its code out, waits, deletes it, and starts again.

  Everything continuous runs on one requestAnimationFrame loop that stops
  while the hero is off screen. Anyone who asked their device for less motion
  gets the finished picture straight away, with nothing moving.
*/

// Wandering paths, in px from each tag's place in her design (onlines' paths,
// at 70% so the tags stay near her name). First and last point are home.
const PATHS: [number, number][][] = [
  [[0, 0], [180, -280], [-150, -400], [250, -150], [-200, 20], [80, 40], [0, 0]],
  [[0, 0], [-220, -180], [-350, 50], [-120, 200], [100, 280], [200, 60], [0, 0]],
  [[0, 0], [200, 150], [350, -80], [150, -250], [-100, -300], [-250, -100], [0, 0]],
  [[0, 0], [300, -120], [400, 100], [200, 280], [-50, 200], [-150, 50], [0, 0]],
  [[0, 0], [-180, -220], [80, -350], [280, -180], [320, 60], [120, 180], [0, 0]],
  [[0, 0], [-250, 150], [-350, -60], [-180, -250], [60, -300], [200, -80], [0, 0]],
].map((path) => path.map(([x, y]) => [x * 0.7, y * 0.7] as [number, number]));

const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function HeroMotion() {
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    // ---- one animation loop for everything, paused while the hero is off screen ----
    const tasks = new Set<(now: number) => void>();
    let raf = 0;
    let onScreen = true;
    const loop = (now: number) => {
      tasks.forEach((t) => t(now));
      raf = onScreen && tasks.size ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!raf && onScreen && tasks.size) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) kick();
      else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(hero);

    // ---- typing ----
    const codeEls = Array.from(hero.querySelectorAll<HTMLElement>("[data-hp-code]"));
    const code = codeEls[0]?.textContent ?? "";
    const setCode = (s: string) => codeEls.forEach((el) => (el.textContent = s));
    let typeTimer = 0;
    let chars = 0;
    let deleting = false;
    const typeTick = () => {
      if (!onScreen) {
        typeTimer = window.setTimeout(typeTick, 400);
        return;
      }
      if (!deleting) {
        chars++;
        setCode(code.slice(0, chars));
        if (chars >= code.length) {
          deleting = true;
          typeTimer = window.setTimeout(typeTick, 3000);
          return;
        }
        typeTimer = window.setTimeout(typeTick, 30 + Math.random() * 25 - 10);
      } else {
        chars--;
        setCode(code.slice(0, chars));
        if (chars <= 0) {
          deleting = false;
          typeTimer = window.setTimeout(typeTick, 800);
          return;
        }
        typeTimer = window.setTimeout(typeTick, 15);
      }
    };

    const ins = (sel: string) => Array.from(hero.querySelectorAll<HTMLElement>(sel));
    const cleanups: (() => void)[] = [];

    // ---- the grid: whole cells that fill the hero exactly, and a hover trail ----
    const grid = hero.querySelector<HTMLElement>("[data-hp-grid]");
    let cellW = 0;
    let cellH = 0;
    const measure = () => {
      if (!grid) return;
      const target = window.innerWidth < 1024 ? 45 : 60;
      const w = grid.offsetWidth;
      const h = grid.offsetHeight;
      if (!w || !h) return;
      cellW = w / Math.max(1, Math.round(w / target));
      cellH = h / Math.max(1, Math.round(h / target));
      grid.style.setProperty("--cell-w", `${cellW}px`);
      grid.style.setProperty("--cell-h", `${cellH}px`);
    };
    measure();
    let measureTimer = 0;
    const onResize = () => {
      clearTimeout(measureTimer);
      measureTimer = window.setTimeout(measure, 200);
    };
    window.addEventListener("resize", onResize, { passive: true });
    cleanups.push(() => window.removeEventListener("resize", onResize));

    // 12 recycled highlight cells: each lights the cell under the mouse, then
    // fades out over 600ms, so moving the mouse leaves a short trail.
    if (grid && !reduce && window.matchMedia("(hover: hover)").matches) {
      const pool = Array.from({ length: 12 }, () => {
        const el = document.createElement("div");
        el.className = "hp-lit";
        grid.appendChild(el);
        return { el, timer: 0 };
      });
      let next = 0;
      let lastCell = "";
      let px = 0;
      let py = 0;
      let pending = 0;
      const light = (col: number, row: number) => {
        const item = pool[next];
        next = (next + 1) % pool.length;
        clearTimeout(item.timer);
        item.el.style.transition = "none";
        item.el.classList.remove("is-lit");
        item.el.style.transform = `translate(${col * cellW}px, ${row * cellH}px)`;
        requestAnimationFrame(() => {
          item.el.style.transition = "";
          item.el.classList.add("is-lit");
        });
        item.timer = window.setTimeout(() => item.el.classList.remove("is-lit"), 600);
      };
      // The grid sits under the text and pieces, so listen on the whole hero.
      const onMove = (e: MouseEvent) => {
        px = e.clientX;
        py = e.clientY;
        if (pending) return;
        pending = requestAnimationFrame(() => {
          pending = 0;
          if (!cellW || !cellH) return;
          const r = grid.getBoundingClientRect();
          const col = Math.floor((px - r.left) / cellW);
          const row = Math.floor((py - r.top) / cellH);
          const cell = `${col}:${row}`;
          if (cell === lastCell) return;
          lastCell = cell;
          light(col, row);
        });
      };
      const onLeave = () => (lastCell = "");
      hero.addEventListener("mousemove", onMove, { passive: true });
      hero.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        hero.removeEventListener("mousemove", onMove);
        hero.removeEventListener("mouseleave", onLeave);
        pool.forEach((p) => {
          clearTimeout(p.timer);
          p.el.remove();
        });
      });
    }

    function start() {
      if (hero!.dataset.hpStarted) return;
      hero!.dataset.hpStarted = "1";

      const grids = ins("[data-hp-grid]");
      measure();
      const floats = ins("[data-hp-float]");
      const tags = ins("[data-hp-tag]");

      if (reduce) {
        ins(".hp-in, .hp-tag, .hp-grid").forEach((el) => el.classList.add("is-visible"));
        return;
      }

      // 1. Entrance. Both theme copies get the same timing.
      grids.forEach((el) => el.classList.add("is-visible"));
      const panelOrder = ["wireframe", "notes-window", "code-window", "move-naija"];
      floats.forEach((wrap) => {
        const inner = wrap.firstElementChild as HTMLElement;
        const img = inner.querySelector("img")?.getAttribute("src") ?? "";
        const kind = inner.dataset.kind;
        const appOrder = ["vscode", "figma", "notion", "claude"];
        const delay = inner.dataset.delay
          ? Number(inner.dataset.delay)
          : kind === "app"
            ? 300 + appOrder.findIndex((n) => img.includes(`/${n}-`)) * 120
            : 120 + panelOrder.findIndex((n) => img.includes(`/${n}-`)) * 140;
        later(() => inner.classList.add("is-visible"), delay);
      });

      // 2. Tags fly in from outside the hero, then wander.
      tags.forEach((wrap) => {
        const i = Number(wrap.dataset.hpTag);
        const inner = wrap.firstElementChild as HTMLElement;
        // phone tags (10 Dec) wander a fraction as far: data-hp-reach
        const reach = Number(wrap.dataset.hpReach) || 1;
        const path = PATHS[i % PATHS.length].map(([x, y]) => [x * reach, y * reach] as [number, number]);
        // from the hero's middle out through the tag, well beyond it
        const r = wrap.getBoundingClientRect();
        const h = hero!.getBoundingClientRect();
        const dx = r.left + r.width / 2 - (h.left + h.width / 2);
        const dy = r.top + r.height / 2 - (h.top + h.height / 2);
        const len = Math.hypot(dx, dy) || 1;
        const entry: [number, number] = [(dx / len) * 320, (dy / len) * 320];
        wrap.style.transform = `translate(${entry[0]}px, ${entry[1]}px)`;

        later(() => {
          inner.classList.add("is-visible");
          let from = entry;
          let to = path[1];
          let idx = 0; // index of the point we're heading away from, once in the loop
          let phase: "move" | "pause" = "move";
          let t0 = -1;
          let clicked = false;
          const moveMs = () => 1500 + i * 130 + (idx % 2) * 180;
          const pauseMs = () => 420 + ((i + idx) % 3) * 140;
          tasks.add((now) => {
            if (t0 < 0) t0 = now;
            if (phase === "move") {
              const p = Math.min((now - t0) / moveMs(), 1);
              const e = easeInOutSine(p);
              wrap.style.transform = `translate(${lerp(from[0], to[0], e).toFixed(1)}px, ${lerp(from[1], to[1], e).toFixed(1)}px)`;
              if (p >= 1) {
                idx = (idx + 1) % path.length;
                phase = "pause";
                t0 = now;
                clicked = false;
              }
            } else {
              if (!clicked && now - t0 > 90 && idx !== 0 && idx % 2 === i % 2) {
                clicked = true;
                inner.classList.add("is-clicking");
                later(() => inner.classList.remove("is-clicking"), 220);
              }
              if (now - t0 >= pauseMs()) {
                from = path[idx];
                to = path[(idx + 1) % path.length];
                phase = "move";
                t0 = now;
              }
            }
          });
          kick();
        }, 400 + i * 255);
      });

      // 3. Floating + parallax for panels and tiles.
      // data-hp-still pieces (the Move Naija phone, 7 Dec) enter but never float or drift.
      const items = floats.filter((el) => !("hpStill" in el.dataset)).map((el, k) => ({
        el,
        parallax: Number(el.dataset.hpFloat) || 0,
        phase: (k * 1.7) % (Math.PI * 2),
        speed: 0.0006 + (k % 4) * 0.00009,
        amp: 6 + (k % 3),
        ampX: 1.5 + (k % 2),
        rotAmp: 0.5 + (k % 3) * 0.15,
      }));
      let scrollY = window.scrollY;
      const onScroll = () => (scrollY = window.scrollY);
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
      let f0 = -1;
      tasks.add((now) => {
        if (f0 < 0) f0 = now;
        const ramp = Math.min((now - f0) / 800, 1);
        const scrolled = scrollY - (hero!.offsetTop || 0);
        for (const it of items) {
          const fy = Math.sin(now * it.speed + it.phase) * it.amp * ramp;
          const fx = Math.cos(now * it.speed * 0.8 + it.phase) * it.ampX * ramp;
          const fr = Math.sin(now * it.speed * 0.6 + it.phase) * it.rotAmp * ramp;
          const py = Math.max(-56, Math.min(56, scrolled * it.parallax));
          it.el.style.transform = `translate(${fx.toFixed(2)}px, ${(fy + py).toFixed(2)}px) rotate(${fr.toFixed(2)}deg)`;
        }
      });
      kick();

      // 4. Typing, after the entrance has settled.
      if (codeEls.length) {
        setCode("");
        later(() => (typeTimer = window.setTimeout(typeTick, 500)), 1800);
      }
    }

    // Start once the visitor is past the opening screen.
    const root = document.documentElement;
    if (root.hasAttribute("data-entered")) later(start, 150);
    const mo = new MutationObserver(() => {
      if (root.hasAttribute("data-entered")) later(start, 150);
    });
    mo.observe(root, { attributes: true, attributeFilter: ["data-entered"] });

    return () => {
      mo.disconnect();
      io.disconnect();
      timers.forEach(clearTimeout);
      clearTimeout(typeTimer);
      if (raf) cancelAnimationFrame(raf);
      tasks.clear();
      clearTimeout(measureTimer);
      cleanups.forEach((c) => c());
      delete hero.dataset.hpStarted;
    };
  }, []);

  return null;
}
