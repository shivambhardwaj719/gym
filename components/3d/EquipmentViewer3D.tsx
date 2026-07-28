"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, PerspectiveCamera, Environment } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Info, RotateCw, Maximize2, Zap, Dumbbell } from "lucide-react";

export interface EquipmentItem {
  id: string;
  name: string;
  category: "Free Weights" | "Strength Machines" | "Cable & Functional";
  specs: {
    weightCapacity: string;
    targetMuscles: string[];
    dimensions: string;
    frameMaterial: string;
  };
  description: string;
  modelType: "dumbbell" | "kettlebell" | "plate" | "rack";
}

export const EQUIPMENT_LIST: EquipmentItem[] = [
  {
    id: "power-rack",
    name: "Rogue Titan Apex Power Cage & Bench",
    category: "Strength Machines",
    specs: {
      weightCapacity: "2,500 LBS (1,133 KG)",
      targetMuscles: ["Chest", "Quads", "Back", "Shoulders"],
      dimensions: '49" W x 49" L x 90" H',
      frameMaterial: "11-Gauge Structural Steel",
    },
    description: "The gold standard of heavy strength training. Integrated spotter arms, band pegs, multi-grip pullup bars, and heavy hydraulic bench positioner.",
    modelType: "rack",
  },
  {
    id: "hex-dumbbell",
    name: "Precision Urethane Hex Dumbbell Set",
    category: "Free Weights",
    specs: {
      weightCapacity: "5 LBS - 150 LBS Pairs",
      targetMuscles: ["Biceps", "Triceps", "Chest", "Shoulders"],
      dimensions: "Custom Ergonomic Handles",
      frameMaterial: "Chrome Shaft + High-Density Rubber Head",
    },
    description: "Anti-roll hexagonal head bonded to hard-chrome plated knurled handles. Designed for high-impact durability and zero slippage.",
    modelType: "dumbbell",
  },
  {
    id: "kettlebell-comp",
    name: "Elite Competition Steel Kettlebell",
    category: "Free Weights",
    specs: {
      weightCapacity: "16 KG - 48 KG",
      targetMuscles: ["Glutes", "Hamstrings", "Core", "Shoulders"],
      dimensions: '33mm Handle Diameter / 210mm Bell Width',
      frameMaterial: "Solid Cast Steel",
    },
    description: "Uniform shell dimensions across all weight increments. Raw steel handles engineered for maximum chalk retention during explosive kettlebell swings.",
    modelType: "kettlebell",
  },
  {
    id: "olympic-plate",
    name: "Deep Metallic Bumper & Cast Plates",
    category: "Free Weights",
    specs: {
      weightCapacity: "45 LBS (20.4 KG) Standard",
      targetMuscles: ["Full Body Powerlifting"],
      dimensions: '450mm Standard IWF Diameter',
      frameMaterial: "High-Grade Vulcanized Rubber & Stainless Hub",
    },
    description: "Minimal bounce index with precise weight tolerances within +/- 10 grams. Crimson accent rings for instant visual weight identification.",
    modelType: "plate",
  },
];

function ModelRenderer({ type }: { type: string }) {
  if (type === "dumbbell") {
    return (
      <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
        <group position={[0, 0, 0]} scale={1.3}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.12, 0.12, 2.8, 32]} />
            <meshStandardMaterial metalness={0.95} roughness={0.1} color="#e4e4e7" />
          </mesh>
          <mesh position={[-1.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.8, 0.8, 0.35, 32]} />
            <meshStandardMaterial metalness={0.9} roughness={0.2} color="#18181b" />
          </mesh>
          <mesh position={[-1.3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.65, 0.65, 0.15, 32]} />
            <meshStandardMaterial metalness={0.9} roughness={0.1} color="#c1121f" />
          </mesh>
          <mesh position={[1.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.8, 0.8, 0.35, 32]} />
            <meshStandardMaterial metalness={0.9} roughness={0.2} color="#18181b" />
          </mesh>
          <mesh position={[1.3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.65, 0.65, 0.15, 32]} />
            <meshStandardMaterial metalness={0.9} roughness={0.1} color="#c1121f" />
          </mesh>
        </group>
      </Float>
    );
  }

  if (type === "kettlebell") {
    return (
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
        <group position={[0, -0.3, 0]} scale={1.2}>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial metalness={0.92} roughness={0.18} color="#18181b" />
          </mesh>
          <mesh position={[0, 1.1, 0]}>
            <torusGeometry args={[0.55, 0.1, 16, 32, Math.PI]} />
            <meshStandardMaterial metalness={0.98} roughness={0.1} color="#e4e4e7" />
          </mesh>
          <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.7, 0.04, 16, 64]} />
            <meshStandardMaterial metalness={0.9} roughness={0.1} color="#c1121f" emissive="#c1121f" emissiveIntensity={0.3} />
          </mesh>
        </group>
      </Float>
    );
  }

  if (type === "plate") {
    return (
      <Float speed={1.8} rotationIntensity={0.7} floatIntensity={0.9}>
        <group position={[0, 0, 0]} scale={1.2} rotation={[0.4, 0.6, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1.8, 1.8, 0.25, 48]} />
            <meshStandardMaterial metalness={0.88} roughness={0.2} color="#121216" />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.5, 0.06, 16, 64]} />
            <meshStandardMaterial metalness={0.9} roughness={0.1} color="#c1121f" emissive="#c1121f" emissiveIntensity={0.4} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.35, 0.35, 0.27, 32]} />
            <meshStandardMaterial metalness={0.98} roughness={0.08} color="#d4d4d8" />
          </mesh>
        </group>
      </Float>
    );
  }

  // Power Rack Mesh Representation
  return (
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.6}>
      <group position={[0, -0.6, 0]} scale={0.9}>
        {/* 4 Upright Pillars */}
        <mesh position={[-1, 1.2, -1]}>
          <boxGeometry args={[0.15, 2.5, 0.15]} />
          <meshStandardMaterial metalness={0.9} roughness={0.2} color="#18181b" />
        </mesh>
        <mesh position={[1, 1.2, -1]}>
          <boxGeometry args={[0.15, 2.5, 0.15]} />
          <meshStandardMaterial metalness={0.9} roughness={0.2} color="#18181b" />
        </mesh>
        <mesh position={[-1, 1.2, 1]}>
          <boxGeometry args={[0.15, 2.5, 0.15]} />
          <meshStandardMaterial metalness={0.9} roughness={0.2} color="#18181b" />
        </mesh>
        <mesh position={[1, 1.2, 1]}>
          <boxGeometry args={[0.15, 2.5, 0.15]} />
          <meshStandardMaterial metalness={0.9} roughness={0.2} color="#18181b" />
        </mesh>
        {/* Top Crossbeams */}
        <mesh position={[0, 2.45, -1]}>
          <boxGeometry args={[2.15, 0.15, 0.15]} />
          <meshStandardMaterial metalness={0.9} roughness={0.2} color="#c1121f" />
        </mesh>
        <mesh position={[0, 2.45, 1]}>
          <boxGeometry args={[2.15, 0.15, 0.15]} />
          <meshStandardMaterial metalness={0.9} roughness={0.2} color="#c1121f" />
        </mesh>
        {/* Bench Press */}
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[0.7, 0.1, 1.8]} />
          <meshStandardMaterial metalness={0.3} roughness={0.6} color="#09090b" />
        </mesh>
      </group>
    </Float>
  );
}

export default function EquipmentViewer3D() {
  const [activeItem, setActiveItem] = useState<EquipmentItem>(EQUIPMENT_LIST[0]);
  const [showSpecModal, setShowSpecModal] = useState(false);

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* 3D Canvas Box (Left 7 Cols) */}
      <div className="lg:col-span-7 relative h-[480px] rounded-3xl bg-[#121216]/90 border border-white/10 glass-panel overflow-hidden">
        {/* Controls Header */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2 pointer-events-auto">
            <span className="px-3 py-1 text-xs font-mono rounded-full bg-[#C1121F]/20 text-[#C1121F] border border-[#C1121F]/40 flex items-center gap-1.5">
              <RotateCw className="w-3 h-3 animate-spin" /> Interactive 3D Model
            </span>
          </div>

          <button
            onClick={() => setShowSpecModal(true)}
            className="pointer-events-auto p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#C1121F] text-gray-300 hover:text-white transition-colors"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* 3D Canvas */}
        <Canvas gl={{ antialias: true, alpha: true }}>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
          <ambientLight intensity={0.9} />
          <Environment preset="studio" />
          <directionalLight position={[4, 4, 4]} intensity={3} />
          <pointLight position={[-4, -4, -2]} intensity={4.5} color="#c1121f" />

          <ModelRenderer type={activeItem.modelType} />

          <OrbitControls
            enableZoom={true}
            maxDistance={8}
            minDistance={2.5}
            autoRotate={true}
            autoRotateSpeed={1.5}
          />
        </Canvas>

        {/* Bottom selector pills */}
        <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap gap-2 justify-center">
          {EQUIPMENT_LIST.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveItem(item)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                activeItem.id === item.id
                  ? "bg-[#C1121F] text-white shadow-lg shadow-[#C1121F]/30"
                  : "bg-zinc-900/80 text-zinc-400 border border-white/5 hover:border-white/20"
              }`}
            >
              {item.name.split(" ")[0]} {item.name.split(" ")[1]}
            </button>
          ))}
        </div>
      </div>

      {/* Equipment Specs Side Card (Right 5 Cols) */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="p-8 rounded-3xl bg-[#121216] border border-white/10 glass-card"
          >
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="w-4 h-4 text-[#C1121F]" />
              <span className="text-xs font-mono uppercase tracking-wider text-gray-400">
                {activeItem.category}
              </span>
            </div>

            <h3 className="text-2xl font-bold font-display text-white tracking-wide uppercase mb-3">
              {activeItem.name}
            </h3>

            <p className="text-sm text-gray-300 leading-relaxed mb-6">
              {activeItem.description}
            </p>

            {/* Spec Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs text-gray-400 font-mono">Max Load Capacity</div>
                <div className="text-sm font-bold text-white mt-1">{activeItem.specs.weightCapacity}</div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="text-xs text-gray-400 font-mono">Frame Material</div>
                <div className="text-sm font-bold text-white mt-1">{activeItem.specs.frameMaterial}</div>
              </div>
            </div>

            {/* Target Muscle Badges */}
            <div className="mb-6">
              <div className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                Primary Target Muscle Activation
              </div>
              <div className="flex flex-wrap gap-2">
                {activeItem.specs.targetMuscles.map((muscle, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg text-xs font-medium bg-[#C1121F]/15 text-[#C1121F] border border-[#C1121F]/30 flex items-center gap-1.5"
                  >
                    <Zap className="w-3 h-3" /> {muscle}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => setShowSpecModal(true)}
              className="w-full py-3.5 rounded-xl bg-[#C1121F] hover:bg-[#E5383B] text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-[#C1121F]/25 flex items-center justify-center gap-2 group"
            >
              <Info className="w-4 h-4" /> View Full Technical Specs
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full Specs Modal Dialog */}
      <AnimatePresence>
        {showSpecModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-xl p-8 rounded-3xl bg-[#121216] border border-white/15 shadow-2xl glass-card relative"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-xs font-mono uppercase text-[#C1121F]">Commercial Grade Spec Sheet</span>
                  <h3 className="text-2xl font-bold font-display text-white uppercase">{activeItem.name}</h3>
                </div>
                <button
                  onClick={() => setShowSpecModal(false)}
                  className="text-gray-400 hover:text-white p-2 rounded-lg bg-white/5"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 text-sm text-gray-300 mb-6">
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="font-mono text-gray-400">Dimensions:</span>
                  <span className="font-semibold text-white">{activeItem.specs.dimensions}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="font-mono text-gray-400">Weight Capacity:</span>
                  <span className="font-semibold text-white">{activeItem.specs.weightCapacity}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="font-mono text-gray-400">Structural Material:</span>
                  <span className="font-semibold text-white">{activeItem.specs.frameMaterial}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="font-mono text-gray-400">Warranty:</span>
                  <span className="font-semibold text-[#C1121F]">Lifetime Structural Frame Warranty</span>
                </div>
              </div>

              <button
                onClick={() => setShowSpecModal(false)}
                className="w-full py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-sm transition-colors"
              >
                Close Spec Sheet
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
