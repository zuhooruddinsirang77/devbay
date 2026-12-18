import type { CountryKey } from '@/data/site';

const star = (cx: number, cy: number, outer: number, inner: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2, r = i % 2 ? inner : outer;
    return `${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`;
  }).join(' ');

const qatarEdge = Array.from({ length: 19 }, (_, i) => `${i % 2 ? 11 : 8},${((i * 24) / 18).toFixed(2)}`).join(' ');

/** Round flag badge drawn as inline SVG, so it renders the same on every platform (Windows has no flag emoji). */
export function Flag({ country, className }: { country: CountryKey; className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
    <defs><clipPath id={`flag-${country}`}><circle cx="12" cy="12" r="12" /></clipPath></defs>
    <g clipPath={`url(#flag-${country})`}>
      {country === 'pakistan' && <>
        <rect width="24" height="24" fill="#01411c" /><rect width="6" height="24" fill="#fff" />
        <circle cx="15" cy="12" r="6" fill="#fff" /><circle cx="17" cy="10.8" r="5.2" fill="#01411c" />
        <polygon points={star(18.4, 8.6, 2.3, .95)} fill="#fff" />
      </>}
      {country === 'uk' && <>
        <rect width="24" height="24" fill="#012169" />
        <path d="M0 0L24 24M24 0L0 24" stroke="#fff" strokeWidth="4.8" /><path d="M0 0L24 24M24 0L0 24" stroke="#c8102e" strokeWidth="1.6" />
        <path d="M12 0V24M0 12H24" stroke="#fff" strokeWidth="7" /><path d="M12 0V24M0 12H24" stroke="#c8102e" strokeWidth="4" />
      </>}
      {country === 'usa' && <>
        <rect width="24" height="24" fill="#fff" />{[0, 2, 4, 6, 8, 10, 12].map(i => <rect key={i} y={i * 24 / 13} width="24" height={24 / 13} fill="#b22234" />)}
        <rect width="12" height={24 * 7 / 13} fill="#3c3b6e" />{[[3, 2.6], [7, 2.6], [5, 5.2], [9, 5.2], [3, 7.8], [7, 7.8], [5, 10.4], [9, 10.4]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x + 1} cy={y} r=".75" fill="#fff" />)}
      </>}
      {country === 'australia' && <>
        <rect width="24" height="24" fill="#012169" />
        <g><path d="M0 0L12 12M12 0L0 12" stroke="#fff" strokeWidth="2.4" /><path d="M0 0L12 12M12 0L0 12" stroke="#c8102e" strokeWidth=".8" /><path d="M6 0V12M0 6H12" stroke="#fff" strokeWidth="3.4" /><path d="M6 0V12M0 6H12" stroke="#c8102e" strokeWidth="2" /></g>
        <polygon points={star(6.5, 18, 2.6, 1.1)} fill="#fff" />{[[18, 5.5], [15, 11], [21, 10], [18, 19.5]].map(([x, y]) => <polygon key={`${x}-${y}`} points={star(x, y, 1.3, .55)} fill="#fff" />)}
      </>}
      {country === 'southafrica' && <>
        <rect width="24" height="12" fill="#e03c31" /><rect y="12" width="24" height="12" fill="#001489" />
        <path d="M0 0 11 12 0 24M11 12H24" stroke="#fff" strokeWidth="8" fill="none" /><path d="M0 0 11 12 0 24M11 12H24" stroke="#007749" strokeWidth="4.8" fill="none" />
        <path d="M0 3.2 8.2 12 0 20.8Z" fill="#ffb81c" /><path d="M0 5.4 6.2 12 0 18.6Z" fill="#000" />
      </>}
      {country === 'qatar' && <>
        <rect width="24" height="24" fill="#8a1538" /><polygon points={`0,0 ${qatarEdge} 0,24`} fill="#fff" />
      </>}
    </g>
  </svg>;
}
