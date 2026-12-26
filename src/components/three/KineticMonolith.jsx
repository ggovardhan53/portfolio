import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

function useLookdevMaterials(renderMode) {
  return useMemo(() => {
    const isClay = renderMode === 'clay';
    const isWire = renderMode === 'wireframe';

    const obsidianMat = isClay
      ? new THREE.MeshStandardMaterial({
          color: '#bcb4a6',
          roughness: 0.78,
          metalness: 0.05,
        })
      : isWire
        ? new THREE.MeshStandardMaterial({
            color: '#a88b44',
            emissive: new THREE.Color('#4d3b14'),
            emissiveIntensity: 0.75,
            roughness: 0.3,
            metalness: 0.6,
            transparent: true,
            opacity: 0.68,
            wireframe: true,
          })
        : new THREE.MeshPhysicalMaterial({
            color: '#09090d',
            metalness: 0.35,
            roughness: 0.14,
            clearcoat: 1.0,
            clearcoatRoughness: 0.08,
            reflectivity: 1.0,
            iridescence: 0.25,
            iridescenceIOR: 1.4,
          });

    const smokedGlassMat = isClay
      ? new THREE.MeshStandardMaterial({
          color: '#9e978a',
          roughness: 0.85,
          metalness: 0.02,
        })
      : isWire
        ? new THREE.MeshStandardMaterial({
            color: '#8f8266',
            emissive: new THREE.Color('#382e18'),
            emissiveIntensity: 0.6,
            roughness: 0.35,
            metalness: 0.4,
            transparent: true,
            opacity: 0.45,
            wireframe: true,
          })
        : new THREE.MeshPhysicalMaterial({
            color: '#15151d',
            metalness: 0.12,
            roughness: 0.08,
            transparent: true,
            opacity: 0.72,
            clearcoat: 1.0,
            clearcoatRoughness: 0.05,
            ior: 1.55,
          });

    const goldMat = isClay
      ? new THREE.MeshStandardMaterial({
          color: '#d9d0c1',
          roughness: 0.65,
          metalness: 0.08,
        })
      : new THREE.MeshPhysicalMaterial({
          color: '#e5be53',
          metalness: 0.96,
          roughness: isWire ? 0.2 : 0.18,
          clearcoat: 0.4,
          clearcoatRoughness: 0.15,
          emissive: isWire ? new THREE.Color('#a67f1e') : new THREE.Color('#1a1203'),
          emissiveIntensity: isWire ? 1.05 : 0.22,
          wireframe: isWire,
        });

    const emissiveGoldMat = new THREE.MeshStandardMaterial({
      color: isClay ? '#e8dfd1' : '#ffe394',
      emissive: new THREE.Color(isClay ? '#888072' : '#d4af37'),
      emissiveIntensity: isClay ? 0.25 : 1.35,
      roughness: 0.2,
      metalness: 0.5,
      wireframe: isWire,
    });

    return { obsidianMat, smokedGlassMat, goldMat, emissiveGoldMat };
  }, [renderMode]);
}

/**
 * Floating beveled smoked-obsidian monolith slabs orbiting the central sculpture.
 */
function FloatingMonolithSlabs({ materials, scrollProgress }) {
  const groupRef = useRef();

  const slabs = useMemo(
    () => [
      { pos: [-2.85, 0.85, -1.1], rot: [0.22, 0.5, -0.14], size: [0.55, 1.65, 0.16] },
      { pos: [2.95, 0.55, -0.8], rot: [-0.15, -0.65, 0.18], size: [0.5, 1.85, 0.15] },
      { pos: [-2.35, -1.05, 1.35], rot: [0.3, 0.8, 0.1], size: [0.42, 1.2, 0.14] },
      { pos: [2.4, -0.95, 1.25], rot: [-0.25, -0.45, -0.2], size: [0.48, 1.35, 0.14] },
      { pos: [0.15, 2.25, -2.1], rot: [0.45, 0.12, 0.3], size: [0.95, 0.36, 0.14] },
      { pos: [-0.35, -1.85, -1.8], rot: [-0.35, -0.25, -0.12], size: [1.1, 0.32, 0.14] },
    ],
    []
  );

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const targetRotY = t * 0.08 + scrollProgress * Math.PI * 0.8;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      Math.min(delta * 4, 1)
    );
  });

  return (
    <group ref={groupRef}>
      {slabs.map((slab, idx) => (
        <Float
          key={idx}
          speed={1.2 + idx * 0.15}
          rotationIntensity={0.22}
          floatIntensity={0.45}
        >
          <group position={slab.pos} rotation={slab.rot}>
            <RoundedBox args={slab.size} radius={0.03} smoothness={3} material={materials.smokedGlassMat} />
            <mesh position={[0, 0, 0]} material={materials.goldMat}>
              <boxGeometry args={[slab.size[0] + 0.025, 0.02, slab.size[2] + 0.025]} />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}

/**
 * Hero Kinetic Astrolabe & Faceted Obsidian Core.
 */
function HeroAstrolabe({ materials }) {
  const outerRingRef = useRef();
  const midRingRef = useRef();
  const innerRingRef = useRef();
  const coreRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.22;
      outerRingRef.current.rotation.x = Math.sin(t * 0.35) * 0.25 + 0.45;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.y = -t * 0.36;
      midRingRef.current.rotation.z = Math.cos(t * 0.28) * 0.35;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x = t * 0.48;
      innerRingRef.current.rotation.y = t * 0.24;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.18;
      coreRef.current.rotation.x = Math.sin(t * 0.4) * 0.15;
    }
  });

  return (
    <group>
      {/* Faceted Obsidian Crystal Core */}
      <group ref={coreRef}>
        <mesh material={materials.obsidianMat} scale={[0.92, 1.35, 0.92]}>
          <octahedronGeometry args={[0.95, 1]} />
        </mesh>
        <mesh material={materials.goldMat} scale={[0.94, 1.37, 0.94]}>
          <octahedronGeometry args={[0.95, 0]} />
        </mesh>
        <mesh material={materials.emissiveGoldMat}>
          <octahedronGeometry args={[0.32, 0]} />
        </mesh>
      </group>

      {/* Gimbal Rings */}
      <group ref={outerRingRef}>
        <mesh material={materials.goldMat}>
          <torusGeometry args={[1.95, 0.028, 20, 120]} />
        </mesh>
        {[0, 1, 2, 3].map((i) => {
          const angle = (i * Math.PI) / 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.95, Math.sin(angle) * 1.95, 0]}
              material={materials.emissiveGoldMat}
            >
              <sphereGeometry args={[0.055, 16, 16]} />
            </mesh>
          );
        })}
      </group>

      <group ref={midRingRef}>
        <mesh material={materials.goldMat}>
          <torusGeometry args={[1.58, 0.022, 18, 100]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.obsidianMat}>
          <torusGeometry args={[1.58, 0.045, 12, 6]} />
        </mesh>
      </group>

      <group ref={innerRingRef}>
        <mesh material={materials.goldMat}>
          <torusGeometry args={[1.25, 0.016, 16, 90]} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Project 01: Chronos Horology Tourbillon Rings
 */
function ChronosSculpture({ materials }) {
  const gearRef = useRef();
  const ringRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (gearRef.current) gearRef.current.rotation.z = t * 0.45;
    if (ringRef.current) {
      ringRef.current.rotation.x = t * 0.32;
      ringRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <group>
      <group ref={gearRef}>
        <mesh material={materials.obsidianMat}>
          <cylinderGeometry args={[1.45, 1.45, 0.14, 32]} />
        </mesh>
        <mesh material={materials.goldMat} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.55, 0.045, 20, 96]} />
        </mesh>
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.64, Math.sin(angle) * 1.64, 0]}
              rotation={[0, 0, angle]}
              material={materials.goldMat}
            >
              <boxGeometry args={[0.14, 0.06, 0.1]} />
            </mesh>
          );
        })}
      </group>
      <group ref={ringRef}>
        <mesh material={materials.goldMat}>
          <torusGeometry args={[1.05, 0.035, 20, 96]} />
        </mesh>
        <mesh material={materials.emissiveGoldMat}>
          <sphereGeometry args={[0.28, 24, 24]} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Project 02: Aether Molten Topology
 */
function AetherSculpture({ materials }) {
  const knotRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (knotRef.current) {
      knotRef.current.rotation.y = t * 0.28;
      knotRef.current.rotation.x = Math.sin(t * 0.4) * 0.25;
    }
  });

  return (
    <group ref={knotRef}>
      <mesh material={materials.obsidianMat}>
        <torusKnotGeometry args={[1.05, 0.3, 180, 32, 2, 3]} />
      </mesh>
      <mesh material={materials.goldMat} scale={1.018}>
        <torusKnotGeometry args={[1.05, 0.05, 180, 16, 2, 3]} />
      </mesh>
    </group>
  );
}

/**
 * Project 03: Solis Brutalist Monolith Pavilion
 */
function SolisSculpture({ materials }) {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.45 + 0.4;
    }
  });

  return (
    <group ref={groupRef}>
      <RoundedBox
        args={[1.1, 2.35, 0.72]}
        radius={0.04}
        smoothness={4}
        position={[-0.45, 0, 0]}
        material={materials.obsidianMat}
      />
      <RoundedBox
        args={[0.82, 1.75, 0.85]}
        radius={0.04}
        smoothness={4}
        position={[0.58, -0.3, 0.32]}
        material={materials.smokedGlassMat}
      />
      <mesh position={[0.08, 0.1, 0.42]} material={materials.emissiveGoldMat}>
        <boxGeometry args={[0.045, 2.55, 0.045]} />
      </mesh>
      <mesh position={[0, -1.25, 0]} material={materials.goldMat}>
        <boxGeometry args={[2.5, 0.05, 1.6]} />
      </mesh>
    </group>
  );
}

/**
 * Project 04: Nocturne Harmonic Sphere
 */
function NocturneSculpture({ materials }) {
  const coreRef = useRef();
  const ringsRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pulse = 1 + Math.sin(t * 2.6) * 0.055;
    if (coreRef.current) {
      coreRef.current.scale.setScalar(pulse);
      coreRef.current.rotation.y = t * 0.22;
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.z = -t * 0.2;
      ringsRef.current.rotation.x = Math.cos(t * 0.6) * 0.35 + 0.8;
    }
  });

  return (
    <group>
      <group ref={coreRef}>
        <mesh material={materials.obsidianMat}>
          <icosahedronGeometry args={[1.05, 2]} />
        </mesh>
        <mesh material={materials.emissiveGoldMat} scale={1.015}>
          <icosahedronGeometry args={[1.05, 1]} />
        </mesh>
      </group>
      <group ref={ringsRef}>
        {[1.45, 1.78, 2.12].map((radius, idx) => (
          <mesh key={idx} rotation={[idx * 0.25, idx * 0.4, 0]} material={materials.goldMat}>
            <torusGeometry args={[radius, 0.018, 16, 100]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/**
 * Main reactive 3D sculpture switching seamlessly between the hero astrolabe and hovered project artifacts.
 */
export default function KineticMonolith({
  activeSculpture = 'monolith',
  renderMode = 'beauty',
  scrollProgress = 0,
}) {
  const rootRef = useRef();
  const materials = useLookdevMaterials(renderMode);

  useFrame(({ pointer }, delta) => {
    if (!rootRef.current) return;
    const targetRotX = pointer.y * 0.14;
    const targetRotY = pointer.x * 0.22;
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      targetRotX,
      Math.min(delta * 3.5, 1)
    );
    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      targetRotY,
      Math.min(delta * 3.5, 1)
    );
  });

  return (
    <group ref={rootRef} position={[0, 0.15, 0]}>
      <Float speed={1.5} rotationIntensity={0.14} floatIntensity={0.28}>
        {activeSculpture === 'chronos' && <ChronosSculpture materials={materials} />}
        {activeSculpture === 'aether' && <AetherSculpture materials={materials} />}
        {activeSculpture === 'solis' && <SolisSculpture materials={materials} />}
        {activeSculpture === 'nocturne' && <NocturneSculpture materials={materials} />}
        {(activeSculpture === 'monolith' || !activeSculpture) && (
          <HeroAstrolabe materials={materials} />
        )}
      </Float>

      <FloatingMonolithSlabs materials={materials} scrollProgress={scrollProgress} />
    </group>
  );
}
