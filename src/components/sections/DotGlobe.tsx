'use client';
import { useEffect, useRef } from 'react';
import { globalPresence, type CountryKey } from '@/data/site';
import { COUNTRY_DOTS, COUNTRY_SHAPES, LAND_MASK } from '@/data/world-land';
import { Flag } from '@/components/ui/Flag';

/**
 * A light 3D globe: ~3,500 dots, country outlines and flight arcs rotated in software and drawn on a plain 2D canvas
 * (no WebGL, no textures, no extra libraries). Drag to spin it (it keeps its momentum), hover or click a country to select it.
 * Pins are real buttons laid over the canvas, so they stay crisp and easy to hit on touch screens.
 */
const RAD = Math.PI / 180, TAU = Math.PI * 2, KEYS: CountryKey[] = ['pakistan', 'uk', 'qatar', 'usa', 'australia', 'southafrica'];
/** Flight arcs: from the Islamabad hub to each region, and across the Atlantic from the UK to the Boston office. */
const ARCS: [CountryKey, CountryKey][] = [['pakistan', 'uk'], ['pakistan', 'qatar'], ['pakistan', 'southafrica'], ['pakistan', 'australia'], ['uk', 'usa']];
const HIT_TOLERANCE: Record<CountryKey, number> = { pakistan: 0, uk: 3.4, qatar: 3.6, usa: 0, australia: 0, southafrica: 1.5 };
const SIDE: Record<CountryKey, 'top' | 'left' | 'right'> = { pakistan: 'right', uk: 'top', qatar: 'left', usa: 'top', australia: 'right', southafrica: 'left' };
/** How much a selected country is enlarged: small countries are lifted off the sphere so they read like Pakistan does. */
const POP: Record<CountryKey, number> = { pakistan: 1.15, uk: 2.3, qatar: 5.5, usa: 1.04, australia: 1.06, southafrica: 1.3 };
const info = (k: CountryKey) => globalPresence.find(p => p.key === k)!;

/** Where the globe looks for a selection: the country itself, nudged a little west and towards the equator so its neighbours and arcs show too. */
function focusFor(key: CountryKey) {
  const c = info(key);
  return { lon: c.lon - 8, lat: c.lat * .55 + 8 };
}

function toUnit(lat: number, lon: number, out: Float32Array, i: number) {
  const p = lat * RAD, l = lon * RAD;
  out[i * 3] = Math.cos(p) * Math.sin(l); out[i * 3 + 1] = Math.sin(p); out[i * 3 + 2] = Math.cos(p) * Math.cos(l);
}

let landCache: { xyz: Float32Array; warm: Uint8Array } | null = null;
function landPoints() {
  if (landCache) return landCache;
  const bin = atob(LAND_MASK), mask = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) mask[i] = bin.charCodeAt(i);
  const isLand = (lat: number, lon: number) => {
    const r = Math.min(179, Math.max(0, Math.floor(90 - lat))), c = (((Math.floor(lon + 180)) % 360) + 360) % 360, i = r * 360 + c;
    return (mask[i >> 3] >> (i & 7)) & 1;
  };
  const step = 1.6, found: number[] = [];
  for (let lat = -58; lat <= 84; lat += step) {
    const n = Math.max(1, Math.round((360 * Math.cos(lat * RAD)) / step)), offset = (Math.round((lat + 58) / step) % 2) * .5;
    for (let i = 0; i < n; i++) { const lon = -180 + ((i + offset) * 360) / n; if (isLand(lat, lon)) found.push(lat, lon); }
  }
  const count = found.length / 2, xyz = new Float32Array(count * 3), warm = new Uint8Array(count);
  for (let i = 0; i < count; i++) {
    toUnit(found[i * 2], found[i * 2 + 1], xyz, i);
    // "city lights": a deterministic scatter, denser across the populated northern latitudes
    const lat = found[i * 2], h = ((Math.imul(i + 1, 2654435761) >>> 0) / 4294967296);
    warm[i] = h < (lat > 8 && lat < 62 ? .17 : .05) ? 1 : 0;
  }
  return (landCache = { xyz, warm });
}

const dotCache: Partial<Record<CountryKey, Float32Array>> = {};
function countryDots(key: CountryKey) {
  if (dotCache[key]) return dotCache[key]!;
  const raw = COUNTRY_DOTS[key], out = new Float32Array((raw.length / 2) * 3);
  for (let i = 0; i < raw.length / 2; i++) toUnit(raw[i * 2] / 10, raw[i * 2 + 1] / 10, out, i);
  return (dotCache[key] = out);
}

const shapeCache: Partial<Record<CountryKey, Float32Array[]>> = {};
function countryShape(key: CountryKey) {
  if (shapeCache[key]) return shapeCache[key]!;
  return (shapeCache[key] = COUNTRY_SHAPES[key].map(ring => { const out = new Float32Array((ring.length / 2) * 3); for (let i = 0; i < ring.length / 2; i++) toUnit(ring[i * 2] / 100, ring[i * 2 + 1] / 100, out, i); return out; }));
}

const ARC_STEPS = 56;
const arcCache = new Map<string, Float32Array>();
function arcPoints(a: CountryKey, b: CountryKey) {
  const id = a + b; if (arcCache.has(id)) return arcCache.get(id)!;
  const A = new Float32Array(3), B = new Float32Array(3), ca = info(a), cb = info(b);
  toUnit(ca.lat, ca.lon, A, 0); toUnit(cb.lat, cb.lon, B, 0);
  const omega = Math.acos(Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])), lift = .08 + omega * .2, out = new Float32Array((ARC_STEPS + 1) * 3);
  for (let k = 0; k <= ARC_STEPS; k++) {
    const t = k / ARC_STEPS, w1 = Math.sin((1 - t) * omega) / Math.sin(omega), w2 = Math.sin(t * omega) / Math.sin(omega), s = 1 + lift * Math.sin(Math.PI * t);
    for (let j = 0; j < 3; j++) out[k * 3 + j] = (A[j] * w1 + B[j] * w2) * s;
  }
  arcCache.set(id, out); return out;
}

function inRing(lat: number, lon: number, ring: number[]) {
  let inside = false;
  for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
    const yi = ring[i] / 100, xi = ring[i + 1] / 100, yj = ring[j] / 100, xj = ring[j + 1] / 100;
    if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

type Props = { selected: CountryKey; onSelect: (key: CountryKey) => void };

export default function DotGlobe({ selected, onSelect }: Props) {
  const box = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), pins = useRef<(HTMLButtonElement | null)[]>([]);
  const view = useRef(focusFor(selected));
  const pop = useRef<Record<CountryKey, number>>({ ...(Object.fromEntries(KEYS.map(k => [k, 1])) as Record<CountryKey, number>), [selected]: POP[selected] });

  useEffect(() => {
    const host = box.current, cv = canvas.current, ctx = cv?.getContext('2d');
    if (!host || !cv || !ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const { xyz: land, warm } = landPoints();
    const count = land.length / 3, cool = [0, 1, 2].map(() => new Float32Array(count * 2)), lights = new Float32Array(count * 2), used = [0, 0, 0, 0];
    const state = { size: 0, raf: 0, visible: false, last: 0, dragging: false, touched: -1e9, vLon: 0, vLat: 0, hover: null as CountryKey | null };
    const unit = new Float32Array(3), tmp = new Float64Array(3), centre = new Float32Array(3);
    /** Scales a point about the country's centre, then puts it back on the sphere. */
    const grow = (x: number, y: number, z: number, s: number) => {
      if (s === 1) { tmp[0] = x; tmp[1] = y; tmp[2] = z; return; }
      const X = centre[0] + (x - centre[0]) * s, Y = centre[1] + (y - centre[1]) * s, Z = centre[2] + (z - centre[2]) * s, m = Math.hypot(X, Y, Z) || 1;
      tmp[0] = X / m; tmp[1] = Y / m; tmp[2] = Z / m;
    };

    const ocean = {
      light: ['#ffffff', '#edf8f8', '#d1e9eb', '#a6cfd3'],
      dark: ['#16467f', '#0c2a56', '#061734', '#030c20'],
    };
    const landTones = {
      light: [['#538b944d', .0052], ['#297a8399', .006], ['#076870cc', .0068]],
      dark: [['rgba(110,160,230,.3)', .0052], ['rgba(125,175,240,.52)', .006], ['rgba(155,200,252,.78)', .0068]],
    } as const;
    const draw = (now: number) => {
      const w = state.size; if (!w) return;
      const light = document.documentElement.dataset.theme === 'light';
      const palette = light ? 'light' : 'dark';
      const R = w * .44, cx = w / 2, cy = w / 2, v = view.current;
      const cl = Math.cos(v.lon * RAD), sl = Math.sin(v.lon * RAD), cp = Math.cos(v.lat * RAD), sp = Math.sin(v.lat * RAD);
      ctx.clearRect(0, 0, w, w);

      // atmosphere + sphere body, lit softly from the upper left
      const halo = ctx.createRadialGradient(cx, cy, R * .96, cx, cy, R * 1.11);
      halo.addColorStop(0, light ? '#21677424' : 'rgba(40,130,255,.42)'); halo.addColorStop(1, light ? '#21677400' : 'rgba(30,100,230,0)');
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, R * 1.11, 0, TAU); ctx.fill();
      const body = ctx.createRadialGradient(cx - R * .4, cy - R * .45, R * .05, cx, cy, R);
      [0, .42, .8, 1].forEach((stop, i) => body.addColorStop(stop, ocean[palette][i]));
      ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill();

      // land dots, bucketed by how directly they face the viewer so each bucket is one fill; warm dots are city lights
      used[0] = used[1] = used[2] = used[3] = 0;
      for (let i = 0, n = 0; i < land.length; i += 3, n++) {
        const x = land[i], y = land[i + 1], z = land[i + 2], z1 = x * sl + z * cl, z2 = y * sp + z1 * cp;
        if (z2 <= .02) continue;
        const px = cx + (x * cl - z * sl) * R, py = cy - (y * cp - z1 * sp) * R;
        if (warm[n] && z2 > .12) { lights[used[3]++] = px; lights[used[3]++] = py; continue; }
        const b = z2 < .38 ? 0 : z2 < .72 ? 1 : 2, buf = cool[b];
        buf[used[b]++] = px; buf[used[b]++] = py;
      }
      const tone = landTones[palette];
      for (let b = 0; b < 3; b++) {
        ctx.fillStyle = tone[b][0]; ctx.beginPath(); const r = R * tone[b][1], buf = cool[b];
        for (let i = 0; i < used[b]; i += 2) { ctx.moveTo(buf[i] + r, buf[i + 1]); ctx.arc(buf[i], buf[i + 1], r, 0, TAU); }
        ctx.fill();
      }
      ctx.fillStyle = light ? '#109788' : 'rgba(255,184,92,.92)'; ctx.beginPath(); { const r = R * .0062; for (let i = 0; i < used[3]; i += 2) { ctx.moveTo(lights[i] + r, lights[i + 1]); ctx.arc(lights[i], lights[i + 1], r, 0, TAU); } } ctx.fill();

      // A narrow rim keeps the globe distinct from the page.
      const rim = ctx.createRadialGradient(cx, cy, R * .78, cx, cy, R);
      rim.addColorStop(0, light ? '#e3ffff00' : 'rgba(60,150,255,0)'); rim.addColorStop(1, light ? '#e3ffff70' : 'rgba(70,170,255,.5)');
      ctx.fillStyle = rim; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill();

      // country outlines: glowing fills in each country's colour, brighter for the selected / hovered one
      for (const key of KEYS) {
        const rgb = info(key).color, active = key === selected, hot = key === state.hover, scale = pop.current[key];
        toUnit(info(key).lat, info(key).lon, centre, 0);
        let visible = false;
        ctx.beginPath();
        for (const ring of countryShape(key)) {
          for (let i = 0; i < ring.length; i += 3) {
            grow(ring[i], ring[i + 1], ring[i + 2], scale);
            const x = tmp[0], y = tmp[1], z = tmp[2], z1 = x * sl + z * cl, z2 = y * sp + z1 * cp;
            let x1 = x * cl - z * sl, y2 = y * cp - z1 * sp;
            if (z2 < 0) { const m = Math.hypot(x1, y2) || 1; x1 /= m; y2 /= m; } else visible = true;
            if (i === 0) ctx.moveTo(cx + x1 * R, cy - y2 * R); else ctx.lineTo(cx + x1 * R, cy - y2 * R);
          }
          ctx.closePath();
        }
        if (!visible) continue;
        if (active || hot) {
          const c = info(key); toUnit(c.lat, c.lon, unit, 0);
          const z1 = unit[0] * sl + unit[2] * cl, gx = cx + (unit[0] * cl - unit[2] * sl) * R, gy = cy - (unit[1] * cp - z1 * sp) * R, g = ctx.createRadialGradient(gx, gy, 0, gx, gy, R * .22);
          g.addColorStop(0, `rgb(${rgb} / ${active ? .38 : .24})`); g.addColorStop(1, `rgb(${rgb} / 0)`);
          ctx.save(); ctx.fillStyle = g; ctx.fillRect(gx - R * .2, gy - R * .2, R * .4, R * .4); ctx.restore();
        }
        ctx.fillStyle = `rgb(${rgb} / ${active ? .55 : hot ? .48 : .38})`; ctx.fill();
        ctx.lineJoin = 'round';
        if (active || hot) { ctx.lineWidth = 7; ctx.strokeStyle = `rgb(${rgb} / .22)`; ctx.stroke(); }
        ctx.lineWidth = active ? 2 : 1.4; ctx.strokeStyle = `rgb(${rgb} / ${active ? 1 : .85})`; ctx.stroke();
        // fine dot texture inside the shape
        const pts = countryDots(key); ctx.fillStyle = `rgb(255 255 255 / ${active ? .55 : .35})`; ctx.beginPath(); const r = R * .0055 * (active ? Math.min(1.6, 1 + (scale - 1) * .25) : 1);
        for (let i = 0; i < pts.length; i += 3) {
          grow(pts[i], pts[i + 1], pts[i + 2], scale);
          const x = tmp[0], y = tmp[1], z = tmp[2], z1 = x * sl + z * cl, z2 = y * sp + z1 * cp;
          if (z2 <= .05) continue;
          const px = cx + (x * cl - z * sl) * R, py = cy - (y * cp - z1 * sp) * R; ctx.moveTo(px + r, py); ctx.arc(px, py, r, 0, TAU);
        }
        ctx.fill();
      }

      // flight arcs from the hub, with a pulse travelling along each
      ARCS.forEach(([a, b], n) => {
        const pts = arcPoints(a, b), hotArc = selected === a || selected === b, rgb = info(b).color, pulse = reduced ? -1 : Math.floor((((now / 2600) + n * .37) % 1) * ARC_STEPS);
        const trace = () => {
          let pen = false; ctx.beginPath();
          for (let k = 0; k <= ARC_STEPS; k++) {
            const x = pts[k * 3], y = pts[k * 3 + 1], z = pts[k * 3 + 2], z1 = x * sl + z * cl, z2 = y * sp + z1 * cp;
            if (z2 < .02) { pen = false; continue; }
            const px = cx + (x * cl - z * sl) * R, py = cy - (y * cp - z1 * sp) * R;
            if (pen) ctx.lineTo(px, py); else { ctx.moveTo(px, py); pen = true; }
          }
        };
        ctx.lineCap = 'round'; trace(); ctx.lineWidth = 5; ctx.strokeStyle = `rgb(${rgb} / ${hotArc ? .22 : .1})`; ctx.stroke();
        trace(); ctx.lineWidth = 1.6; ctx.strokeStyle = light ? (hotArc ? '#00645f' : '#31828a99') : hotArc ? 'rgb(235 250 255 / .95)' : `rgb(${rgb} / .6)`; ctx.stroke();
        if (pulse >= 0) {
          const x = pts[pulse * 3], y = pts[pulse * 3 + 1], z = pts[pulse * 3 + 2], z1 = x * sl + z * cl, z2 = y * sp + z1 * cp;
          if (z2 > .02) { const px = cx + (x * cl - z * sl) * R, py = cy - (y * cp - z1 * sp) * R, g = ctx.createRadialGradient(px, py, 0, px, py, R * .05); g.addColorStop(0, 'rgb(255 255 255 / 1)'); g.addColorStop(.3, `rgb(${rgb} / .8)`); g.addColorStop(1, `rgb(${rgb} / 0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, R * .05, 0, TAU); ctx.fill(); }
        }
      });

      // soft specular highlight
      const shine = ctx.createRadialGradient(cx - R * .42, cy - R * .5, 0, cx - R * .42, cy - R * .5, R * .7);
      shine.addColorStop(0, 'rgba(180,220,255,.2)'); shine.addColorStop(1, 'rgba(180,220,255,0)');
      ctx.fillStyle = shine; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill();

      // pins follow their countries around the sphere and fade out as they turn away
      globalPresence.forEach((c, i) => {
        const el = pins.current[i]; if (!el) return;
        toUnit(c.lat, c.lon, unit, 0);
        const x = unit[0], y = unit[1], z = unit[2], z1 = x * sl + z * cl, z2 = y * sp + z1 * cp;
        const a = Math.max(0, Math.min(1, (z2 - .1) / .22));
        el.style.opacity = String(a); el.style.pointerEvents = a > .5 ? 'auto' : 'none'; el.style.visibility = a > 0 ? 'visible' : 'hidden';
        // keep labels inside the globe area: flip a side label up when its pin is close to that edge
        const px = cx + (x * cl - z * sl) * R, side = SIDE[c.key] === 'right' && px > w * .6 ? 'top' : SIDE[c.key] === 'left' && px < w * .4 ? 'top' : SIDE[c.key];
        if (el.dataset.side !== side) el.dataset.side = side;
        el.style.transform = `translate3d(${(cx + (x * cl - z * sl) * R).toFixed(1)}px, ${(cy - (y * cp - z1 * sp) * R).toFixed(1)}px, 0)`;
      });
    };

    let trip: { lon: number; lat: number; dLon: number; dLat: number; start: number; dur: number } | null = null;
    /* While the page scrolls, smooth scrolling needs the main thread: the globe holds its picture until scrolling stops. */
    let scrollQuiet = 0, idleTick = 0;
    const onScroll = () => { scrollQuiet = performance.now() + 160; };
    addEventListener('scroll', onScroll, { passive: true });
    const frame = (now: number) => {
      state.raf = 0;
      if (now < scrollQuiet && !state.dragging) { if (trip) trip.start += now - (state.last || now); state.last = now; state.raf = requestAnimationFrame(frame); return; }
      const dt = Math.min(64, now - (state.last || now)); state.last = now;
      const v = view.current, t = focusFor(selected);
      let settled = true;
      for (const key of KEYS) {
        const goal = key === selected ? POP[key] : 1, diff = goal - pop.current[key];
        if (Math.abs(diff) > .003) { pop.current[key] += reduced ? diff : diff * (1 - Math.exp(-dt / 220)); settled = false; } else pop.current[key] = goal;
      }
      if (state.dragging) settled = false;
      else if (!reduced && (Math.abs(state.vLon) > .0004 || Math.abs(state.vLat) > .0004)) {
        v.lon = ((v.lon + state.vLon * dt + 540) % 360) - 180; v.lat = Math.max(-20, Math.min(70, v.lat + state.vLat * dt));
        const damp = Math.exp(-dt / 380); state.vLon *= damp; state.vLat *= damp; settled = false;
      } else if (now - state.touched > 3200) {
        // Travel to the selected country on a timed ease-in-out (longer trips take a little longer), then drift gently in place.
        if (!trip) {
          const dLon = ((t.lon - v.lon + 540) % 360) - 180, dLat = t.lat - v.lat, far = Math.hypot(dLon, dLat);
          trip = { lon: v.lon, lat: v.lat, dLon, dLat, start: now, dur: reduced || far < .05 ? 0 : Math.min(1700, 750 + far * 6.5) };
        }
        const p = trip.dur ? Math.min(1, (now - trip.start) / trip.dur) : 1, e = p < .5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2;
        const drift = reduced || p < 1 ? 0 : Math.sin((now - trip.start - trip.dur) / 4200) * 2.2;
        v.lon = ((trip.lon + trip.dLon * e + drift + 540) % 360) - 180; v.lat = trip.lat + trip.dLat * e;
        settled = settled && p >= 1 && reduced;
      } else { trip = null; settled = false; }
      // a slow drift with nothing else moving looks the same at half the frame rate, at half the cost
      const drifting = !state.dragging && trip !== null && now - trip.start > trip.dur && pop.current[selected] === POP[selected];
      if (!drifting || (idleTick++ & 1) === 0) draw(now);
      if (state.visible && (!reduced || !settled)) state.raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!state.raf && state.visible) { state.last = 0; state.raf = requestAnimationFrame(frame); } };

    const resize = () => {
      const w = Math.round(host.clientWidth), dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (!w) return;
      state.size = w; cv.width = Math.round(w * dpr); cv.height = Math.round(w * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw(performance.now());
    };
    const sizer = new ResizeObserver(resize); sizer.observe(host); resize();
    // Reduced motion can leave the canvas idle when the theme changes.
    const theme = new MutationObserver(() => draw(performance.now()));
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const watcher = new IntersectionObserver(([e]) => { state.visible = e.isIntersecting; if (state.visible) kick(); }, { rootMargin: '120px' });
    watcher.observe(host);

    /** Screen point → country under it (inside its outline, or close to a small one), or null. */
    const pick = (clientX: number, clientY: number): CountryKey | null => {
      const rect = cv.getBoundingClientRect(), R = state.size * .44, X = (clientX - rect.left - state.size / 2) / R, Y = -(clientY - rect.top - state.size / 2) / R, d2 = X * X + Y * Y;
      if (d2 > 1) return null;
      const Z = Math.sqrt(1 - d2), v = view.current, cl = Math.cos(v.lon * RAD), sl = Math.sin(v.lon * RAD), cp = Math.cos(v.lat * RAD), sp = Math.sin(v.lat * RAD);
      const y = Y * cp + Z * sp, z1 = -Y * sp + Z * cp, x = X * cl + z1 * sl, z = -X * sl + z1 * cl, lat = Math.asin(y) / RAD, lon = Math.atan2(x, z) / RAD;
      for (const key of KEYS) if (COUNTRY_SHAPES[key].some(r => inRing(lat, lon, r))) return key;
      let best: CountryKey | null = null, bestD = 1e9;
      for (const key of KEYS) {
        const c = info(key), d = Math.acos(Math.min(1, Math.sin(lat * RAD) * Math.sin(c.lat * RAD) + Math.cos(lat * RAD) * Math.cos(c.lat * RAD) * Math.cos((lon - c.lon) * RAD))) / RAD;
        if (d < HIT_TOLERANCE[key] + 1.2 && d < bestD) { best = key; bestD = d; }
      }
      return best;
    };

    let origin = { x: 0, y: 0, lon: 0, lat: 0, t: 0, moved: false }, prev = { x: 0, y: 0, t: 0 };
    const down = (e: PointerEvent) => {
      state.dragging = true; state.vLon = state.vLat = 0;
      origin = { x: e.clientX, y: e.clientY, lon: view.current.lon, lat: view.current.lat, t: performance.now(), moved: false }; prev = { x: e.clientX, y: e.clientY, t: performance.now() };
      cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing';
    };
    const move = (e: PointerEvent) => {
      if (!state.dragging) {
        const hit = pick(e.clientX, e.clientY);
        if (hit !== state.hover) { state.hover = hit; cv.style.cursor = hit ? 'pointer' : 'grab'; kick(); if (reduced) draw(performance.now()); }
        return;
      }
      const per = 57.3 / (state.size * .44), v = view.current, now = performance.now();
      if (Math.hypot(e.clientX - origin.x, e.clientY - origin.y) > 6) origin.moved = true;
      v.lon = ((origin.lon - (e.clientX - origin.x) * per + 540) % 360) - 180;
      v.lat = Math.max(-20, Math.min(70, origin.lat + (e.clientY - origin.y) * per));
      const dt = Math.max(1, now - prev.t);
      state.vLon = state.vLon * .6 + (-(e.clientX - prev.x) * per / dt) * .4; state.vLat = state.vLat * .6 + ((e.clientY - prev.y) * per / dt) * .4;
      prev = { x: e.clientX, y: e.clientY, t: now }; state.touched = now; kick();
    };
    const up = (e: PointerEvent) => {
      state.dragging = false; state.touched = performance.now(); cv.style.cursor = state.hover ? 'pointer' : 'grab';
      if (performance.now() - prev.t > 90) state.vLon = state.vLat = 0;
      if (!origin.moved && e.type === 'pointerup') { const hit = pick(e.clientX, e.clientY); if (hit) { state.vLon = state.vLat = 0; onSelect(hit); } }
      kick();
    };
    const leave = () => { if (state.hover) { state.hover = null; cv.style.cursor = 'grab'; kick(); if (reduced) draw(performance.now()); } };
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', leave);
    kick();
    return () => {
      cancelAnimationFrame(state.raf); sizer.disconnect(); watcher.disconnect(); theme.disconnect(); removeEventListener('scroll', onScroll);
      cv.removeEventListener('pointerdown', down); cv.removeEventListener('pointermove', move); cv.removeEventListener('pointerup', up); cv.removeEventListener('pointercancel', up); cv.removeEventListener('pointerleave', leave);
    };
  }, [selected, onSelect]);

  return <div ref={box} className="pg-globe">
    <canvas ref={canvas} className="pg-canvas" aria-hidden="true" />
    {globalPresence.map((c, i) => <button key={c.key} ref={el => { pins.current[i] = el; }} type="button" aria-label={`Show ${c.name}`} aria-pressed={c.key === selected} data-side={SIDE[c.key]} className={`pg-pin${c.key === selected ? ' is-active' : ''}`} style={{ '--pin': c.color } as React.CSSProperties} onClick={() => onSelect(c.key)}>
      <i className="pg-pin-stem" /><i className="pg-pin-dot" /><span className="pg-pin-label"><Flag country={c.key} className="pg-flag" /><span><b>{c.name}</b>{c.count !== undefined && <small>{c.count} Projects</small>}</span></span>
    </button>)}
  </div>;
}
