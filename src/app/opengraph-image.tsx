import { ImageResponse } from 'next/og';
export const alt = 'DevBay Technologies — Digital products, platforms and possibilities';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function Image() { return new ImageResponse(<div style={{ background: '#002b31', color: '#f5f8f5', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', padding: '72px', justifyContent: 'space-between' }}><div style={{ display: 'flex', fontSize: 30, color: '#28d3c4', letterSpacing: 8 }}>DEVBAY TECHNOLOGIES</div><div style={{ display: 'flex', flexDirection: 'column', fontSize: 82, lineHeight: 1.1, letterSpacing: -3 }}><span>We build products.</span><span style={{ color: '#28d3c4' }}>We create possibilities.</span></div><div style={{ display: 'flex', fontSize: 19, letterSpacing: 4 }}>INNOVATION. SOLUTIONS. GROWTH.</div></div>, size); }
