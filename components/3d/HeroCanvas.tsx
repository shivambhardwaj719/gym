"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Sparkles, PerspectiveCamera, Environment } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function MetallicDumbbell({ position, scale = 1, rotation = [0, 0, 0] }: { position: [number, number, number]; scale?: number; rotation?: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.45;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.6;
      ringRef.current.rotation.x += delta * 0.3;
    }
  });

  return (
    <group ref={meshRef} position={position} scale={scale} rotation={rotation}>
      {/* Central Knurled Handle Bar */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.13, 0.13, 2.5, 32]} />
        <meshStandardMaterial metalness={0.98} roughness={0.08} color="#e4e4e7" />
      </mesh>

      {/* Left Weights Cluster */}
      <group position={[-0.95, 0, 0]}>
        {/* Outer Heavy Rubber Plate */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.75, 0.75, 0.2, 32]} />
          <meshStandardMaterial metalness={0.85} roughness={0.25} color="#121216" />
        </mesh>

        {/* Anodized Crimson Inner Ring */}
        <mesh position={[-0.16, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.6, 0.6, 0.14, 32]} />
          <meshStandardMaterial
            metalness={0.95}
            roughness={0.1}
            color="#C1121F"
            emissive="#C1121F"
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* Chrome Lock Collar */}
        <mesh position={[-0.28, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.25, 0.25, 0.1, 32]} />
          <meshStandardMaterial metalness={0.98} roughness={0.05} color="#ffffff" />
        </mesh>
      </group>

      {/* Right Weights Cluster */}
      <group position={[0.95, 0, 0]}>
        {/* Outer Heavy Rubber Plate */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.75, 0.75, 0.2, 32]} />
          <meshStandardMaterial metalness={0.85} roughness={0.25} color="#121216" />
        </mesh>

        {/* Anodized Crimson Inner Ring */}
        <mesh position={[0.16, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.6, 0.6, 0.14, 32]} />
          <meshStandardMaterial
            metalness={0.95}
            roughness={0.1}
            color="#C1121F"
            emissive="#C1121F"
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* Chrome Lock Collar */}
        <mesh position={[0.28, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.25, 0.25, 0.1, 32]} />
          <meshStandardMaterial metalness={0.98} roughness={0.05} color="#ffffff" />
        </mesh>
      </group>

      {/* Dynamic Futuristic Neon Orbit Ring */}
      <mesh ref={ringRef} position={[0, 0, 0]}>
        <torusGeometry args={[1.35, 0.03, 16, 64]} />
        <meshStandardMaterial
          color="#FF1E27"
          emissive="#FF1E27"
          emissiveIntensity={1.2}
          wireframe={false}
        />
      </mesh>
    </group>
  );
}

function MetallicPlate({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) {
  const plateRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (plateRef.current) {
      plateRef.current.rotation.z += delta * 0.25;
      plateRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={plateRef} position={position} rotation={rotation}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.7, 1.7, 0.22, 48]} />
        <meshStandardMaterial metalness={0.9} roughness={0.2} color="#18181b" />
      </mesh>

      {/* Crimson Outer Bezel */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.45, 0.06, 16, 64]} />
        <meshStandardMaterial
          metalness={0.95}
          roughness={0.08}
          color="#C1121F"
          emissive="#C1121F"
          emissiveIntensity={0.7}
        />
      </mesh>

      {/* Center Stainless Hole */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.24, 32]} />
        <meshStandardMaterial metalness={0.98} roughness={0.05} color="#e4e4e7" />
      </mesh>
    </group>
  );
}

function ChromeKettlebell({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y -= delta * 0.35;
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.7) * 0.1;
    }
  });

  return (
    <group ref={ref} position={position} scale={0.85}>
      {/* Kettlebell Main Sphere */}
      <mesh position={[0, -0.2, 0]}>
        <sphereGeometry args={[0.85, 32, 32]} />
        <meshStandardMaterial metalness={0.95} roughness={0.12} color="#1c1c22" />
      </mesh>
      {/* Handle */}
      <mesh position={[0, 0.65, 0]}>
        <torusGeometry args={[0.48, 0.1, 16, 32, Math.PI]} />
        <meshStandardMaterial metalness={0.98} roughness={0.05} color="#ffffff" />
      </mesh>
      {/* Emissive Stripe */}
      <mesh position={[0, -0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.86, 0.03, 16, 64]} />
        <meshStandardMaterial color="#C1121F" emissive="#C1121F" emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}

function FloatingParticles() {
  return (
    <>
      <Sparkles
        count={160}
        scale={[14, 10, 14]}
        size={4}
        speed={0.5}
        opacity={0.8}
        color="#C1121F"
      />
      <Sparkles
        count={60}
        scale={[10, 8, 10]}
        size={5}
        speed={0.3}
        opacity={0.6}
        color="#FFD700"
      />
    </>
  );
}

function CameraRig() {
  useFrame((state) => {
    const { x, y } = state.pointer;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, x * 1.2, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, y * 1.2, 0.05);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroCanvas() {
  return (
    <div className="relative w-full h-full min-h-[500px] pointer-events-auto">
      <Canvas gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 6.2]} fov={45} />
        <ambientLight intensity={0.8} />
        <Environment preset="studio" />

        {/* Dynamic Studio Spotlights */}
        <pointLight position={[6, 6, 6]} intensity={3.5} color="#ffffff" />
        <pointLight position={[-6, -4, -2]} intensity={5.0} color="#C1121F" />
        <spotLight position={[0, 9, 5]} angle={0.5} penumbra={1} intensity={4.5} color="#E5383B" />
        <pointLight position={[0, -5, 3]} intensity={2.0} color="#FFD700" />

        {/* Camera Interactive Parallax */}
        <CameraRig />

        {/* Floating 3D Equipment Elements */}
        <Float speed={2.5} rotationIntensity={0.6} floatIntensity={1.2}>
          <MetallicDumbbell position={[0, 0.15, 0]} scale={1.15} />
        </Float>

        <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.9}>
          <MetallicPlate position={[-3.0, -0.6, -1]} rotation={[0.4, 0.6, 0]} />
        </Float>

        <Float speed={2.0} rotationIntensity={0.7} floatIntensity={1.3}>
          <ChromeKettlebell position={[2.8, -0.4, -1.2]} />
        </Float>

        <FloatingParticles />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 2.5}
          rotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
}
