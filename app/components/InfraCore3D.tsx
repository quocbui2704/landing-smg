"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, Line, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

const nodes = [
  ["DDEX", [-2.8, 1.25, 0]],
  ["CMS", [2.7, 1.05, 0]],
  ["LUNA", [-2.55, -1.15, 0]],
  ["CMD", [2.45, -1.25, 0]],
  ["AI QC", [0, 2.05, 0]],
  ["SEA", [0, -2.05, 0]],
] as const;

function CoreMesh() {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.28, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.18, 0.05);
    group.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.06;
  });

  return (
    <group ref={group}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.35, 1.42, 0.42]} />
        <meshPhysicalMaterial
          color="#07070a"
          metalness={0.96}
          roughness={0.09}
          clearcoat={1}
          clearcoatRoughness={0.02}
          emissive="#ffffff"
          emissiveIntensity={0.06}
        />
      </mesh>

      <lineSegments position={[0, 0, 0.225]}>
        <edgesGeometry args={[new THREE.BoxGeometry(2.38, 1.45, 0.45)]} />
        <lineBasicMaterial color="#ffffff" transparent opacity={0.32} />
      </lineSegments>

      <mesh position={[0, 0, 0.235]}>
        <boxGeometry args={[2.08, 1.16, 0.035]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.12} />
      </mesh>

      <Text position={[0, 0.15, 0.28]} fontSize={0.48} fontWeight={900} color="#ffffff" anchorX="center">
        SMG
      </Text>

      <Text position={[0, -0.28, 0.29]} fontSize={0.075} fontWeight={900} letterSpacing={0.18} color="#ffffff" anchorX="center">
        DIGITAL MUSIC INFRASTRUCTURE
      </Text>

      {nodes.map(([name, pos]) => (
        <group key={name} position={pos as [number, number, number]}>
          <mesh>
            <boxGeometry args={[1.02, 0.52, 0.2]} />
            <meshPhysicalMaterial
              color="#08080c"
              metalness={0.94}
              roughness={0.1}
              clearcoat={1}
              clearcoatRoughness={0.025}
              emissive="#ffffff"
              emissiveIntensity={0.055}
            />
          </mesh>

          <lineSegments position={[0, 0, 0.115]}>
            <edgesGeometry args={[new THREE.BoxGeometry(1.04, 0.54, 0.22)]} />
            <lineBasicMaterial color="#ffffff" transparent opacity={0.28} />
          </lineSegments>

          <mesh position={[0, 0, 0.12]}>
            <boxGeometry args={[0.82, 0.32, 0.018]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.08} />
          </mesh>

          <Text position={[0, 0, 0.145]} fontSize={0.14} fontWeight={900} color="#ffffff" anchorX="center">
            {name}
          </Text>

          <Line points={[[0, 0, 0], [-(pos[0] as number), -(pos[1] as number), 0]]} color="#ffffff" transparent opacity={0.25} />
        </group>
      ))}

      <Line points={[[-3.2, 0, -0.18], [3.2, 0, -0.18]]} color="#ffffff" transparent opacity={0.22} />
      <Line points={[[0, -2.4, -0.18], [0, 2.4, -0.18]]} color="#ffffff" transparent opacity={0.18} />
    </group>
  );
}

function DataPlane() {
  return (
    <group rotation={[-Math.PI / 2.6, 0, 0]} position={[0, -1.85, -0.8]}>
      {Array.from({ length: 13 }).map((_, i) => (
        <Line key={"x"+i} points={[[-4, i * 0.35 - 2.1, 0], [4, i * 0.35 - 2.1, 0]]} color="#ffffff" transparent opacity={0.08} />
      ))}
      {Array.from({ length: 17 }).map((_, i) => (
        <Line key={"y"+i} points={[[i * 0.45 - 3.6, -2.2, 0], [i * 0.45 - 3.6, 2.2, 0]]} color="#ffffff" transparent opacity={0.08} />
      ))}
    </group>
  );
}

export default function InfraCore3D() {
  return (
    <div className="h-[720px] w-full cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0.3, 6.2], fov: 34 }}>
        <color attach="background" args={["#050008"]} />
        <fog attach="fog" args={["#050008", 6, 12]} />

        <ambientLight intensity={0.55} />
        <pointLight position={[3, 3, 4]} intensity={42} color="#ffffff" />
        <pointLight position={[-3, -1, 3]} intensity={18} color="#d8b4fe" />
        <spotLight position={[0, 4, 4]} intensity={36} angle={0.45} penumbra={1} />

        <Sparkles count={90} scale={[7, 4.2, 4]} size={2.2} speed={0.35} color="#ffffff" opacity={0.55} />

        <DataPlane />
        <CoreMesh />

        <Text position={[0, 2.85, 0]} fontSize={0.13} fontWeight={900} letterSpacing={0.14} color="#ffffff" anchorX="center">
          VIETNAM HQ · SOUTHEAST ASIA NETWORK · GLOBAL DSP INFRASTRUCTURE
        </Text>

        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.08} enableDamping dampingFactor={0.08} />
      </Canvas>
    </div>
  );
}
