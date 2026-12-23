'use client';
import { Fragment, useEffect, useRef } from 'react';
import Link from 'next/link';
import SocialRail from '@/components/ui/SocialRail';
import './cinematic-film.css';

type Caption = { from: number; to: number; lead: string; accent: string; text: string; links?: { label: string; href: string }[] };
/**
 * One story: a finished product, back to the moment it began, on from a spark until it grows, and over to the visitor.
 * `from` / `to` are in chapters (1.5 = halfway through the second). The first caption is there from the start, the last one stays.
 */
const CAPTIONS: Caption[] = [
  { from: -1, to: .42, lead: 'Build & scale', accent: 'digital products.', text: 'Technology that helps businesses grow, compete and create real impact.', links: [{ label: 'Explore our services', href: '/services' }, { label: 'See our work', href: '/work' }] },
  { from: .52, to: .88, lead: 'Every great product', accent: 'has a beginning.', text: 'Let’s go back to where it started.' },
  { from: 1.18, to: 1.9, lead: 'It starts', accent: 'with a spark.', text: 'One thought that won’t leave you alone.' },
  { from: 2.16, to: 2.93, lead: 'You bring', accent: 'the idea.', text: 'We listen first, then help you shape it into a clear plan.' },
  { from: 3.16, to: 3.93, lead: 'We give it', accent: 'a shape.', text: 'Strategy, UX and design, before a single line of code.' },
  { from: 4.2, to: 4.93, lead: 'We make it', accent: 'think.', text: 'AI agents that take routine work off your team.' },
  { from: 5.5, to: 5.95, lead: 'We put it', accent: 'in their hands.', text: 'iOS and Android apps people find easy to use.' },
  { from: 6.34, to: 6.95, lead: 'Then it', accent: 'grows.', text: 'Websites, platforms and cloud, connected and ready to scale.' },
  { from: 7.74, to: 99, lead: 'The next story', accent: 'is yours.', text: 'Tell us your idea, and we’ll build it with you.', links: [{ label: 'Start your story', href: '/contact' }, { label: 'See our work', href: '/work' }] },
];
const CHAPTERS = ['Product', 'Spark', 'Idea', 'Design', 'Intelligence', 'App', 'Growth', 'World'];
/** Shares of a caption's time on screen: the headline builds up word by word, then the small text fades in; at the end all of it leaves. In between (54%) it stands still. */
const HEADLINE = .22, SMALL = .1, LEAVE = .14;

/** Browsers keep the frame files for a year (next.config.ts): raise VERSION whenever the files in public/cinematic/f change. */
const FILES = '/cinematic/f', VERSION = 6;
/** Sharp still of the opening frame: covers the first screen and fades into the film just before the laptop moves (at .1). */
const HD = '/cinematic/laptop-hd.webp', HD_END = .1;
/**
 * One clip per chapter. `id` is the file name, `n` the number of frames, `from` the first frame used. Each clip is packed in
 * three files: `a` has every 4th frame, `b` and `c` fill the gaps.
 * Framing: `x` / `w` centre and width of the subject (portrait), `s` / `dx` zoom and shift to the right (landscape).
 */
const CLIPS: { id: number; n: number; from: number; x: number; w: number; s: number; dx: number; reverse?: boolean; slowFrom?: number }[] = [
  // Played backwards: finished laptop, its layers, then one point of light, which the spark clip picks up.
  { id: 11, n: 191, from: 0, x: .5, w: .56, s: 1.05, dx: .17, reverse: true },
  // Runs up to frame `slowFrom` quickly, then takes its time.
  { id: 10, n: 158, from: 22, x: .5, w: .42, s: 1, dx: .17, slowFrom: 74 },
  { id: 2, n: 158, from: 25, x: .6, w: .58, s: 1, dx: 0 },
  { id: 3, n: 158, from: 0, x: .6, w: .6, s: 1, dx: 0 },
  { id: 8, n: 135, from: 0, x: .5, w: .66, s: 1, dx: .17 },
  { id: 4, n: 189, from: 0, x: .64, w: .42, s: 1.12, dx: 0 },
  { id: 6, n: 189, from: 0, x: .67, w: .68, s: 1, dx: 0 },
  { id: 7, n: 189, from: 0, x: .5, w: 0, s: 1, dx: 0 },
];
const COUNT = CLIPS.length, LAST = COUNT - 1;
/** The film ends here; the rest of the scroll shrinks the stage into a card. */
const END = .965;
/** The section after the film, and the room the fixed header needs above it. */
const NEXT = 'group', HEADER = 84;
/** Decoded frames are stored under clip * KEY + frame. */
const KEY = 1000;
const INK = '#010506', CLEAR = '#01050600';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
/** Time within a clip → position in its frames. The last clip slows down over the middle of the flight. */
const remap = (clip: number, time: number) => {
  const t = clamp((time - .03) / .94);
  if (clip < LAST) return clamp(t / .84);
  return t < .36 ? t / .36 * .44 : t < .74 ? .44 + (t - .36) / .38 * .22 : .66 + (t - .74) / .26 * .34;
};
/** Time within a clip → frame number (not rounded). */
const frameAt = (clip: number, t: number) => {
  const { n, from, reverse, slowFrom } = CLIPS[clip], end = n - 1;
  if (reverse) return end * (1 - clamp((t - .1) / .88));
  if (slowFrom) return t < .22 ? from + t / .22 * (slowFrom - from) : slowFrom + clamp((t - .22) / .68) * (end - slowFrom);
  return from + remap(clip, t) * (end - from);
};

/** Runs the film inside `film` and returns a function that stops it and releases everything. */
function startFilm(film: HTMLElement) {
  const $$ = (selector: string) => [...film.querySelectorAll<HTMLElement>(selector)];
  const stage = $$('.cine-stage')[0], word = $$('.cine-word')[0], load = $$('.cine-load')[0], canvas = film.querySelector('canvas')!;
  const captions = $$('.cine-cap').map(el => ({ el, words: [...el.querySelectorAll<HTMLElement>('.cine-w')], small: [...el.querySelectorAll<HTMLElement>('p, .cine-row')] })), letters = $$('.cine-word span'), chapters = $$('.cine-dots a');
  const cx = canvas.getContext('2d');
  if (!cx) return () => {};

  const small = innerWidth < 700, KEEP = small ? 26 : 56, step = small ? 2 : 1;
  const abort = new AbortController();
  const blobs: (Blob | undefined)[][] = CLIPS.map(() => []);
  /** Decoded frames, least recently used first. */
  const live = new Map<number, ImageBitmap>(), busy = new Set<number>();
  let W = 0, H = 0, last = '', eased: number | null = null, raf = 0;

  let hdReady = false;
  const hd = new Image();
  hd.onload = () => hd.decode().then(() => { if (!abort.signal.aborted) { hdReady = true; last = ''; } }).catch(() => { /* the film frame stays */ });
  hd.src = HD;

  const locate = (p: number) => {
    const q = clamp(p / END) * COUNT, clip = Math.min(LAST, Math.floor(q)), t = q - clip;
    return { clip, t, frame: Math.round(frameAt(clip, t) / step) * step };
  };
  const nearest = (clip: number, frame: number, has: (f: number) => boolean) => {
    for (let d = 0; d < CLIPS[clip].n; d++) { if (has(frame - d)) return frame - d; if (has(frame + d)) return frame + d; }
    return -1;
  };

  async function pack(clip: number, pass: string) {
    const response = await fetch(`${FILES}/${CLIPS[clip].id}${pass}.json?v=${VERSION}`, { signal: abort.signal });
    if (!response.ok) throw new Error(`Film file ${CLIPS[clip].id}${pass}: ${response.status}`);
    const frames: { i: number; d: string }[] = await response.json();
    if (abort.signal.aborted) return;
    for (const { i, d } of frames) blobs[clip][i] = new Blob([Uint8Array.from(atob(d), ch => ch.charCodeAt(0))], { type: 'image/webp' });
    last = '';
  }

  /** Asks for a frame to be decoded (or the closest one downloaded so far). */
  function want(clip: number, frame: number) {
    if (clip < 0 || clip > LAST) return;
    const f = nearest(clip, frame, i => !!blobs[clip][i]);
    if (f < 0) return;
    const key = clip * KEY + f, ready = live.get(key);
    if (ready) { live.delete(key); live.set(key, ready); return; }
    if (busy.has(key) || busy.size > 5) return;
    busy.add(key);
    createImageBitmap(blobs[clip][f]!).then(bitmap => {
      if (abort.signal.aborted) { bitmap.close(); return; }
      live.set(key, bitmap);
      while (live.size > KEEP) { const [oldest, old] = live.entries().next().value!; old.close(); live.delete(oldest); }
      last = '';
    }).catch(() => { /* the nearest decoded frame stands in */ }).finally(() => busy.delete(key));
  }

  function fade(x0: number, y0: number, x1: number, y1: number, x: number, y: number, w: number, h: number) {
    const gradient = cx!.createLinearGradient(x0, y0, x1, y1);
    gradient.addColorStop(0, INK); gradient.addColorStop(1, CLEAR);
    cx!.fillStyle = gradient; cx!.fillRect(x, y, w, h);
  }
  function put(clip: number, frame: number, t: number, alpha: number, still?: HTMLImageElement) {
    const picture = still ?? live.get(clip * KEY + nearest(clip, frame, i => i >= 0 && live.has(clip * KEY + i)));
    if (!picture || alpha <= 0) return;
    const c = CLIPS[clip], portrait = H > W;
    let w, h, x, y;
    if (portrait && c.w) { w = W * .94 / c.w; h = w * 9 / 16; x = W / 2 - c.x * w; y = H * .36 - h / 2; }
    else {
      const u = portrait ? smooth(.6, .86, t) : 0, s = Math.max(W / 1280, H / 720) * c.s * (1 - u * .34);
      w = 1280 * s; h = 720 * s; x = (W - w) / 2 + (portrait ? -u * .16 * w : c.dx * W); y = (H - h) * (portrait ? .5 - u * .38 : .5);
    }
    cx!.imageSmoothingQuality = 'high';
    cx!.globalAlpha = alpha; cx!.drawImage(picture, x, y, w, h); cx!.globalAlpha = 1;
    // Melt the picture's edges into the background where it does not fill the stage.
    if (y > 0) { const m = h * .22; fade(0, y - 1, 0, y + m, 0, y - 1, W, m + 1); fade(0, y + h + 1, 0, y + h - m, 0, y + h - m, W, m + 1); }
    if (x > 0) fade(x - 1, 0, x + w * .16, 0, x - 1, 0, w * .16 + 1, H);
  }
  /** The in-between frames load only for the chapter on screen and the next one. */
  const asked = new Set<string>();
  let ready = false, chain = Promise.resolve();
  function sharpen(clip: number) {
    if (!ready) return;
    for (const c of [clip, clip + 1]) for (const pass of small ? ['b'] : ['b', 'c']) {
      const id = `${c}${pass}`;
      if (c > LAST || asked.has(id)) continue;
      asked.add(id);
      chain = chain.then(() => pack(c, pass)).catch(() => { asked.delete(id); });
    }
  }
  function draw(p: number) {
    const { clip, t, frame } = locate(p), key = [clip, frame, t.toFixed(3), W].join();
    for (let d = 0; d <= (small ? 5 : 9); d++) { want(clip, frame + d * step); if (d < 4) want(clip, frame - d * step); }
    if (t > .8 && clip < LAST) want(clip + 1, CLIPS[clip + 1].from);
    if (t < .2 && clip > 0) want(clip - 1, CLIPS[clip - 1].reverse ? 0 : CLIPS[clip - 1].n - 1);
    if (key === last) return;
    last = key;
    const still = hdReady && !clip && t < HD_END;
    if (!still && ![...live.keys()].some(k => Math.floor(k / KEY) === clip)) return;
    cx!.fillStyle = INK; cx!.fillRect(0, 0, W, H);
    // Chapters fade through black, except the first two, which run into each other.
    put(clip, frame, t, Math.min(clip > 1 ? smooth(0, .05, t) : 1, clip && clip < LAST ? 1 - smooth(.95, 1, t) : 1));
    if (still) put(0, frame, t, 1 - smooth(HD_END / 2, HD_END, t), hd);
    sharpen(clip);
  }
  function overlay(p: number) {
    const u = p / END * COUNT;
    captions.forEach(({ el, words, small }, i) => {
      const { from, to } = CAPTIONS[i], start = Math.max(from, 0), length = Math.min(to, COUNT / END) - start;
      const enter = from < 0 ? 1 : (u - start) / length, leave = smooth(to - LEAVE * length, to, u), on = enter > 0 && leave < 1;
      el.style.opacity = String(on ? 1 - leave : 0);
      el.style.visibility = on ? 'visible' : 'hidden';  // also keeps unseen buttons out of the tab order
      el.style.transform = `translateY(${-30 * leave}px)`;
      // Each word takes 45% of the headline's time; their starts are spread so that the last one finishes with it.
      const time = HEADLINE * .45, gap = (HEADLINE - time) / Math.max(1, words.length - 1);
      words.forEach((word, j) => {
        const shown = smooth(j * gap, j * gap + time, enter);
        word.style.opacity = String(shown);
        word.style.transform = `translateY(${24 * (1 - shown)}px)`;
      });
      small.forEach(part => { part.style.opacity = String(smooth(HEADLINE, HEADLINE + SMALL, enter)); });
    });
    const k = clamp((u - LAST - .04) / .42), opacity = smooth(0, .12, k) * (1 - smooth(.65, 1, k));
    word.style.opacity = String(opacity);
    word.style.visibility = opacity > .01 ? 'visible' : 'hidden';
    letters.forEach((el, i) => { el.style.transform = `translate3d(${(i - 2.5) * k * k * 26}vw,0,0) scale(${1 + k * k * .9})`; });
    chapters.forEach((el, i) => el.style.setProperty('--p', String(clamp(u - i))));
    const exit = smooth(.978, 1, p);
    stage.style.transform = exit ? `scale(${1 - exit * .07})` : '';
    stage.style.borderRadius = `${exit * 34}px`;
  }

  const tick = () => {
    const box = film.getBoundingClientRect(), p = clamp(-box.top / (box.height - innerHeight));
    eased = eased === null || Math.abs(p - eased) > .2 ? p : eased + (p - eased) * .14;
    if (Math.abs(p - eased) < .00002) eased = p;
    draw(eased); overlay(eased);
    raf = requestAnimationFrame(tick);
  };
  // The loop only runs while some of the film is on screen.
  const visible = new IntersectionObserver(([entry]) => { cancelAnimationFrame(raf); if (entry.isIntersecting) raf = requestAnimationFrame(tick); });
  visible.observe(film);
  const resize = new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio || 1, small ? 1.5 : 2);
    W = canvas.width = Math.floor(stage.offsetWidth * ratio); H = canvas.height = Math.floor(stage.offsetHeight * ratio);
    last = '';
  });
  resize.observe(stage);

  void (async () => {
    try {
      for (const clip of CLIPS.keys()) {
        load.textContent = clip ? `Loading film ${clip} of ${COUNT}` : 'Loading film';
        await pack(clip, 'a');
        if (clip === 1) ready = true;
      }
      load.style.opacity = '0';
    } catch {
      if (abort.signal.aborted) return;
      load.style.opacity = '1'; load.textContent = 'The film could not load. The page still works.';
    }
  })();

  return () => {
    abort.abort(); cancelAnimationFrame(raf); visible.disconnect(); resize.disconnect();
    live.forEach(bitmap => bitmap.close()); live.clear(); blobs.length = 0;
    hd.onload = null; hd.removeAttribute('src'); hdReady = false;
    // Back to the stylesheet's resting state: poster and first caption.
    canvas.width = canvas.height = 0; load.textContent = '';
    [stage, word, load, ...captions.flatMap(c => [c.el, ...c.words, ...c.small]), ...letters, ...chapters].forEach(el => el.removeAttribute('style'));
  };
}

const words = (line: string) => line.split(' ').map((word, i) => <Fragment key={i}>{i > 0 && ' '}<span className="cine-w">{word}</span></Fragment>);

/** Scroll film that opens the homepage. With reduced motion (or no JavaScript) it is the poster with the first caption. */
export default function CinematicFilm() {
  const film = useRef<HTMLElement>(null);
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let stop: (() => void) | undefined;
    const apply = () => { stop?.(); stop = reduced.matches ? undefined : startFilm(film.current!); };
    apply();
    reduced.addEventListener('change', apply);
    return () => { reduced.removeEventListener('change', apply); stop?.(); };
  }, []);

  const jump = (event: React.MouseEvent, top: number) => {
    event.preventDefault();
    event.stopPropagation();  // or Lenis would follow the link as well
    // SmoothScroll takes the jump when Lenis is running, so leftover wheel momentum cannot undo it.
    if (window.dispatchEvent(new CustomEvent('devbay:jump', { detail: top, cancelable: true }))) scrollTo({ top, behavior: 'instant' });
  };
  const toChapter = (event: React.MouseEvent, chapter: number) => {
    const el = film.current!;
    jump(event, el.getBoundingClientRect().top + scrollY + (el.offsetHeight - innerHeight) * (chapter + .3) / COUNT * END);
  };
  const skip = (event: React.MouseEvent) => {
    const next = document.getElementById(NEXT);
    if (!next) return;
    jump(event, next.getBoundingClientRect().top + scrollY - HEADER);
    // Keyboard users carry on from the section, as with a normal in-page link.
    next.tabIndex = -1; next.style.outline = 'none';
    next.addEventListener('blur', () => { next.removeAttribute('tabindex'); next.style.outline = ''; }, { once: true });
    next.focus({ preventScroll: true });
  };

  return <section id="film" ref={film} className="cine" aria-label="Introduction">
    <div className="cine-stage">
      <canvas aria-hidden="true" />
      {CAPTIONS.map((c, i) => {
        const Heading = i === 0 ? 'h1' : 'h2';
        return <div key={c.lead} className="cine-cap">
          {/* The label gives screen readers the whole sentence; the separate words are only for the eye. */}
          <Heading aria-label={`${c.lead} ${c.accent}`}><span aria-hidden="true">{words(c.lead)} <em>{words(c.accent)}</em></span></Heading>
          <p>{c.text}</p>
          {c.links && <div className="cine-row">{c.links.map((l, j) => <Link key={l.label} href={l.href} className={`cine-btn${j === 0 ? ' cine-btn-teal' : ''}`}>{l.label}</Link>)}</div>}
        </div>;
      })}
      <div className="cine-word" aria-hidden="true">{[...'DEVBAY'].map((letter, i) => <span key={i}>{letter}</span>)}</div>
      <div className="cine-load" role="status" />
      <a className="cine-skip" href={`#${NEXT}`} onClick={skip}>Skip intro</a>
      <nav className="cine-dots" aria-label="Film chapters">{CHAPTERS.map((name, i) => <a key={name} href="#film" onClick={e => toChapter(e, i)}><span>{name}</span></a>)}</nav>
      <SocialRail />
    </div>
  </section>;
}
