import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/* ------------------------------------------------------------------ */
/* WebGL capability detection                                          */
/* ------------------------------------------------------------------ */

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* CSS fallback                                                        */
/* ------------------------------------------------------------------ */

function CssFallback() {
  return (
    <div
      aria-hidden
      className="fixed inset-0 -z-0"
      style={{
        zIndex: 0,
        background:
          'radial-gradient(ellipse at 20% 50%, rgba(255,45,120,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(125,232,240,0.06) 0%, transparent 50%), #0d080b',
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Grid floor                                                          */
/* ------------------------------------------------------------------ */

function GridFloor() {
  const grid = useMemo(() => {
    const helper = new THREE.GridHelper(60, 60, '#ff2d78', '#ff2d78');
    const mat = helper.material as THREE.Material | THREE.Material[];
    const apply = (m: THREE.Material) => {
      m.transparent = true;
      m.opacity = 0.15;
      (m as THREE.Material & { depthWrite: boolean }).depthWrite = false;
    };
    if (Array.isArray(mat)) mat.forEach(apply);
    else apply(mat);
    return helper;
  }, []);

  return <primitive object={grid} position={[0, -4, 0]} />;
}

/* ------------------------------------------------------------------ */
/* Drifting particles                                                  */
/* ------------------------------------------------------------------ */

function Particles({ animate }: { animate: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const COUNT = 300;

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const magenta = new THREE.Color('#ff2d78');
    const cyan = new THREE.Color('#7de8f0');

    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;

      const c = Math.random() > 0.5 ? magenta : cyan;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (!animate || !pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = t * 0.02;
    pointsRef.current.position.y = Math.sin(t * 0.15) * 0.4;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={COUNT}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={COUNT}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* Floating wireframe shapes                                           */
/* ------------------------------------------------------------------ */

interface ShapeProps {
  position: [number, number, number];
  scale: number;
  speed: number;
  geo: 'ico' | 'octa';
  animate: boolean;
}

function WireShape({ position, scale, speed, geo, animate }: ShapeProps) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!animate || !ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = t * speed;
    ref.current.rotation.y = t * speed * 0.7;
    ref.current.position.y = position[1] + Math.sin(t * speed * 2) * 0.5;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      {geo === 'ico' ? (
        <icosahedronGeometry args={[1, 0]} />
      ) : (
        <octahedronGeometry args={[1, 0]} />
      )}
      <meshBasicMaterial
        color="#ff2d78"
        wireframe
        transparent
        opacity={0.18}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

function Scene({ animate }: { animate: boolean }) {
  return (
    <>
      <fog attach="fog" args={['#0d080b', 8, 25]} />
      <ambientLight intensity={0.5} />
      <GridFloor />
      <Particles animate={animate} />
      <WireShape
        position={[-7, 2, -6]}
        scale={1.6}
        speed={0.15}
        geo="ico"
        animate={animate}
      />
      <WireShape
        position={[8, -1, -10]}
        scale={2.2}
        speed={0.1}
        geo="octa"
        animate={animate}
      />
      <WireShape
        position={[4, 4, -4]}
        scale={1}
        speed={0.2}
        geo="ico"
        animate={animate}
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Public component                                                    */
/* ------------------------------------------------------------------ */

export default function ParticleGrid() {
  const reduced = useReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    setWebgl(detectWebGL());
  }, []);

  // Before detection resolves, or when WebGL is unavailable, show CSS fallback.
  if (webgl === null || webgl === false) {
    return <CssFallback />;
  }

  return (
    <div className="fixed inset-0" style={{ zIndex: 0 }} aria-hidden>
      <Canvas
        camera={{ position: [0, 1, 12], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={reduced ? 'demand' : 'always'}
      >
        <Scene animate={!reduced} />
      </Canvas>
      {/* Vignette to keep text legible over the scene */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(13,8,11,0.55) 100%)',
        }}
      />
    </div>
  );
}
