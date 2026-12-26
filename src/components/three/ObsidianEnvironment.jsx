import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

const FLOOR_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const FLOOR_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uMode; // 0 = beauty, 1 = clay, 2 = wire
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    float dist = length(vWorldPos.xz);
    float fade = smoothstep(18.0, 2.0, dist);

    // Fine architectural grid
    vec2 coord = vWorldPos.xz * 1.25;
    vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
    float gridLine = 1.0 - min(min(grid.x, grid.y), 1.0);

    // Concentric astrolabe rings
    float ring1 = 1.0 - smoothstep(0.0, 0.035, abs(dist - 2.6));
    float ring2 = 1.0 - smoothstep(0.0, 0.035, abs(dist - 4.8));
    float ring3 = 1.0 - smoothstep(0.0, 0.035, abs(dist - 7.6));
    float pulseRing = 1.0 - smoothstep(0.0, 0.08, abs(dist - mod(uTime * 0.9, 12.0)));

    vec3 gold = vec3(0.86, 0.70, 0.28);
    vec3 obsidian = vec3(0.025, 0.025, 0.035);
    if (uMode > 0.5 && uMode < 1.5) {
      gold = vec3(0.75, 0.72, 0.67);
      obsidian = vec3(0.11, 0.105, 0.10);
    }

    float intensity = gridLine * 0.14 + (ring1 + ring2 + ring3) * 0.35 + pulseRing * 0.18;
    vec3 color = mix(obsidian, gold, clamp(intensity, 0.0, 1.0));
    float alpha = fade * (0.25 + intensity * 0.65);

    gl_FragColor = vec4(color, alpha);
  }
`;

const DUST_VERTEX = /* glsl */ `
  uniform float uTime;
  attribute float aScale;
  attribute float aPhase;
  varying float vAlpha;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.35 + aPhase) * 0.45;
    pos.x += cos(uTime * 0.22 + aPhase * 1.7) * 0.32;
    pos.z += sin(uTime * 0.28 + aPhase * 0.9) * 0.32;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * (110.0 / max(-mvPosition.z, 1.0));
    vAlpha = 0.35 + 0.55 * (0.5 + 0.5 * sin(uTime * 1.1 + aPhase));
  }
`;

const DUST_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    float soft = smoothstep(0.5, 0.05, d);
    if (soft < 0.01) discard;
    gl_FragColor = vec4(uColor, soft * vAlpha * 0.72);
  }
`;

/**
 * Procedural studio lighting rig, GLSL reflective floor grid, and drifting gold dust motes.
 */
export default function ObsidianEnvironment({ renderMode }) {
  const floorMatRef = useRef();
  const dustMatRef = useRef();

  const floorUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMode: { value: 0 },
    }),
    []
  );

  const dustUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#f3d37a') },
    }),
    []
  );

  const { positions, scales, phases } = useMemo(() => {
    const count = 620;
    const pos = new Float32Array(count * 3);
    const scl = new Float32Array(count);
    const phs = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const radius = 2.2 + Math.random() * 14.0;
      const theta = Math.random() * Math.PI * 2;
      pos[i * 3] = Math.cos(theta) * radius;
      pos[i * 3 + 1] = (Math.random() - 0.35) * 9.0;
      pos[i * 3 + 2] = Math.sin(theta) * radius;
      scl[i] = 0.6 + Math.random() * 2.2;
      phs[i] = Math.random() * Math.PI * 2;
    }
    return { positions: pos, scales: scl, phases: phs };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (floorMatRef.current) {
      floorMatRef.current.uniforms.uTime.value = t;
      floorMatRef.current.uniforms.uMode.value =
        renderMode === 'clay' ? 1 : renderMode === 'wireframe' ? 2 : 0;
    }
    if (dustMatRef.current) {
      dustMatRef.current.uniforms.uTime.value = t;
      dustMatRef.current.uniforms.uColor.value.set(
        renderMode === 'clay' ? '#c9c2b2' : '#f3d37a'
      );
    }
  });

  return (
    <>
      <color attach="background" args={[renderMode === 'clay' ? '#141316' : '#060608']} />
      <fog attach="fog" args={[renderMode === 'clay' ? '#141316' : '#060608', 9, 26]} />

      {/* Calibrated Studio Key / Rim Lighting */}
      <ambientLight intensity={renderMode === 'clay' ? 0.55 : 0.22} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={renderMode === 'clay' ? 1.8 : 2.2}
        color={renderMode === 'clay' ? '#fff8ec' : '#ffe6a3'}
      />
      <pointLight position={[-4.5, 2.2, -3.5]} intensity={14} distance={16} color="#d4af37" />
      <pointLight position={[4.0, -1.5, 3.5]} intensity={8} distance={14} color="#7e88a6" />

      {/* Procedural Lightformer Studio Reflections (no external HDR network dependency) */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={4.5}
            color="#ffe5a3"
            position={[0, 5, -4]}
            scale={[10, 2.2, 1]}
          />
          <Lightformer
            form="ring"
            intensity={2.4}
            color="#d4af37"
            position={[-6, 1, 2]}
            scale={4}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#b9c6e8"
            position={[6, 2, 3]}
            scale={[6, 4, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#261f10"
            position={[0, -5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[16, 16, 1]}
          />
        </group>
      </Environment>

      {/* Architectural GLSL Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.55, 0]}>
        <planeGeometry args={[40, 40, 1, 1]} />
        <shaderMaterial
          ref={floorMatRef}
          vertexShader={FLOOR_VERTEX}
          fragmentShader={FLOOR_FRAGMENT}
          uniforms={floorUniforms}
          transparent
          depthWrite={false}
        />
      </mesh>

      {/* Atmospheric Gold Dust Field */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-aScale"
            count={scales.length}
            array={scales}
            itemSize={1}
          />
          <bufferAttribute
            attach="attributes-aPhase"
            count={phases.length}
            array={phases}
            itemSize={1}
          />
        </bufferGeometry>
        <shaderMaterial
          ref={dustMatRef}
          vertexShader={DUST_VERTEX}
          fragmentShader={DUST_FRAGMENT}
          uniforms={dustUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}
