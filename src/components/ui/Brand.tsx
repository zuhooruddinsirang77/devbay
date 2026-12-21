import Image from 'next/image';
import Link from 'next/link';
export function BrandMark({ className = '' }: { className?: string }) {
  return <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">{[0, 72, 144, 216, 288].map(angle => <g key={angle} transform={`rotate(${angle} 50 50)`}>{[0, 1, 2, 3, 4].map(i => <ellipse key={i} cx={50 + i * .8} cy="29" rx={10 + i * 1.8} ry={23 - i * 1.2} stroke="currentColor" strokeWidth=".8" transform={`rotate(${i * 5} 50 50)`} />)}</g>)}</svg>;
}
/** The original wordmark uses the same artwork on every surface. */
export function BrandImage({ eager = false }: { eager?: boolean }) {
  return <Image className="brand-art" src="/brand/devbay-logo.png" alt="" width={1129} height={298}
    loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} unoptimized />;
}

export default function Brand() {
  return <Link href="/" className="brand brand-logo" aria-label="DevBay Technologies home"><BrandImage /></Link>;
}
