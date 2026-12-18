'use client';
import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';

export const THEME_KEY = 'devbay-theme';
type Theme = 'dark' | 'light';

/** The <html data-theme> attribute is the single source of truth (set before first paint by the inline script in layout.tsx). */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}
const read = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
const readServer = (): Theme => 'dark';

function applyTheme(next: Theme, x: number, y: number) {
  const root = document.documentElement;
  const commit = () => {
    root.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch { /* storage can be blocked; the choice then lasts for this visit only */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#f3f4f6' : '#050f14');
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || typeof document.startViewTransition !== 'function') { commit(); return; }
  // Circular reveal that grows from the button; browsers without View Transitions simply switch instantly.
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(commit);
  transition.ready.then(() => root.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
    { duration: 700, easing: 'cubic-bezier(.22, 1, .36, 1)', pseudoElement: '::view-transition-new(root)' },
  )).catch(() => { /* a skipped transition is harmless */ });
}

/** Light / dark switch. The icon morph is pure CSS keyed to <html data-theme>, so it never flashes the wrong state. */
export default function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, read, readServer);
  const light = theme === 'light';
  return <button
    type="button"
    className={`theme-toggle ${className}`.trim()}
    aria-pressed={light}
    aria-label="Light theme"
    title={light ? 'Switch to dark theme' : 'Switch to light theme'}
    onClick={event => {
      const box = event.currentTarget.getBoundingClientRect();
      applyTheme(light ? 'dark' : 'light', box.left + box.width / 2, box.top + box.height / 2);
    }}
  >
    <Sun className="theme-sun" aria-hidden="true" />
    <Moon className="theme-moon" aria-hidden="true" />
  </button>;
}
