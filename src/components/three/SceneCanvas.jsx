import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import ObsidianEnvironment from './ObsidianEnvironment';
import KineticMonolith from './KineticMonolith';

const CAMERA_KEYFRAMES = [
  { pos: new THREE.Vector3(1.15, 0.45, 6.2), target: new THREE.Vector3(-0.7, 0.05, 0) },
  { pos: new THREE.Vector3(-2.3, 0.85, 5.4), target: new THREE.Vector3(0.4, 0.1, 0) },
  { pos: new THREE.Vector3(2.8, 1.35, 4.9), target: new THREE.Vector3(0, 0.15, 0) },
  { pos: new THREE.Vector3(-1.4, -0.35, 5.8), target: new THREE.Vector3(0.35, 0.1, 0) },
  { pos: new THREE.Vector3(0.0, 0.65, 7.1), target: new THREE.Vector3(0, 0.0, 0) },
];

/**
 * Interpolates camera position and target smoothly across scroll keyframes + subtle pointer drift.
 */
function CameraRig({ scrollProgress, inspectMode }) {
  const { camera } = useThree();
  const currentTarget = useRef(new THREE.Vector3(-0.7, 0.05, 0));
  const desiredPos = useRef(new THREE.Vector3());
  const desiredTarget = useRef(new THREE.Vector3());

  useFrame(({ pointer }, delta) => {
    if (inspectMode) return;

    const maxIdx = CAMERA_KEYFRAMES.length - 1;
    const scaled = THREE.MathUtils.clamp(scrollProgress, 0, 1) * maxIdx;
    const idxA = Math.floor(scaled);
    const idxB = Math.min(idxA + 1, maxIdx);
    const alpha = scaled - idxA;

    const kfA = CAMERA_KEYFRAMES[idxA];
    const kfB = CAMERA_KEYFRAMES[idxB];

    desiredPos.current.lerpVectors(kfA.pos, kfB.pos, alpha);
    desiredPos.current.x += pointer.x * 0.35;
    desiredPos.current.y += pointer.y * 0.22;

    desiredTarget.current.lerpVectors(kfA.target, kfB.target, alpha);

    const smooth = Math.min(delta * 3.2, 1);
    camera.position.lerp(desiredPos.current, smooth);
    currentTarget.current.lerp(desiredTarget.current, smooth);
    camera.lookAt(currentTarget.current);
  });

  return null;
}

export default function SceneCanvas({
  scrollProgress,
  activeSculpture,
  renderMode,
  inspectMode,
}) {
  return (
    <div className="webgl-backdrop">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [1.15, 0.45, 6.2], fov: 42, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <ObsidianEnvironment renderMode={renderMode} />
        <KineticMonolith
          activeSculpture={activeSculpture}
          renderMode={renderMode}
          scrollProgress={scrollProgress}
        />
        <CameraRig scrollProgress={scrollProgress} inspectMode={inspectMode} />
        {inspectMode && (
          <OrbitControls
            enablePan={false}
            minDistance={3.2}
            maxDistance={10}
            autoRotate
            autoRotateSpeed={0.65}
          />
        )}
      </Canvas>
    </div>
  );
}
