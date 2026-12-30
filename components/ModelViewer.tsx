"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Float, OrbitControls } from "@react-three/drei";

type ModelType = "car" | "chair" | "headphones" | "object";

function DemoModel({ type }: { type: ModelType }) {
  const material = <meshStandardMaterial color="#8b7cff" metalness={0.48} roughness={0.28} />;
  if (type === "car") {
    return (
      <group position={[0, -0.25, 0]}>
        <mesh position={[0, 0.42, 0]} castShadow><boxGeometry args={[2.7, 0.48, 1.15]} />{material}</mesh>
        <mesh position={[-0.15, 0.78, 0]} castShadow><boxGeometry args={[1.35, 0.48, 0.96]} /><meshStandardMaterial color="#282b3c" metalness={0.35} roughness={0.2} /></mesh>
        {[-0.85, 0.85].map((x) => [-0.62, 0.62].map((z) => (
          <mesh key={x + ":" + z} position={[x, 0.12, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.28, 0.28, 0.16, 32]} />
            <meshStandardMaterial color="#171923" roughness={0.8} />
          </mesh>
        )))}
      </group>
    );
  }
  if (type === "chair") {
    return (
      <group position={[0, -0.15, 0]}>
        <mesh position={[0, 0.7, 0]} castShadow><boxGeometry args={[1.35, 0.18, 1.1]} />{material}</mesh>
        <mesh position={[0, 1.45, -0.43]} castShadow><boxGeometry args={[1.35, 1.35, 0.18]} />{material}</mesh>
        {[-0.52, 0.52].map((x) => [-0.4, 0.4].map((z) => <mesh key={x + ":" + z} position={[x, 0.32, z]} castShadow><cylinderGeometry args={[0.055, 0.055, 0.65, 16]} /><meshStandardMaterial color="#c4c7d4" metalness={0.7} /></mesh>))}
      </group>
    );
  }
  if (type === "headphones") {
    return (
      <group rotation={[0.12, 0, -0.12]}>
        <mesh position={[0, 0.35, 0]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.85, 0.12, 18, 64, Math.PI]} />{material}</mesh>
        {[-0.83, 0.83].map((x) => <group key={x} position={[x, -0.42, 0]}><mesh castShadow><boxGeometry args={[0.38, 0.72, 0.48]} />{material}</mesh><mesh position={[x < 0 ? -0.2 : 0.2, 0, 0]}><boxGeometry args={[0.06, 0.5, 0.32]} /><meshStandardMaterial color="#242637" /></mesh></group>)}
      </group>
    );
  }
  return <mesh castShadow><dodecahedronGeometry args={[1.05, 1]} />{material}</mesh>;
}

export default function ModelViewer({ modelType }: { modelType: ModelType }) {
  return (
    <div className="viewer-canvas">
      <Canvas camera={{ position: [4, 3, 5], fov: 42 }} shadows dpr={[1, 1.8]}>
        <color attach="background" args={["#11131b"]} />
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} castShadow />
        <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.12}>
          <DemoModel type={modelType} />
        </Float>
        <ContactShadows position={[0, -0.75, 0]} opacity={0.35} scale={6} blur={2.5} />
        <Environment preset="city" />
        <OrbitControls enablePan={false} minDistance={2.5} maxDistance={10} />
      </Canvas>
      <span className="viewer-hint">Drag to rotate · Scroll to zoom</span>
    </div>
  );
}