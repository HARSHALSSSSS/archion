'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────────────────────────────────
   ISOMETRIC UTILITIES
   Standard ISO: viewer top-right-front  (30° projection)
───────────────────────────────────────────────────────────────────────── */
const makeIso =
  (cx: number, cy: number, s: number) =>
  (wx: number, wy: number, wz: number) => ({
    sx: cx + (wx - wz) * s * 0.866025,
    sy: cy + (wx + wz) * s * 0.5 - wy * s,
  });

const S = (p: { sx: number; sy: number }) =>
  `${p.sx.toFixed(2)},${p.sy.toFixed(2)}`;

const poly = (pts: { sx: number; sy: number }[]) =>
  pts.map((p, i) => `${i ? 'L' : 'M'}${S(p)}`).join(' ') + 'Z';

/* ══════════════════════════════════════════════════════════════════════════
   VISUAL 1 — GEODESIC WIREFRAME SPHERE
   High-density 18 meridians × 13 latitude rings.
   Premium: radial shading, glow scan ring, depth-varied strokes.
══════════════════════════════════════════════════════════════════════════ */
const SphereVisual = () => {
  const iso   = makeIso(240, 305, 148);
  const N_LAT = 13;
  const N_LON = 18;
  const RING_PTS = 96;

  const ringPath = (yLvl: number) => {
    const r = Math.sqrt(Math.max(0, 1 - yLvl * yLvl));
    if (r < 0.01) return '';
    const d = Array.from({ length: RING_PTS + 1 }, (_, i) => {
      const θ = (i / RING_PTS) * Math.PI * 2;
      const p = iso(r * Math.cos(θ), yLvl, r * Math.sin(θ));
      return `${i ? 'L' : 'M'}${S(p)}`;
    });
    return d.join(' ') + 'Z';
  };

  const meridHalf = (lonθ: number, front: boolean) => {
    const a0 = front ? Math.PI : 0;
    const a1 = front ? Math.PI * 2 : Math.PI;
    const d = Array.from({ length: 48 }, (_, i) => {
      const φ = a0 + (i / 47) * (a1 - a0);
      const p = iso(
        Math.cos(lonθ) * Math.sin(φ),
        Math.cos(φ),
        Math.sin(lonθ) * Math.sin(φ),
      );
      return `${i ? 'L' : 'M'}${S(p)}`;
    });
    return d.join(' ');
  };

  const lats = Array.from({ length: N_LAT }, (_, i) => -1 + (i / (N_LAT - 1)) * 2);
  const lons = Array.from({ length: N_LON }, (_, i) => i * (Math.PI / (N_LON / 2)));

  const blips = [
    { y: 0.42,  θ: 1.05, dur: '3.2s', del: '0.4s' },
    { y: -0.38, θ: 2.85, dur: '4.2s', del: '1.1s' },
    { y: 0.61,  θ: 0.45, dur: '3.7s', del: '2.0s' },
    { y: 0.12,  θ: 4.25, dur: '2.9s', del: '0.7s' },
    { y: -0.55, θ: 5.75, dur: '3.5s', del: '1.6s' },
    { y: 0.25,  θ: 3.3,  dur: '4.0s', del: '2.5s' },
  ];

  const O  = iso(0,   0,   0);
  const AX = iso(1.7, 0,   0);
  const AY = iso(0,   1.7, 0);
  const AZ = iso(0,   0,   1.7);

  const eqPath = ringPath(0);

  return (
    <svg viewBox="0 0 480 620" fill="none" xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        {/* Hemisphere shading gradient – simulates top-left light source */}
        <radialGradient id="sp-shade" cx="38%" cy="32%" r="62%" gradientUnits="userSpaceOnUse"
          x1="0" y1="0" x2="480" y2="620">
          <stop offset="0%"   stopColor="black" stopOpacity="0"    />
          <stop offset="65%"  stopColor="black" stopOpacity="0.06" />
          <stop offset="100%" stopColor="black" stopOpacity="0.22" />
        </radialGradient>
        {/* Rim light on sphere edge */}
        <radialGradient id="sp-rim" cx="50%" cy="50%" r="50%" gradientUnits="userSpaceOnUse"
          fx="50%" fy="50%">
          <stop offset="70%"  stopColor="black" stopOpacity="0"    />
          <stop offset="100%" stopColor="black" stopOpacity="0.18" />
        </radialGradient>
        {/* Glow filter for scan ring */}
        <filter id="sp-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        {/* Soft glow for blip markers */}
        <filter id="sp-blip-glow" x="-80%" y="-80%" width="360%" height="360%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        {/* Subtle drop shadow for axes */}
        <filter id="sp-axis-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* ── Global sphere silhouette fill (shading shell) ── */}
      <circle cx={O.sx} cy={O.sy} r="148"
        fill="url(#sp-shade)" />
      <circle cx={O.sx} cy={O.sy} r="148"
        fill="url(#sp-rim)" />

      {/* ── Back meridians – dashed, depth-faded ── */}
      {lons.map((θ, i) => (
        <path key={`bm${i}`} d={meridHalf(θ, false)}
          stroke="black" strokeWidth="0.55" strokeOpacity="0.07"
          strokeDasharray="2 6" />
      ))}

      {/* ── Back latitude rings ── */}
      {lats.map((y, i) => (
        <path key={`bl${i}`} d={ringPath(y)}
          stroke="black" strokeWidth="0.4" strokeOpacity="0.05"
          strokeDasharray="1.5 6" />
      ))}

      {/* ── Front latitude rings – depth brightness varies ── */}
      {lats.map((y, i) => {
        const isEq = Math.abs(y) < 0.05;
        const brightness = 0.18 + (1 - Math.abs(y)) * 0.14;
        return (
          <path key={`fl${i}`} d={ringPath(y)}
            stroke="black"
            strokeWidth={isEq ? 2.0 : 0.8}
            strokeOpacity={isEq ? 0.65 : brightness} />
        );
      })}

      {/* ── Front meridians – depth-varied opacity ── */}
      {lons.map((θ, i) => (
        <path key={`fm${i}`} d={meridHalf(θ, true)}
          stroke="black"
          strokeWidth={i % 3 === 0 ? 1.1 : 0.75}
          strokeOpacity={i % 3 === 0 ? 0.32 : 0.18} />
      ))}

      {/* ── Outer silhouette ring (thick, clean) ── */}
      <path d={eqPath}
        stroke="black" strokeWidth="2.5" strokeOpacity="0.72" />

      {/* ── North / south polar caps ── */}
      <path d={ringPath( 0.97)} stroke="black" strokeWidth="1.4" strokeOpacity="0.5" />
      <path d={ringPath(-0.97)} stroke="black" strokeWidth="1.4" strokeOpacity="0.5" />

      {/* ── Prime meridian highlight (0° lon) ── */}
      <path d={meridHalf(0, true)}
        stroke="black" strokeWidth="1.5" strokeOpacity="0.4" />

      {/* ── Coordinate axes ── */}
      {[
        { a: AX, label: 'X', dx: 7,   dy: 4  },
        { a: AY, label: 'Y', dx: -16, dy: 2  },
        { a: AZ, label: 'Z', dx: 6,   dy: 6  },
      ].map(({ a, label, dx, dy }) => (
        <g key={label} opacity="0.48" filter="url(#sp-axis-shadow)">
          <line x1={O.sx} y1={O.sy} x2={a.sx} y2={a.sy}
            stroke="black" strokeWidth="1.3"
            strokeDasharray={label === 'Z' ? '4 2' : undefined} />
          <circle cx={a.sx} cy={a.sy} r="3" fill="black" />
          <text x={a.sx + dx} y={a.sy + dy}
            fill="black" fontSize="12" fontFamily="monospace" fontWeight="600">
            {label}
          </text>
        </g>
      ))}

      {/* ── Pulsing scan ring – dual layer with glow ── */}
      <path d={ringPath(0.22)}
        stroke="black" strokeWidth="4" strokeOpacity="0"
        filter="url(#sp-glow)"
        style={{ animation: 'hs-scan 2.8s ease-in-out 0.6s infinite' }} />
      <path d={ringPath(0.22)}
        stroke="black" strokeWidth="2.2" strokeOpacity="0.8"
        style={{ animation: 'hs-scan 2.8s ease-in-out infinite' }} />

      {/* ── Secondary scan ring (different latitude) ── */}
      <path d={ringPath(-0.35)}
        stroke="black" strokeWidth="1.5" strokeOpacity="0"
        style={{ animation: 'hs-scan 3.8s ease-in-out 1.4s infinite' }} />

      {/* ── Animated surface blip markers ── */}
      {blips.map((b, i) => {
        const r = Math.sqrt(Math.max(0, 1 - b.y * b.y));
        const p = iso(r * Math.cos(b.θ), b.y, r * Math.sin(b.θ));
        return (
          <g key={i} style={{ animation: `hs-blip ${b.dur} ease-in-out ${b.del} infinite` }}
            filter="url(#sp-blip-glow)">
            <circle cx={p.sx} cy={p.sy} r="11"
              stroke="black" strokeWidth="0.8" strokeOpacity="0.28" />
            <circle cx={p.sx} cy={p.sy} r="6"
              stroke="black" strokeWidth="1.0" strokeOpacity="0.55" />
            <circle cx={p.sx} cy={p.sy} r="2.8"
              fill="black" fillOpacity="0.85" />
          </g>
        );
      })}

      {/* ── Centre node ── */}
      <circle cx={O.sx} cy={O.sy} r="5.5" fill="black" fillOpacity="0.65" />
      <circle cx={O.sx} cy={O.sy} r="14"
        stroke="black" strokeWidth="0.9" strokeOpacity="0.22" />
      <circle cx={O.sx} cy={O.sy} r="22"
        stroke="black" strokeWidth="0.5" strokeOpacity="0.1" />

      {/* ── Technical annotation ── */}
      <text x="20" y="602" fill="black" fontSize="8.5" fontFamily="monospace" opacity="0.28" letterSpacing="0.04em">
        GEODESIC SPHERE · r=1.0 · 13 LAT × 18 LON · ARCHION/SCAN
      </text>
      <line x1="20" y1="608" x2="460" y2="608" stroke="black" strokeWidth="0.5" strokeOpacity="0.12" />
    </svg>
  );
};

/* ══════════════════════════════════════════════════════════════════════════
   VISUAL 2 — 3D SPATIAL NETWORK GRAPH
   20 nodes at real 3D coordinates. Depth-sorted. Premium node rendering.
   Radial gradient hub, glow-filtered animated edges.
══════════════════════════════════════════════════════════════════════════ */
const NetworkVisual = () => {
  const iso = makeIso(240, 310, 108);

  const RAW_NODES: { id: number; x: number; y: number; z: number; hub?: boolean }[] = [
    { id: 0,  x:  0,     y:  0,     z:  0,    hub: true },
    { id: 1,  x:  0.88,  y:  0.22,  z: -0.15 },
    { id: 2,  x: -0.82,  y:  0.31,  z:  0.18 },
    { id: 3,  x:  0.18,  y:  0.91,  z:  0.12 },
    { id: 4,  x:  0.14,  y: -0.85,  z:  0.21 },
    { id: 5,  x: -0.12,  y:  0.19,  z:  0.88 },
    { id: 6,  x:  0.22,  y:  0.11,  z: -0.91 },
    { id: 7,  x:  0.72,  y:  0.68,  z:  0.28 },
    { id: 8,  x: -0.61,  y: -0.71,  z:  0.31 },
    { id: 9,  x:  0.52,  y: -0.58,  z: -0.52 },
    { id: 10, x: -0.52,  y:  0.72,  z: -0.41 },
    { id: 11, x:  0.81,  y: -0.28,  z:  0.52 },
    { id: 12, x: -0.68,  y:  0.41,  z:  0.62 },
    { id: 13, x:  0.32,  y:  0.52,  z: -0.81 },
    { id: 14, x: -0.41,  y: -0.52,  z: -0.71 },
    { id: 15, x:  0.62,  y: -0.45,  z:  0.72 },
    { id: 16, x: -0.55,  y:  0.61,  z: -0.62 },
    { id: 17, x:  0.41,  y:  0.72,  z:  0.55 },
    { id: 18, x: -0.72,  y: -0.38,  z: -0.58 },
    { id: 19, x:  0.28,  y: -0.72,  z: -0.62 },
  ];

  const EDGES = [
    [0,1],[0,2],[0,3],[0,4],[0,5],[0,6],
    [1,7],[1,9],[1,11],[1,13],[2,8],[2,10],[2,12],[2,16],
    [3,7],[3,10],[3,17],[4,8],[4,9],[4,15],[4,19],
    [5,11],[5,12],[5,15],[6,13],[6,14],[6,19],[7,17],
    [8,18],[9,19],[10,16],[11,15],[12,17],[13,16],[14,18],
    [15,17],[16,18],[17,7],[18,14],[19,9],
  ];

  const projected = RAW_NODES.map(n => ({
    ...n,
    ...iso(n.x, n.y, n.z),
    depth: n.x - n.z + n.y * 0.35,
  }));

  const sortedEdges = [...EDGES].sort(
    (a, b) =>
      (projected[a[0]].depth + projected[a[1]].depth) / 2 -
      (projected[b[0]].depth + projected[b[1]].depth) / 2,
  );
  const sortedNodes = [...projected].sort((a, b) => a.depth - b.depth);

  // Bounding cage
  const cagePts = [
    [-1.18,-1.18,-1.18],[1.18,-1.18,-1.18],[1.18,-1.18,1.18],[-1.18,-1.18,1.18],
    [-1.18, 1.18,-1.18],[1.18, 1.18,-1.18],[1.18, 1.18,1.18],[-1.18, 1.18,1.18],
  ].map(([x,y,z]) => iso(x, y, z));
  const cageEdges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];

  const hubNode = projected.find(n => n.hub)!;

  return (
    <svg viewBox="0 0 480 620" fill="none" xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        {/* Hub node gradient */}
        <radialGradient id="hub-grad" cx="38%" cy="35%" r="60%">
          <stop offset="0%"   stopColor="black" stopOpacity="0.95" />
          <stop offset="100%" stopColor="black" stopOpacity="0.72" />
        </radialGradient>
        {/* Peripheral node gradient */}
        <radialGradient id="node-grad" cx="35%" cy="32%" r="60%">
          <stop offset="0%"   stopColor="black" stopOpacity="0.85" />
          <stop offset="100%" stopColor="black" stopOpacity="0.45" />
        </radialGradient>
        {/* Hub pulse ring */}
        <radialGradient id="hub-ring" cx="50%" cy="50%" r="50%">
          <stop offset="70%"  stopColor="black" stopOpacity="0.3" />
          <stop offset="100%" stopColor="black" stopOpacity="0"   />
        </radialGradient>
        {/* Glow filter for hub */}
        <filter id="nw-hub-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        {/* Edge glow */}
        <filter id="nw-edge-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        {/* Node glow */}
        <filter id="nw-node-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* ── Bounding cage – depth-faded ── */}
      {cageEdges.map(([a,b],i) => (
        <line key={`ce${i}`}
          x1={cagePts[a].sx} y1={cagePts[a].sy}
          x2={cagePts[b].sx} y2={cagePts[b].sy}
          stroke="black" strokeWidth="0.65" strokeOpacity="0.22"
          strokeDasharray="3 4" />
      ))}
      {/* Cage corner markers */}
      {cagePts.map((cp, i) => (
        <circle key={`cc${i}`} cx={cp.sx} cy={cp.sy} r="1.8"
          fill="black" fillOpacity="0.18" />
      ))}

      {/* ── Orbit rings around hub – triple ring ── */}
      {[0.52, 0.88, 1.28].map((r, ri) => {
        const pts = Array.from({ length: 72 }, (_, i) => {
          const θ = (i / 71) * Math.PI * 2;
          return iso(r * Math.cos(θ), 0, r * Math.sin(θ));
        });
        const d = pts.map((p, i) => `${i ? 'L' : 'M'}${S(p)}`).join(' ') + 'Z';
        return (
          <path key={ri} d={d}
            stroke="black" strokeWidth={ri === 0 ? 1.2 : 0.8}
            strokeOpacity={0.38 - ri * 0.07}
            strokeDasharray={ri === 0 ? '3 5' : ri === 1 ? '2 4' : '1 5'} />
        );
      })}

      {/* ── Edges back→front ── */}
      {sortedEdges.map(([a, b], i) => {
        const pa = projected[a], pb = projected[b];
        const d = (pa.depth + pb.depth) / 2;
        const op = 0.18 + Math.max(0, (d + 1.8) / 3.6) * 0.7;
        const isHub = a === 0 || b === 0;
        return (
          <line key={i}
            x1={pa.sx} y1={pa.sy} x2={pb.sx} y2={pb.sy}
            stroke="black"
            strokeWidth={isHub ? 1.8 : 0.9}
            strokeOpacity={isHub ? op * 1.1 : op * 0.85}
            filter={isHub ? 'url(#nw-edge-glow)' : undefined}
            style={{ animation: `hs-ef ${2.2 + (i % 6) * 0.38}s ease-in-out ${(i * 0.17) % 3.2}s infinite` }} />
        );
      })}

      {/* ── Nodes back→front ── */}
      {sortedNodes.map(n => {
        const nd  = Math.max(0, (n.depth + 1.8) / 3.6);
        const r   = n.hub ? 12 : 2.8 + nd * 5.2;
        const op  = 0.42 + nd * 0.52;
        return (
          <g key={n.id} style={{ animation: `hs-np ${2.6 + (n.id % 5) * 0.45}s ease-in-out ${n.id * 0.17}s infinite` }}>
            {/* Hub expanding pulse ring */}
            {n.hub && (
              <>
                <circle cx={n.sx} cy={n.sy} r={42}
                  stroke="black" strokeWidth="1.2" strokeOpacity="0.18"
                  filter="url(#nw-hub-glow)"
                  style={{ animation: 'hs-re 2.4s ease-out infinite' }} />
                <circle cx={n.sx} cy={n.sy} r={32}
                  stroke="black" strokeWidth="0.8" strokeOpacity="0.28"
                  style={{ animation: 'hs-re 2.4s ease-out 0.8s infinite' }} />
              </>
            )}
            {/* Outer halo */}
            <circle cx={n.sx} cy={n.sy} r={r * 2.8}
              stroke="black" strokeWidth="0.55" strokeOpacity={op * 0.28} />
            {/* Mid halo */}
            <circle cx={n.sx} cy={n.sy} r={r * 1.6}
              stroke="black" strokeWidth="0.7" strokeOpacity={op * 0.4} />
            {/* Core node */}
            <circle cx={n.sx} cy={n.sy} r={r}
              fill={n.hub ? 'url(#hub-grad)' : 'url(#node-grad)'}
              fillOpacity={n.hub ? 1 : op}
              filter={n.hub ? 'url(#nw-hub-glow)' : 'url(#nw-node-glow)'} />
            {/* Specular highlight */}
            <circle cx={n.sx - r * 0.3} cy={n.sy - r * 0.3} r={r * 0.28}
              fill="black" fillOpacity="0" />
          </g>
        );
      })}

      {/* ── Hub cross-hair ── */}
      <line x1={hubNode.sx - 20} y1={hubNode.sy} x2={hubNode.sx + 20} y2={hubNode.sy}
        stroke="black" strokeWidth="0.8" strokeOpacity="0.35" />
      <line x1={hubNode.sx} y1={hubNode.sy - 20} x2={hubNode.sx} y2={hubNode.sy + 20}
        stroke="black" strokeWidth="0.8" strokeOpacity="0.35" />

      <text x="20" y="602" fill="black" fontSize="8.5" fontFamily="monospace" opacity="0.28" letterSpacing="0.04em">
        SPATIAL GRAPH · 20 NODES · 41 EDGES · ISO 3D PROJECTION
      </text>
      <line x1="20" y1="608" x2="460" y2="608" stroke="black" strokeWidth="0.5" strokeOpacity="0.12" />
    </svg>
  );
};

/* ══════════════════════════════════════════════════════════════════════════
   VISUAL 3 — 3D SINE WAVE MESH SURFACE
   16×16 grid. Height-based gradient fills give solid surface feel.
   Phong-like shading model. Premium contour annotation.
══════════════════════════════════════════════════════════════════════════ */
const WaveMeshVisual = () => {
  const iso = makeIso(240, 340, 92);
  const N   = 14;
  const HS  = 0.68;

  type Pt = { sx: number; sy: number };

  const wy = (ix: number, iz: number) =>
    HS * Math.sin(Math.PI * (-1 + (ix / N) * 2)) * Math.cos(Math.PI * (-1 + (iz / N) * 2));

  const verts: Pt[][] = Array.from({ length: N + 1 }, (_, iz) =>
    Array.from({ length: N + 1 }, (_, ix) => {
      const wx = -1 + (ix / N) * 2;
      const wz = -1 + (iz / N) * 2;
      return iso(wx, wy(ix, iz), wz);
    }),
  );

  // Floor grid
  const floorY = -(HS + 0.1);
  const fv: Pt[][] = Array.from({ length: 5 }, (_, iz) =>
    Array.from({ length: 5 }, (_, ix) =>
      iso(-1 + (ix / 4) * 2, floorY, -1 + (iz / 4) * 2),
    ),
  );

  // Quads with height-based fill
  const quads: { path: string; wyVal: number }[] = [];
  for (let iz = 0; iz < N; iz++) {
    for (let ix = 0; ix < N; ix++) {
      const avgY = (wy(ix, iz) + wy(ix+1, iz) + wy(ix, iz+1) + wy(ix+1, iz+1)) / 4;
      quads.push({
        path: poly([verts[iz][ix], verts[iz][ix+1], verts[iz+1][ix+1], verts[iz+1][ix]]),
        wyVal: avgY,
      });
    }
  }
  quads.sort((a, b) => a.wyVal - b.wyVal);

  return (
    <svg viewBox="0 0 480 620" fill="none" xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        {/* Wave surface specular gradient */}
        <linearGradient id="wv-surface" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="black" stopOpacity="0.04" />
          <stop offset="50%"  stopColor="black" stopOpacity="0.12" />
          <stop offset="100%" stopColor="black" stopOpacity="0.06" />
        </linearGradient>
        {/* Peak glow */}
        <filter id="wv-peak-glow" x="-80%" y="-80%" width="360%" height="360%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        {/* Subtle mesh shadow */}
        <filter id="wv-shadow" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodOpacity="0.08" />
        </filter>
      </defs>

      {/* ── Floor grid ── */}
      {fv.map((row, iz) => (
        <path key={`fr${iz}`}
          d={row.map((p, i) => `${i ? 'L' : 'M'}${S(p)}`).join(' ')}
          stroke="black" strokeWidth="0.3" strokeOpacity="0.1" />
      ))}
      {Array.from({ length: 5 }, (_, ix) => (
        <path key={`fc${ix}`}
          d={fv.map((row, iz) => `${iz ? 'L' : 'M'}${S(row[ix])}`).join(' ')}
          stroke="black" strokeWidth="0.3" strokeOpacity="0.1" />
      ))}

      {/* ── Filled quads — height-based Phong fill ── */}
      {quads.map((q, i) => {
        const t = (q.wyVal + HS) / (2 * HS);
        const fillOp = q.wyVal > 0
          ? 0.03 + t * 0.14
          : 0.015 + (1 - t) * 0.06;
        return (
          <path key={`q${i}`} d={q.path}
            fill="black"
            fillOpacity={fillOp} />
        );
      })}

      {/* ── Wireframe surface with back→front render order ── */}
      {Array.from({ length: N + 1 }, (_, iz) => N - iz).map(iz => (
        <path key={`wl${iz}`}
          d={verts[iz].map((p, i) => `${i ? 'L' : 'M'}${S(p)}`).join(' ')}
          stroke="black"
          strokeWidth={iz === 0 || iz === N ? 1.4 : 0.7}
          strokeOpacity={0.10 + (iz / N) * 0.28}
          filter={iz === N ? 'url(#wv-shadow)' : undefined} />
      ))}
      {Array.from({ length: N + 1 }, (_, ix) => N - ix).map(ix => (
        <path key={`wc${ix}`}
          d={verts.map((row, iz) => `${iz ? 'L' : 'M'}${S(row[ix])}`).join(' ')}
          stroke="black"
          strokeWidth={ix === 0 || ix === N ? 1.4 : 0.7}
          strokeOpacity={0.09 + (ix / N) * 0.22} />
      ))}

      {/* ── Vertex dots – size varies with height ── */}
      {verts.map((row, iz) =>
        row.map((p, ix) => {
          const h = wy(ix, iz);
          const sz = 1.0 + (h / HS) * 0.7;
          return (
            <circle key={`vd${iz}${ix}`} cx={p.sx} cy={p.sy} r={Math.max(0.6, sz)}
              fill="black"
              fillOpacity={0.12 + ((iz + ix) / (N * 2)) * 0.28 + (h > 0 ? h / HS * 0.12 : 0)} />
          );
        }),
      )}

      {/* ── Peak / trough animated markers ── */}
      {verts.map((row, iz) =>
        row.map((p, ix) => {
          const h = wy(ix, iz);
          if (h > HS * 0.88) return (
            <g key={`pk${iz}${ix}`}
              filter="url(#wv-peak-glow)"
              style={{ animation: `hs-blip 2.4s ease-in-out ${(iz * 0.28 + ix * 0.14) % 2}s infinite` }}>
              <circle cx={p.sx} cy={p.sy} r="9"
                stroke="black" strokeWidth="1.2" strokeOpacity="0.55" />
              <circle cx={p.sx} cy={p.sy} r="4.5"
                stroke="black" strokeWidth="1" strokeOpacity="0.75" />
              <circle cx={p.sx} cy={p.sy} r="2"
                fill="black" fillOpacity="0.85" />
            </g>
          );
          if (h < -HS * 0.88) return (
            <g key={`tr${iz}${ix}`}>
              <circle cx={p.sx} cy={p.sy} r="3.5"
                stroke="black" strokeWidth="0.7" strokeOpacity="0.35" />
              <circle cx={p.sx} cy={p.sy} r="1.5"
                fill="black" fillOpacity="0.4" />
            </g>
          );
          return null;
        }),
      )}

      {/* ── Contour annotation labels ── */}
      <text x="20" y="596" fill="black" fontSize="8" fontFamily="monospace" opacity="0.28" letterSpacing="0.04em">
        WAVE SURFACE · f(x,z)=sin(πx)·cos(πz) · {N}×{N} MESH
      </text>
      <text x="20" y="607" fill="black" fontSize="7.5" fontFamily="monospace" opacity="0.18" letterSpacing="0.04em">
        AMP={HS.toFixed(2)} · ARCHION/PREDICT
      </text>
      <line x1="20" y1="613" x2="460" y2="613" stroke="black" strokeWidth="0.5" strokeOpacity="0.12" />
    </svg>
  );
};

/* ══════════════════════════════════════════════════════════════════════════
   VISUAL 4 — 3D ISOMETRIC SERVER RACK
   8 server units. True 3-face Phong isometric lighting model.
   LED status indicators, cable duct, floor grid, dimension callout.
══════════════════════════════════════════════════════════════════════════ */
const ServerVisual = () => {
  const iso = makeIso(228, 390, 65);

  type Pt = { sx: number; sy: number };

  const box = (x0: number, y0: number, z0: number, w: number, h: number, d: number) => {
    const c = {
      A: iso(x0,   y0,   z0),   B: iso(x0+w, y0,   z0),
      C: iso(x0+w, y0,   z0+d), D: iso(x0,   y0,   z0+d),
      E: iso(x0,   y0+h, z0),   F: iso(x0+w, y0+h, z0),
      G: iso(x0+w, y0+h, z0+d), H: iso(x0,   y0+h, z0+d),
    };
    return {
      top:   [c.E, c.F, c.G, c.H],
      front: [c.A, c.B, c.F, c.E],
      side:  [c.B, c.C, c.G, c.F],
    };
  };

  const W = 2.3, H_U = 0.36, D = 1.15, GAP = 0.055;
  const N_SRV = 8;
  const BX = -1.15, BZ = -0.58;

  const rackH = N_SRV * (H_U + GAP) + 0.18;
  const rack  = box(BX - 0.14, -0.09, BZ - 0.12, W + 0.28, rackH, D + 0.24);
  const servers = Array.from({ length: N_SRV }, (_, i) => ({
    faces: box(BX, i * (H_U + GAP), BZ, W, H_U, D),
    idx: i,
  }));

  const getLEDs = (unitIdx: number) =>
    [0.1, 0.2, 0.3, 0.42, 0.55, 0.68, 0.82, 0.95].map(tx => ({
      p: iso(BX + tx * W, unitIdx * (H_U + GAP) + H_U * 0.5, BZ),
      active: (unitIdx * 3 + Math.round(tx * 10)) % 4 !== 0,
      tx,
    }));

  const GPTS: Pt[][] = Array.from({ length: 7 }, (_, iz) =>
    Array.from({ length: 6 }, (_, ix) =>
      iso(-1.6 + ix * 0.7, -0.09, -0.9 + iz * 0.5),
    ),
  );

  const duct = box(BX + W + 0.18, 0, BZ + 0.15, 0.22, N_SRV * (H_U + GAP), D * 0.55);

  // 3-face rendering with Phong-inspired opacity model
  const renderFaces = (
    faces: { top: Pt[]; front: Pt[]; side: Pt[] },
    topOp: number, topSt: number,
    frontOp: number, frontSt: number,
    sideOp: number, sideSt: number,
  ) => (
    <>
      <path d={poly(faces.side)}
        fill="black" fillOpacity={sideOp}
        stroke="black" strokeWidth="0.7" strokeOpacity={sideSt} />
      <path d={poly(faces.top)}
        fill="black" fillOpacity={topOp}
        stroke="black" strokeWidth="0.7" strokeOpacity={topSt} />
      <path d={poly(faces.front)}
        fill="black" fillOpacity={frontOp}
        stroke="black" strokeWidth="0.7" strokeOpacity={frontSt} />
    </>
  );

  return (
    <svg viewBox="0 0 480 620" fill="none" xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        {/* LED active glow */}
        <filter id="sv-led-glow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        {/* Rack ambient shadow */}
        <filter id="sv-rack-shadow" x="-10%" y="-5%" width="120%" height="115%">
          <feDropShadow dx="3" dy="5" stdDeviation="4" floodOpacity="0.12" />
        </filter>
        {/* Top face specular gradient */}
        <linearGradient id="sv-top-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="black" stopOpacity="0.15" />
          <stop offset="100%" stopColor="black" stopOpacity="0.06" />
        </linearGradient>
        {/* Front face gradient */}
        <linearGradient id="sv-front-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="black" stopOpacity="0.26" />
          <stop offset="100%" stopColor="black" stopOpacity="0.12" />
        </linearGradient>
        {/* Side face gradient */}
        <linearGradient id="sv-side-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="black" stopOpacity="0.35" />
          <stop offset="100%" stopColor="black" stopOpacity="0.16" />
        </linearGradient>
      </defs>

      {/* ── Floor grid ── */}
      {GPTS.map((row, iz) => (
        <path key={`gr${iz}`}
          d={row.map((p, i) => `${i ? 'L' : 'M'}${S(p)}`).join(' ')}
          stroke="black" strokeWidth="0.28" strokeOpacity={0.06 + iz * 0.015} />
      ))}
      {Array.from({ length: 6 }, (_, ix) => (
        <path key={`gc${ix}`}
          d={GPTS.map((row, iz) => `${iz ? 'L' : 'M'}${S(row[ix])}`).join(' ')}
          stroke="black" strokeWidth="0.28" strokeOpacity="0.08" />
      ))}

      {/* ── Rack enclosure (outer frame) ── */}
      <g filter="url(#sv-rack-shadow)">
        {renderFaces(rack, 0.09, 0.35, 0.13, 0.42, 0.05, 0.28)}
      </g>

      {/* ── Server units ── */}
      {servers.map(({ faces, idx }) => {
        const depthTint = 0.04 + (idx / N_SRV) * 0.06;
        return (
          <g key={idx}>
            {/* 3-face Phong model: side darkest, front mid, top lightest */}
            {renderFaces(
              faces,
              0.08 + depthTint, 0.38,
              0.16 + depthTint, 0.50,
              0.06 + depthTint, 0.30,
            )}

            {/* Front face horizontal port divider */}
            {(() => {
              const lp = iso(BX + W * 0.96, idx * (H_U + GAP) + H_U * 0.5, BZ);
              const rp = iso(BX + W * 0.04, idx * (H_U + GAP) + H_U * 0.5, BZ);
              return <line x1={lp.sx} y1={lp.sy} x2={rp.sx} y2={rp.sy}
                stroke="black" strokeWidth="0.4" strokeOpacity="0.22" />;
            })()}

            {/* Drive slot lines on front */}
            {[0.22, 0.44, 0.66].map((tx, si) => {
              const p1 = iso(BX + tx * W, idx * (H_U + GAP) + H_U * 0.12, BZ);
              const p2 = iso(BX + tx * W, idx * (H_U + GAP) + H_U * 0.88, BZ);
              return <line key={si} x1={p1.sx} y1={p1.sy} x2={p2.sx} y2={p2.sy}
                stroke="black" strokeWidth="0.35" strokeOpacity="0.18" />;
            })}

            {/* LEDs with glow effect */}
            {getLEDs(idx).map(({ p, active, tx }, li) => (
              <g key={li}>
                {active && (
                  <circle cx={p.sx} cy={p.sy} r="3.5"
                    fill="black" fillOpacity="0.22"
                    filter="url(#sv-led-glow)"
                    style={{ animation: `hs-blip ${1.3 + li * 0.25}s ease-in-out ${(idx * 0.22 + tx) % 2}s infinite` }} />
                )}
                <circle cx={p.sx} cy={p.sy} r="1.8"
                  fill="black"
                  fillOpacity={active ? 0.72 : 0.1}
                  style={active ? { animation: `hs-blip ${1.3 + li * 0.25}s ease-in-out ${(idx * 0.22 + tx) % 2}s infinite` } : {}} />
              </g>
            ))}

            {/* Unit ID label */}
            {(() => {
              const lp = iso(BX + W * 0.78, idx * (H_U + GAP) + H_U * 0.58, BZ);
              return (
                <text x={lp.sx} y={lp.sy}
                  fill="black" fontSize="5" fontFamily="monospace" opacity="0.32" fontWeight="500"
                  transform={`rotate(-26.5,${lp.sx},${lp.sy})`}>
                  SRV-{String(idx + 1).padStart(2, '0')}
                </text>
              );
            })()}
          </g>
        );
      })}

      {/* ── Cable duct (right side) ── */}
      {renderFaces(duct, 0.06, 0.28, 0.10, 0.35, 0.04, 0.22)}

      {/* ── Height dimension callout ── */}
      {(() => {
        const tp = iso(BX - 0.38, N_SRV * (H_U + GAP), BZ + D / 2);
        const bp = iso(BX - 0.38, 0, BZ + D / 2);
        const mx = (tp.sx + bp.sx) / 2;
        const my = (tp.sy + bp.sy) / 2;
        return (
          <g opacity="0.35">
            <line x1={tp.sx} y1={tp.sy} x2={bp.sx} y2={bp.sy}
              stroke="black" strokeWidth="0.8" />
            {[[tp.sx, tp.sy], [bp.sx, bp.sy]].map(([x, y], i) => (
              <line key={i} x1={x-6} y1={y} x2={x+6} y2={y}
                stroke="black" strokeWidth="0.8" />
            ))}
            <text x={mx - 24} y={my + 4}
              fill="black" fontSize="9" fontFamily="monospace" fontWeight="500">
              {N_SRV}U
            </text>
          </g>
        );
      })()}

      <text x="20" y="602" fill="black" fontSize="8.5" fontFamily="monospace" opacity="0.28" letterSpacing="0.04em">
        SERVER RACK · 8U · ISO 1:1 · ARCHION/PHANTOM CLUSTER
      </text>
      <line x1="20" y1="608" x2="460" y2="608" stroke="black" strokeWidth="0.5" strokeOpacity="0.12" />
    </svg>
  );
};

/* ══════════════════════════════════════════════════════════════════════════
   SLIDES DATA
══════════════════════════════════════════════════════════════════════════ */
const slides = [
  {
    Visual: SphereVisual,
    label: 'Threat Intelligence at Scale',
    heading:
      'Map hundreds of attack patterns across network layers, behavioral signatures, and zero-day exploits to anticipate any breach, intrusion, or campaign in seconds.',
    tagline: 'If it can be exploited, ARCHION can model it.',
    index: '01',
  },
  {
    Visual: NetworkVisual,
    label: 'Real-Time Threat Detection',
    heading:
      "Monitor your entire attack surface with millisecond precision. ARCHION's neural graph processes billions of signals to surface only what truly matters.",
    tagline: 'No threat goes undetected.',
    index: '02',
  },
  {
    Visual: WaveMeshVisual,
    label: 'Predictive Defense Intelligence',
    heading:
      'Stay ahead of adversaries by anticipating their next move. Our AI models forecast attack campaigns before they launch, giving you the decisive edge.',
    tagline: 'Strike first. Defend always.',
    index: '03',
  },
  {
    Visual: ServerVisual,
    label: 'Zero-Day Response',
    heading:
      'Contain and neutralise novel exploits the moment they emerge. ARCHION deploys autonomous countermeasures in under 200 milliseconds — before a human can blink.',
    tagline: 'Every millisecond is a battlefield.',
    index: '04',
  },
];

/* ══════════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════════════════════════ */
const HumanityAtScale: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const slideRefs  = useRef<(HTMLDivElement | null)[]>([]);

  const bTop    = useRef<HTMLDivElement>(null);
  const bRight  = useRef<HTMLDivElement>(null);
  const bBottom = useRef<HTMLDivElement>(null);
  const bLeft   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      if (!section) return;
      const els = slideRefs.current.filter(Boolean) as HTMLDivElement[];
      if (els.length < slides.length) return;

      gsap.set(els.slice(1), { opacity: 0, y: 70 });

      const updateBorder = (p: number) => {
        const pct = (lo: number, hi: number) =>
          `${Math.min(100, Math.max(0, (p - lo) / (hi - lo)) * 100).toFixed(2)}%`;

        if (bTop.current)    bTop.current.style.width    = pct(0,    0.25);
        if (bRight.current)  bRight.current.style.height = pct(0.25, 0.5);
        if (bBottom.current) bBottom.current.style.width = pct(0.5,  0.75);
        if (bLeft.current)   bLeft.current.style.height  = pct(0.75, 1.0);
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: `+=${window.innerHeight * 3.4}`,
          pin: true,
          scrub: 1.5,
          anticipatePin: 1,
          onUpdate: (self) => updateBorder(self.progress),
        },
      });

      const cross = (from: HTMLDivElement, to: HTMLDivElement) => {
        tl.to(from, { opacity: 0, y: -70, duration: 1, ease: 'power2.inOut' })
          .to(to,   { opacity: 1, y:   0, duration: 1, ease: 'power2.inOut' }, '<0.2')
          .to({},   { duration: 0.5 });
      };

      cross(els[0], els[1]);
      cross(els[1], els[2]);
      cross(els[2], els[3]);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <style>{`
        @keyframes hs-scan  { 0%,100%{ opacity:0; transform:scaleX(1); } 30%,70%{ opacity:0.9; } 50%{ opacity:1; transform:scaleX(1.01); } }
        @keyframes hs-blip  { 0%,100%{ opacity:0; } 35%,65%{ opacity:1; } }
        @keyframes hs-ef    { 0%,100%{ opacity:.05; } 50%{ opacity:.62; } }
        @keyframes hs-np    { 0%,100%{ opacity:.25; } 50%{ opacity:.95; } }
        @keyframes hs-re    { 0%{ transform:scale(1) translateZ(0); opacity:.22; } 100%{ transform:scale(2.8) translateZ(0); opacity:0; } }
      `}</style>

    <section 
        ref={sectionRef}
      id="humanity-at-scale" 
        className="relative w-full bg-[#FFFFFF] p-[30px] text-black"
      >
        <div className="relative min-h-[calc(100vh-60px)] w-full overflow-hidden border border-black">

          {/* ── Perimeter border runner ── */}
          <div className="pointer-events-none absolute inset-0 z-50">
            <div ref={bTop}    className="absolute top-0 left-0 h-[3px] bg-black" style={{ width: '0%' }} />
            <div ref={bRight}  className="absolute top-0 right-0 w-[3px] bg-black" style={{ height: '0%' }} />
            <div ref={bBottom} className="absolute bottom-0 right-0 h-[3px] bg-black" style={{ width: '0%' }} />
            <div ref={bLeft}   className="absolute bottom-0 left-0 w-[3px] bg-black" style={{ height: '0%' }} />
          </div>

          {slides.map(({ Visual, label, heading, tagline, index }, i) => (
            <div
              key={i}
              ref={(el) => { slideRefs.current[i] = el; }}
              className="absolute inset-0 flex flex-col lg:grid lg:grid-cols-[60fr_50fr_minmax(min-content,_208px)]"
            >
              {/* ── Left column: 3D geometric visual ── */}
              <div className="relative h-[300px] w-full overflow-hidden border-black lg:h-full lg:border-r">
                {/* Dot-grid texture */}
                <div className="pointer-events-none absolute inset-0 opacity-[0.055]"
                  style={{ backgroundImage: 'radial-gradient(black 1px,transparent 1px)', backgroundSize: '16px 16px' }} />
                {/* SVG fills edge-to-edge */}
                <div className="absolute inset-0">
                  <Visual />
          </div>
                <div className="pointer-events-none absolute -bottom-1 left-0 h-2 w-8 rounded-md bg-black" />
        </div>

              {/* ── Middle column: text ── */}
        <div className="relative flex flex-col border-t border-black lg:border-t-0 lg:border-r">
                <div className="pointer-events-none absolute -left-1 top-0 h-8 w-2 rounded-md bg-black" />
                <div className="pointer-events-none absolute -top-1 right-0 hidden h-2 w-8 rounded-md bg-black lg:block" />
                <div className="pointer-events-none absolute -right-1 bottom-0 h-8 w-2 rounded-md bg-black" />
          <div className="flex-grow p-5 lg:p-10">
                  <div className="mb-10 text-[10px] font-medium uppercase tracking-[0.05em] text-black/60 sm:text-[12px]">
                    {label}
            </div>
                  <h3 className="max-w-[500px] font-serif text-[28px] leading-[1.15] tracking-[-0.03em] text-black sm:text-[36px] lg:text-[40px]">
                    {heading}
            </h3>
          </div>
        </div>

              {/* ── Right column: tagline card ── */}
        <div className="relative flex h-full w-full flex-col border-t border-black lg:border-t-0">
          <div className="flex h-full w-full flex-col justify-end p-5 lg:p-8">
                  <div className="max-w-[180px] self-end border border-black bg-white p-5 lg:self-start">
                    <div className="mb-4 text-[13px] font-medium tabular-nums">{index}</div>
                    <div className="mb-6 h-px w-full bg-black/20" />
                    <p className="text-[11px] leading-snug tracking-tight text-black">{tagline}</p>
                  </div>
                </div>
                <div className="absolute bottom-5 left-5 h-1 w-8 rounded-full bg-black lg:hidden" />
              </div>
            </div>
          ))}
          </div>
          
        <div className="absolute bottom-[50px] left-[50px] hidden lg:block">
          <div className="h-1 w-10 rounded-full bg-black" />
      </div>
    </section>
    </>
  );
};

export default HumanityAtScale;
