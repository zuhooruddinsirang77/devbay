'use client';
import { socialLinks } from '@/data/site';
import { SocialIcon } from '@/components/ui/SocialIcons';
import './social-rail.css';

/** The glyph drifts a few px toward the mouse (CSS applies it only when motion is allowed). Touch and pen are ignored. */
function magnet(event: React.PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;
  const el = event.currentTarget, box = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${((event.clientX - box.left) / box.width - .5) * 9}px`);
  el.style.setProperty('--my', `${((event.clientY - box.top) / box.height - .5) * 9}px`);
}
function unmagnet(event: React.PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty('--mx');
  event.currentTarget.style.removeProperty('--my');
}

/** Vertical rail on the hero's right edge (desktop). Only profiles with an approved URL are published. */
export default function SocialRail() {
  const live = socialLinks;
  return <nav className="dbh-social" aria-label="DevBay on social media">
    <span className="dbh-social-label" aria-hidden="true">Follow us</span>
    <ul>
      {live.map((s, i) => <li key={s.id} style={{ '--i': i } as React.CSSProperties}>
        {s.href
          ? <a className="dbh-social-link" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`DevBay on ${s.label} (opens in a new tab)`} onPointerMove={magnet} onPointerLeave={unmagnet}><SocialIcon id={s.id} /></a>
          : <a className="dbh-social-link" role="img" aria-label={`${s.label} (coming soon)`} onPointerMove={magnet} onPointerLeave={unmagnet}><SocialIcon id={s.id} /></a>}
        <span className="dbh-social-tip" aria-hidden="true">{s.label}</span>
      </li>)}
    </ul>
  </nav>;
}
