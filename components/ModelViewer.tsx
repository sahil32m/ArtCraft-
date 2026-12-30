"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";

type ModelType = "car" | "chair" | "headphones" | "object";

function LegenderModel() {
  const paint = "#f1f1ed";
  const black = "#10131a";
  const glass = "#182632";
  const trim = "#252a31";
  return (
    <group position={[0, -0.25, 0]}>
      {/* SUV lower body and sculpted upper body */}
      <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.25, 0.62, 1.42]} />
        <meshStandardMaterial color={paint} metalness={0.62} roughness={0.25} />
      </mesh>
      <mesh position={[0.12, 0.94, 0]} castShadow>
        <boxGeometry args={[2.78, 0.22, 1.34]} />
        <meshStandardMaterial color={paint} metalness={0.58} roughness={0.27} />
      </mesh>
      <mesh position={[-0.22, 1.22, 0]} castShadow>
        <boxGeometry args={[1.72, 0.58, 1.27]} />
        <meshStandardMaterial color={paint} metalness={0.5} roughness={0.24} />
      </mesh>
      {/* Dark panoramic cabin glazing */}
      <mesh position={[-0.2, 1.24, 0]} castShadow>
        <boxGeometry args={[1.61, 0.48, 1.285]} />
        <meshStandardMaterial color={glass} metalness={0.32} roughness={0.18} />
      </mesh>
      <mesh position={[0.68, 1.21, 0]} rotation={[0, 0, -0.22]} castShadow>
        <boxGeometry args={[0.54, 0.43, 1.29]} />
        <meshStandardMaterial color={glass} metalness={0.28} roughness={0.16} />
      </mesh>
      <mesh position={[-1.03, 1.2, 0]} rotation={[0, 0, 0.12]} castShadow>
        <boxGeometry args={[0.36, 0.43, 1.29]} />
        <meshStandardMaterial color={glass} metalness={0.28} roughness={0.16} />
      </mesh>
      {/* Roof, pillars and roof rails */}
      <mesh position={[-0.2, 1.55, 0]} castShadow>
        <boxGeometry args={[1.62, 0.09, 1.34]} />
        <meshStandardMaterial color={black} metalness={0.45} roughness={0.24} />
      </mesh>
      {[-0.55, 0.5].map((x) => [-0.69, 0.69].map((z) => (
        <mesh key={x + ":" + z} position={[x, 1.58, z]} castShadow>
          <boxGeometry args={[1.18, 0.045, 0.045]} />
          <meshStandardMaterial color="#777d85" metalness={0.8} roughness={0.2} />
        </mesh>
      )))}
      {/* Front fascia: grille, bumper, split LED lamps */}
      <mesh position={[1.67, 0.57, 0]} castShadow>
        <boxGeometry args={[0.12, 0.43, 0.96]} />
        <meshStandardMaterial color={black} metalness={0.35} roughness={0.35} />
      </mesh>
      <mesh position={[1.745, 0.58, 0]} castShadow>
        <boxGeometry args={[0.025, 0.29, 0.7]} />
        <meshStandardMaterial color="#555b64" metalness={0.75} roughness={0.24} />
      </mesh>
      {[-0.53, 0.53].map((z) => (
        <group key={z}>
          <mesh position={[1.69, 0.91, z]} rotation={[0, 0, -0.08]}>
            <boxGeometry args={[0.11, 0.105, 0.31]} />
            <meshStandardMaterial color="#eaf7ff" emissive="#b7dfff" emissiveIntensity={0.7} />
          </mesh>
          <mesh position={[1.7, 0.36, z]}>
            <boxGeometry args={[0.1, 0.13, 0.28]} />
            <meshStandardMaterial color="#d94a3e" emissive="#68130e" emissiveIntensity={0.35} />
          </mesh>
        </group>
      ))}
      <mesh position={[1.64, 0.28, 0]} castShadow>
        <boxGeometry args={[0.2, 0.16, 1.4]} />
        <meshStandardMaterial color={trim} metalness={0.5} roughness={0.34} />
      </mesh>
      {/* Side steps, cladding, mirrors and door handles */}
      {[-0.76, 0.76].map((z) => (
        <group key={z}>
          <mesh position={[-0.05, 0.32, z]} castShadow>
            <boxGeometry args={[2.05, 0.12, 0.13]} />
            <meshStandardMaterial color={trim} metalness={0.35} roughness={0.48} />
          </mesh>
          <mesh position={[0.72, 1.02, z * 1.02]} castShadow>
            <boxGeometry args={[0.22, 0.13, 0.2]} />
            <meshStandardMaterial color={black} metalness={0.4} roughness={0.25} />
          </mesh>
          {[-0.65, 0.05, 0.72].map((x) => (
            <mesh key={x} position={[x, 0.86, z * 1.015]}>
              <boxGeometry args={[0.2, 0.035, 0.025]} />
              <meshStandardMaterial color="#aeb4bb" metalness={0.8} roughness={0.22} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Four chunky tyres with alloy-style hubs */}
      {[-1.05, 1.05].map((x) => [-0.72, 0.72].map((z) => (
        <group key={x + ":" + z} position={[x, 0.37, z]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.39, 0.39, 0.2, 40]} />
            <meshStandardMaterial color="#111318" roughness={0.88} />
          </mesh>
          <mesh position={[0, 0, z > 0 ? 0.108 : -0.108]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.235, 0.235, 0.025, 32]} />
            <meshStandardMaterial color="#aeb4bc" metalness={0.88} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0, z > 0 ? 0.126 : -0.126]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.075, 0.075, 0.03, 24]} />
            <meshStandardMaterial color="#343a43" metalness={0.75} roughness={0.25} />
          </mesh>
        </group>
      )))}
      {/* Wheel arch accents */}
      {[-1.05, 1.05].map((x) => [-0.72, 0.72].map((z) => (
        <mesh key={x + ":" + z} position={[x, 0.4, z * 1.005]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.405, 0.045, 8, 40]} />
          <meshStandardMaterial color={trim} roughness={0.55} />
        </mesh>
      )))}
      {/* Rear spoiler and mirrors */}
      <mesh position={[-1.56, 1.37, 0]} castShadow>
        <boxGeometry args={[0.28, 0.08, 1.35]} />
        <meshStandardMaterial color={black} metalness={0.45} roughness={0.25} />
      </mesh>
      <mesh position={[-1.68, 0.62, 0]} castShadow>
        <boxGeometry args={[0.12, 0.34, 1.34]} />
        <meshStandardMaterial color={trim} metalness={0.35} roughness={0.4} />
      </mesh>
      {/* Front and rear windscreens */}
      <mesh position={[0.66, 1.24, 0]} rotation={[0, 0, -0.2]}>
        <boxGeometry args={[0.04, 0.43, 1.18]} />
        <meshStandardMaterial color="#263b49" metalness={0.25} roughness={0.2} />
      </mesh>
      <mesh position={[-1.04, 1.23, 0]} rotation={[0, 0, 0.16]}>
        <boxGeometry args={[0.04, 0.4, 1.16]} />
        <meshStandardMaterial color="#263b49" metalness={0.25} roughness={0.2} />
      </mesh>
    </group>
  );
}

function DemoModel({ type }: { type: ModelType }) {
  const material = <meshStandardMaterial color="#8b7cff" metalness={0.48} roughness={0.28} />;
  if (type === "car") return <LegenderModel />;
  if (type === "chair") {
    return <group position={[0, -0.15, 0]}><mesh position={[0, 0.7, 0]} castShadow><boxGeometry args={[1.35, 0.18, 1.1]} />{material}</mesh><mesh position={[0, 1.45, -0.43]} castShadow><boxGeometry args={[1.35, 1.35, 0.18]} />{material}</mesh>{[-0.52, 0.52].map((x) => [-0.4, 0.4].map((z) => <mesh key={x + ":" + z} position={[x, 0.32, z]} castShadow><cylinderGeometry args={[0.055, 0.055, 0.65, 16]} /><meshStandardMaterial color="#c4c7d4" metalness={0.7} /></mesh>))}</group>;
  }
  if (type === "headphones") {
    return <group rotation={[0.12, 0, -0.12]}><mesh position={[0, 0.35, 0]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.85, 0.12, 18, 64, Math.PI]} />{material}</mesh>{[-0.83, 0.83].map((x) => <group key={x} position={[x, -0.42, 0]}><mesh castShadow><boxGeometry args={[0.38, 0.72, 0.48]} />{material}</mesh><mesh position={[x < 0 ? -0.2 : 0.2, 0, 0]}><boxGeometry args={[0.06, 0.5, 0.32]} /><meshStandardMaterial color="#242637" /></mesh></group>)}</group>;
  }
  return <mesh castShadow><dodecahedronGeometry args={[1.05, 1]} />{material}</mesh>;
}

export default function ModelViewer({ modelType }: { modelType: ModelType }) {
  return (
    <div className="viewer-canvas">
      <Canvas camera={{ position: [4.8, 3.2, 5.8], fov: 42 }} shadows dpr={[1, 1.8]}>
        <color attach="background" args={["#11131b"]} />
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} castShadow />
        <directionalLight position={[-4, 3, -3]} intensity={1.1} />
        <DemoModel type={modelType} />
        <ContactShadows position={[0, -0.02, 0]} opacity={0.38} scale={6} blur={2.5} />
        <Environment preset="city" />
        <OrbitControls enablePan minDistance={2.5} maxDistance={10} />
      </Canvas>
      <span className="viewer-hint">Drag to rotate · Scroll to zoom</span>
    </div>
  );
}
