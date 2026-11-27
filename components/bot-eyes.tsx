'use client';

import { useEffect, useRef } from 'react';

/**
 * The Bots of Hilo and StackD (copied from hilo-web/components/hilo-bots.tsx; same maths as Hilo's LiveBot):
 * a body shape and two tall capsule eyes on a sphere. The eyes follow the cursor (or the finger on a phone),
 * drift back to their resting look 1.2 s after it stops, and blink every few seconds.
 * With "reduce motion" they stay still at rest.
 */

export const SHAPES = {
  hexagon: { d: 'M85.9 70.4L70.4 85.9Q61.9 94.4 50.3 91.3L29.1 85.6Q17.5 82.5 14.4 70.9L8.7 49.7Q5.6 38.1 14.1 29.6L29.6 14.1Q38.1 5.6 49.7 8.7L70.9 14.4Q82.5 17.5 85.6 29.1L91.3 50.3Q94.4 61.9 85.9 70.4Z', cx: 50, cy: 50, rx: 40, ry: 40 },
  drop: { d: 'M44 8c3-4 9-4 12 0C66 20 86 42 86 62a36 36 0 0 1-72 0C14 42 34 20 44 8Z', cx: 50, cy: 62, rx: 34, ry: 30 },
  cloud: { d: 'M6 58a24 24 0 1 0 48 0a24 24 0 1 0-48 0ZM24 40a28 28 0 1 0 56 0a28 28 0 1 0-56 0ZM52 56a22 22 0 1 0 44 0a22 22 0 1 0-44 0ZM24 70a22 22 0 1 0 44 0a22 22 0 1 0-44 0ZM52 72a18 18 0 1 0 36 0a18 18 0 1 0-36 0Z', cx: 50, cy: 58, rx: 40, ry: 30 },
  circle: { d: 'M50 0a50 50 0 1 1 0 100a50 50 0 1 1 0-100Z', cx: 50, cy: 50, rx: 50, ry: 50 },
  squircle: { d: 'M36 4h28c18 0 32 14 32 32v28c0 18-14 32-32 32H36C18 96 4 82 4 64V36C4 18 18 4 36 4Z', cx: 50, cy: 50, rx: 46, ry: 46 },
  pill: { d: 'M36 18h28a32 32 0 0 1 0 64H36a32 32 0 0 1 0-64Z', cx: 50, cy: 50, rx: 46, ry: 32 },
  arch: { d: 'M50 6c22 0 40 18 40 40v40c0 5.5-4.5 10-10 10H20c-5.5 0-10-4.5-10-10V46C10 24 28 6 50 6Z', cx: 50, cy: 52, rx: 40, ry: 44 },
  clover: { d: 'M8 32a24 24 0 1 0 48 0a24 24 0 1 0-48 0ZM44 32a24 24 0 1 0 48 0a24 24 0 1 0-48 0ZM8 68a24 24 0 1 0 48 0a24 24 0 1 0-48 0ZM44 68a24 24 0 1 0 48 0a24 24 0 1 0-48 0ZM16 50a34 34 0 1 0 68 0a34 34 0 1 0-68 0Z', cx: 50, cy: 50, rx: 40, ry: 40 },
} as const;
export type BotShape = keyof typeof SHAPES;
type Body = (typeof SHAPES)[BotShape];

const FACE = { w: 14.85, h: 28.35, spacing: 15.7 };
const REST = { x: 0.35, y: -0.15 };
const BACK_MS = 1200;

function eye(b: Body, side: number, x: number, y: number, blink: number) {
  const clamp = (v: number) => Math.min(0.92, Math.max(-0.92, v));
  const yaw = Math.asin(clamp(x));
  const pitch = -Math.asin(clamp(y));
  const x0 = side * (FACE.spacing / b.rx);
  const z0 = Math.sqrt(1 - x0 * x0);
  const x1 = x0 * Math.cos(yaw) + z0 * Math.sin(yaw);
  const z1 = -x0 * Math.sin(yaw) + z0 * Math.cos(yaw);
  const near = Math.min(1, Math.max(0, z1 * Math.cos(pitch)));
  const k = 0.45 + 0.55 * near;
  return {
    cx: b.cx + x1 * b.rx,
    cy: b.cy - z1 * Math.sin(pitch) * b.ry,
    w: FACE.w * k * (0.7 + 0.3 * near),
    h: FACE.h * k * blink,
    tilt: (60 * x * y * Math.PI) / 180,
  };
}

/** An eye as a capsule turned by its tilt; a blink makes it wider than tall */
function capsule({ cx, cy, w, h, tilt }: ReturnType<typeof eye>) {
  const c = Math.cos(tilt);
  const s = Math.sin(tilt);
  const tall = h >= w;
  const r = Math.max(0.01, (tall ? w : h) / 2);
  const half = Math.max(0, (tall ? h : w) / 2 - r);
  const [ax, ay] = tall ? [-s, c] : [c, s];
  const [sx, sy] = tall ? [c, s] : [s, -c];
  const p = (along: number, side: number) => `${cx + ax * along + sx * side} ${cy + ay * along + sy * side}`;
  return `M${p(-half, r)}L${p(half, r)}A${r} ${r} 0 0 1 ${p(half, -r)}L${p(-half, -r)}A${r} ${r} 0 0 1 ${p(-half, r)}Z`;
}

// One pointer for every Bot on the page
const pointer = { x: 0, y: 0, at: 0 };
let listening = 0;
const onMove = (e: PointerEvent) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
  pointer.at = performance.now();
};

type Props = {
  shape?: BotShape;
  /** Width and height (any CSS length) */
  size?: string;
  color?: string;
  eyeColor?: string;
  /** Where it looks when nobody moves (x, y in -1..1; y negative is up) */
  rest?: { x: number; y: number };
  className?: string;
};

export function HiloBot({ shape = 'hexagon', size = '120px', color = 'var(--ink, #141310)', eyeColor = '#fff', rest = REST, className }: Props) {
  const box = useRef<SVGSVGElement>(null);
  const left = useRef<SVGPathElement>(null);
  const right = useRef<SVGPathElement>(null);
  const body = SHAPES[shape];
  const id = `hilo-bot-${shape}-${Math.round(rest.x * 100)}-${Math.round(rest.y * 100)}`;

  useEffect(() => {
    const svg = box.current;
    if (!svg) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const draw = (x: number, y: number, blink: number) => {
      left.current?.setAttribute('d', capsule(eye(body, -1, x, y, blink)));
      right.current?.setAttribute('d', capsule(eye(body, 1, x, y, blink)));
    };
    if (still) {
      draw(rest.x, rest.y, 1);
      return;
    }

    if (listening++ === 0) window.addEventListener('pointermove', onMove, { passive: true });
    let look = { ...rest };
    let nextBlink = performance.now() + 2000 + Math.random() * 3000;
    let frame = 0;
    const tick = (now: number) => {
      // Where to look: towards the pointer while it moves, back to rest a moment after
      let target = rest;
      if (pointer.at && now - pointer.at < BACK_MS) {
        const r = svg.getBoundingClientRect();
        const reach = Math.max(r.width * 1.6, 260);
        const dx = (pointer.x - (r.left + r.width / 2)) / reach;
        const dy = (pointer.y - (r.top + r.height / 2)) / reach;
        target = { x: Math.max(-0.9, Math.min(0.9, dx)) * 0.85, y: Math.max(-0.9, Math.min(0.9, dy)) * 0.85 };
      }
      // A gentle spring, calm enough not to distract
      look = { x: look.x + (target.x - look.x) * 0.09, y: look.y + (target.y - look.y) * 0.09 };
      // Blink: 140 ms, every 3-6 s
      let blink = 1;
      if (now > nextBlink) {
        const t = (now - nextBlink) / 140;
        if (t >= 1) nextBlink = now + 3000 + Math.random() * 3000;
        else blink = Math.max(0.08, Math.abs(1 - 2 * t));
      }
      draw(look.x, look.y, blink);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      if (--listening === 0) window.removeEventListener('pointermove', onMove);
    };
  }, [body, rest]);

  const start = capsule(eye(body, -1, rest.x, rest.y, 1));
  const end = capsule(eye(body, 1, rest.x, rest.y, 1));
  return (
    <svg ref={box} viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden>
      <defs>
        <clipPath id={id}>
          <path d={body.d} />
        </clipPath>
      </defs>
      <path d={body.d} fill={color} />
      <g clipPath={`url(#${id})`}>
        <path ref={left} d={start} fill={eyeColor} />
        <path ref={right} d={end} fill={eyeColor} />
      </g>
    </svg>
  );
}
