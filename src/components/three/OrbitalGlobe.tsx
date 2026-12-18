'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import { Color, Group } from 'three';
function Sphere({ paused }: { paused: boolean }) {
  const group = useRef<Group>(null);
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(2400 * 3), colors = new Float32Array(2400 * 3), color = new Color();
    for (let i = 0; i < 2400; i++) {
      const y = 1 - (i / 2399) * 2, radius = Math.sqrt(1 - y * y), angle = Math.PI * (3 - Math.sqrt(5)) * i;
      positions.set([Math.cos(angle) * radius * 2, y * 2, Math.sin(angle) * radius * 2], i * 3);
      color.set(i % 4 === 0 ? '#008b8b' : '#42d8cb'); colors.set([color.r, color.g, color.b], i * 3);
    }
    return { positions, colors };
  }, []);
  useFrame((state, delta) => { if (group.current && !paused) { group.current.rotation.y += delta * .07; group.current.rotation.x += (state.pointer.y * .12 - group.current.rotation.x) * .025; } });
  return <group ref={group} rotation={[.15, 0, -.2]}><mesh onPointerMove={() => undefined}><sphereGeometry args={[1.97, 32, 24]} /><meshBasicMaterial color="#033e43" /></mesh><mesh><sphereGeometry args={[2, 32, 18]} /><meshBasicMaterial wireframe color="#1ab3ad" transparent opacity={.13} /></mesh><points><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /><bufferAttribute attach="attributes-color" args={[colors, 3]} /></bufferGeometry><pointsMaterial size={.018} vertexColors sizeAttenuation /></points>{[0, 1, 2].map(i => <mesh key={i} rotation={[Math.PI / 2 + i * .45, i * .5, i * .6]}><torusGeometry args={[2.35, .007, 5, 150]} /><meshBasicMaterial color="#70e1d7" transparent opacity={.6} /></mesh>)}</group>;
}
export default function OrbitalGlobe({ paused = false }: { paused?: boolean }) { return <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6.5], fov: 48 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }} aria-hidden="true"><Sphere paused={paused} /><OrbitControls enableZoom={false} enablePan={false} enableRotate={false} /></Canvas>; }
