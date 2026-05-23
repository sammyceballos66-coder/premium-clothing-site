"use client";

import { memo, Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { Group, Mesh, PerspectiveCamera } from "three";
import * as THREE from "three";
import { useScrollDrivenProgress } from "@/hooks/useScrollDrivenProgress";
import { useAdaptiveDpr } from "@/hooks/useAdaptiveDpr";

type SceneCanvasProps = {
  isVisible: boolean;
  className?: string;
};

function mapScrollToGarment(p: number) {
  return {
    rotationY: p * Math.PI * 0.72,
    rotationX: -0.12 + p * 0.28,
    positionY: -0.08 + p * 0.22,
    scale: 1 + p * 0.07,
    ringRotationZ: p * Math.PI * 0.55,
    ringTiltX: Math.PI / 2 + p * 0.32,
  };
}

function mapScrollToCamera(p: number) {
  const angle = p * Math.PI * 0.42;
  const radius = 4.35 - p * 0.75;
  return {
    x: Math.sin(angle) * radius,
    z: Math.cos(angle) * radius,
    y: 0.12 + p * 0.9,
  };
}

const wireframeGeometry = new THREE.EdgesGeometry(
  new THREE.IcosahedronGeometry(0.95, 0),
);

function WireframeHalo() {
  return (
    <lineSegments geometry={wireframeGeometry}>
      <lineBasicMaterial color="#d4b87a" transparent opacity={0.18} />
    </lineSegments>
  );
}

function ScrollDrivenRig({ isActive }: { isActive: boolean }) {
  const { getProgress, registerInvalidate, requestRender } =
    useScrollDrivenProgress({
      scrub: 1.35,
      lerpStiffness: 5.5,
      enabled: isActive,
    });

  const invalidate = useThree((s) => s.invalidate);
  const { camera } = useThree();
  const groupRef = useRef<Group>(null);
  const coreRef = useRef<Mesh>(null);
  const ringRef = useRef<Mesh>(null);
  const lookAt = useRef(new THREE.Vector3(0, 0, 0));
  const smoothCam = useRef(new THREE.Vector3(0, 0.12, 4.35));

  const garment = useRef({
    rotY: 0,
    rotX: -0.12,
    posY: -0.08,
    scale: 1,
    ringZ: 0,
    ringX: Math.PI / 2,
  });

  useEffect(() => {
    registerInvalidate(() => invalidate());
    requestRender();
    return () => registerInvalidate(null);
  }, [invalidate, registerInvalidate, requestRender]);

  useEffect(() => {
    if (isActive) requestRender();
  }, [isActive, requestRender]);

  useFrame((_, delta) => {
    if (!isActive) return;

    const p = getProgress(delta);
    const gTarget = mapScrollToGarment(p);
    const cTarget = mapScrollToCamera(p);
    const g = garment.current;
    const t = 1 - Math.exp(-6 * delta);
    const tCam = 1 - Math.exp(-5.5 * delta);

    g.rotY += (gTarget.rotationY - g.rotY) * t;
    g.rotX += (gTarget.rotationX - g.rotX) * t;
    g.posY += (gTarget.positionY - g.posY) * t;
    g.scale += (gTarget.scale - g.scale) * t;
    g.ringZ += (gTarget.ringRotationZ - g.ringZ) * t;
    g.ringX += (gTarget.ringTiltX - g.ringX) * t;

    if (groupRef.current) {
      groupRef.current.rotation.y = g.rotY;
      groupRef.current.rotation.x = g.rotX;
      groupRef.current.position.y = g.posY;
    }

    if (coreRef.current) {
      coreRef.current.scale.setScalar(g.scale);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = g.ringZ;
      ringRef.current.rotation.x = g.ringX;
    }

    smoothCam.current.x += (cTarget.x - smoothCam.current.x) * tCam;
    smoothCam.current.y += (cTarget.y - smoothCam.current.y) * tCam;
    smoothCam.current.z += (cTarget.z - smoothCam.current.z) * tCam;

    const cam = camera as PerspectiveCamera;
    cam.position.copy(smoothCam.current);
    cam.lookAt(lookAt.current);
  });

  return (
    <group ref={groupRef}>
      <mesh ref={coreRef}>
        <capsuleGeometry args={[0.55, 1.4, 8, 16]} />
        <meshStandardMaterial
          color="#1a1a1a"
          metalness={0.9}
          roughness={0.2}
          envMapIntensity={0.35}
        />
      </mesh>

      <mesh ref={ringRef}>
        <torusGeometry args={[1.35, 0.012, 12, 48]} />
        <meshBasicMaterial color="#d4b87a" transparent opacity={0.6} />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.35, 0.004, 8, 48]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.1} />
      </mesh>

      <WireframeHalo />
    </group>
  );
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 4]} intensity={1.4} color="#fff8ee" />
      <directionalLight position={[-4, 2, -2]} intensity={0.55} color="#d4b87a" />
      <pointLight position={[0, -1.5, 2]} intensity={0.25} color="#9a8455" />
    </>
  );
}

const SceneContent = memo(function SceneContent({
  isVisible,
}: {
  isVisible: boolean;
}) {
  return (
    <>
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 7, 15]} />
      <SceneLights />
      <ScrollDrivenRig isActive={isVisible} />
    </>
  );
});

function SceneCanvasInner({ isVisible, className }: SceneCanvasProps) {
  const dpr = useAdaptiveDpr();
  const frameloop = isVisible ? "demand" : "never";

  const glConfig = useMemo(
    () =>
      ({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance" as const,
        stencil: false,
        depth: true,
      }) satisfies {
        antialias: boolean;
        alpha: boolean;
        powerPreference: "high-performance";
        stencil: boolean;
        depth: boolean;
      },
    [],
  );

  return (
    <div className={className}>
      <Canvas
        frameloop={frameloop}
        dpr={dpr}
        camera={{ position: [0, 0.12, 4.35], fov: 42 }}
        gl={glConfig}
        flat
        style={{ background: "transparent" }}
        performance={{ min: 0.5, debounce: 200 }}
      >
        <Suspense fallback={null}>
          <SceneContent isVisible={isVisible} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default memo(SceneCanvasInner);
