import React, { useState, useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Float } from '@react-three/drei';
import * as THREE from 'three';
import { mockTelemetry } from '../../services/mockTelemetry';
import { PlantTelemetry } from '../../types/telemetry';
import {
  Layers,
  RotateCw,
  Eye,
  Camera,
  Maximize2,
  Info,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

// Equipment 1: Primary Sludge Thickener (Clarifier)
const ThickenerModel = ({ torque, onClick }: { torque: number; onClick: () => void }) => {
  const rakeRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (rakeRef.current) {
      rakeRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group position={[-5, 0, 0]} onClick={onClick}>
      {/* Cylindrical Base Tank */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[2.5, 2.5, 2.4, 32, 1, true]} />
        <meshStandardMaterial color="#1E293B" metalness={0.8} roughness={0.3} side={THREE.DoubleSide} />
      </mesh>
      {/* Conical Sludge Bottom */}
      <mesh position={[0, -0.6, 0]}>
        <coneGeometry args={[2.5, 1.2, 32, 1, true]} />
        <meshStandardMaterial color="#0F172A" metalness={0.7} roughness={0.4} side={THREE.DoubleSide} />
      </mesh>
      {/* Water / Slurry Surface */}
      <mesh position={[0, 2.0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.45, 32]} />
        <meshStandardMaterial color="#0D9488" transparent opacity={0.65} roughness={0.1} metalness={0.5} />
      </mesh>
      {/* Central Bridge & Drive Motor */}
      <mesh position={[0, 2.6, 0]}>
        <boxGeometry args={[5.2, 0.2, 0.6]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 3.0, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.6, 16]} />
        <meshStandardMaterial color="#06B6D4" metalness={0.6} roughness={0.2} />
      </mesh>
      {/* Rotating Rake Arm */}
      <group ref={rakeRef} position={[0, 1.5, 0]}>
        <mesh position={[0, -1.0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 2.0, 8]} />
          <meshStandardMaterial color="#64748B" />
        </mesh>
        <mesh position={[0, -1.8, 0]}>
          <boxGeometry args={[4.4, 0.15, 0.2]} />
          <meshStandardMaterial color="#64748B" />
        </mesh>
      </group>

      {/* Floating Hotspot Tag */}
      <Html position={[0, 3.6, 0]} center distanceFactor={12}>
        <div className="bg-industrial-950/90 border border-telemetry-cyan/60 px-2 py-1 rounded text-[10px] font-mono text-telemetry-cyan whitespace-nowrap shadow-glow-cyan pointer-events-none">
          Lamella Clarifier ({torque}% Torque)
        </div>
      </Html>
    </group>
  );
};

// Equipment 2: Belt Filter Press
const BeltFilterPressModel = ({ pressure, onClick }: { pressure: number; onClick: () => void }) => {
  const roller1Ref = useRef<THREE.Mesh>(null);
  const roller2Ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (roller1Ref.current) roller1Ref.current.rotation.x += delta * 2;
    if (roller2Ref.current) roller2Ref.current.rotation.x += delta * 2;
  });

  return (
    <group position={[1.5, 0, 0]} onClick={onClick}>
      {/* Structural Chassis */}
      <mesh position={[0, 1.0, 0]}>
        <boxGeometry args={[4.2, 2.0, 2.2]} />
        <meshStandardMaterial color="#0B1326" wireframe={true} />
      </mesh>
      {/* Lower Belt Plate */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[3.8, 0.2, 1.8]} />
        <meshStandardMaterial color="#1E293B" metalness={0.8} />
      </mesh>
      {/* Tensioning Roller Drums */}
      <mesh ref={roller1Ref} position={[-1.2, 1.2, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.4, 0.4, 1.6, 24]} />
        <meshStandardMaterial color="#14B8A6" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh ref={roller2Ref} position={[1.2, 1.2, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.4, 0.4, 1.6, 24]} />
        <meshStandardMaterial color="#14B8A6" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Dewatering Belt Fabric */}
      <mesh position={[0, 1.45, 0]}>
        <boxGeometry args={[2.8, 0.08, 1.5]} />
        <meshStandardMaterial color="#0F172A" roughness={0.9} />
      </mesh>

      {/* Discharge Chute with Cake */}
      <mesh position={[2.1, 0.4, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <boxGeometry args={[0.8, 0.1, 1.4]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      {/* Sludge Cake on Chute */}
      <mesh position={[2.2, 0.5, 0]}>
        <boxGeometry args={[0.4, 0.15, 1.2]} />
        <meshStandardMaterial color="#451A03" roughness={0.9} />
      </mesh>

      {/* Floating Hotspot Tag */}
      <Html position={[0, 2.6, 0]} center distanceFactor={12}>
        <div className="bg-industrial-950/90 border border-teal-400/60 px-2 py-1 rounded text-[10px] font-mono text-telemetry-teal whitespace-nowrap shadow-glow-teal pointer-events-none">
          Belt Filter Press ({pressure} bar)
        </div>
      </Html>
    </group>
  );
};

// Equipment 3: High-G Decanter Centrifuge
const DecanterCentrifugeModel = ({ rpm, onClick }: { rpm: number; onClick: () => void }) => {
  return (
    <group position={[6.5, 0, -1]} onClick={onClick}>
      {/* Heavy Base Pedestal */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[3.2, 1.0, 1.4]} />
        <meshStandardMaterial color="#1E293B" metalness={0.9} />
      </mesh>
      {/* Rotating Cylindrical Bowl Housing */}
      <mesh position={[0, 1.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.6, 0.6, 2.6, 32]} />
        <meshStandardMaterial color="#0284C7" metalness={0.7} roughness={0.2} />
      </mesh>
      {/* Electric Drive Motor */}
      <mesh position={[-1.6, 1.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.45, 0.45, 0.8, 16]} />
        <meshStandardMaterial color="#0F172A" metalness={0.5} />
      </mesh>

      {/* Floating Hotspot Tag */}
      <Html position={[0, 2.3, 0]} center distanceFactor={12}>
        <div className="bg-industrial-950/90 border border-sky-400/60 px-2 py-1 rounded text-[10px] font-mono text-sky-400 whitespace-nowrap pointer-events-none">
          Centrifuge ({rpm} RPM)
        </div>
      </Html>
    </group>
  );
};

// Factory Floor Base Grid
const FactoryFloor = () => {
  return (
    <group position={[0, -0.05, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 20]} />
        <meshStandardMaterial color="#070C16" roughness={0.8} />
      </mesh>
      <gridHelper args={[30, 30, '#172342', '#0F1A34']} position={[0, 0.01, 0]} />
    </group>
  );
};

export const DigitalTwinModule: React.FC = () => {
  const [telemetry, setTelemetry] = useState<PlantTelemetry>(mockTelemetry.getCurrentTelemetry());
  const [selectedEquipment, setSelectedEquipment] = useState<string>('Belt Filter Press #1');
  const [cameraView, setCameraView] = useState<'isometric' | 'dewatering' | 'clarifier'>('isometric');

  React.useEffect(() => {
    return mockTelemetry.subscribe(setTelemetry);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-industrial-900 p-4 rounded-xl border border-industrial-800">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-bold tracking-tight text-white">
              3D Digital Twin — Dewatering Train
            </h1>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-teal-500/15 text-telemetry-teal border border-teal-500/30">
              Interactive WebGL
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time mechanical visualization of clarifiers, belt press tensioning, and centrifuge separation.
          </p>
        </div>

        {/* Camera Views Preset */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setCameraView('isometric')}
            className={`px-3 py-1.5 rounded text-xs font-mono border transition-all ${
              cameraView === 'isometric'
                ? 'bg-telemetry-cyan/20 border-telemetry-cyan text-telemetry-cyan'
                : 'bg-industrial-850 border-industrial-700 text-slate-300'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setCameraView('dewatering')}
            className={`px-3 py-1.5 rounded text-xs font-mono border transition-all ${
              cameraView === 'dewatering'
                ? 'bg-telemetry-cyan/20 border-telemetry-cyan text-telemetry-cyan'
                : 'bg-industrial-850 border-industrial-700 text-slate-300'
            }`}
          >
            Filter Press
          </button>
          <button
            onClick={() => setCameraView('clarifier')}
            className={`px-3 py-1.5 rounded text-xs font-mono border transition-all ${
              cameraView === 'clarifier'
                ? 'bg-telemetry-cyan/20 border-telemetry-cyan text-telemetry-cyan'
                : 'bg-industrial-850 border-industrial-700 text-slate-300'
            }`}
          >
            Clarifier
          </button>
        </div>
      </div>

      {/* 3D Canvas Container */}
      <div className="relative h-[520px] w-full rounded-xl overflow-hidden border border-industrial-800 bg-industrial-950 shadow-2xl">
        <Canvas camera={{ position: [0, 8, 14], fov: 45 }}>
          <ambientLight intensity={0.7} />
          <pointLight position={[10, 15, 10]} intensity={1.2} color="#22D3EE" />
          <pointLight position={[-10, 10, -10]} intensity={0.8} color="#14B8A6" />
          <directionalLight position={[0, 10, 5]} intensity={0.5} />

          <Suspense fallback={null}>
            <FactoryFloor />
            <ThickenerModel
              torque={telemetry.thickenerTorquePercent}
              onClick={() => setSelectedEquipment('Primary Lamella Clarifier')}
            />
            <BeltFilterPressModel
              pressure={telemetry.beltPressPressureBar}
              onClick={() => setSelectedEquipment('Belt Filter Press #1')}
            />
            <DecanterCentrifugeModel
              rpm={telemetry.centrifugeSpeedRpm}
              onClick={() => setSelectedEquipment('Decanter Centrifuge Unit')}
            />
          </Suspense>

          <OrbitControls
            enableDamping
            dampingFactor={0.05}
            maxPolarAngle={Math.PI / 2.05}
            minDistance={4}
            maxDistance={25}
          />
        </Canvas>

        {/* HUD Overlay Info Box */}
        <div className="absolute bottom-4 left-4 p-3 bg-industrial-900/90 backdrop-blur-md rounded-lg border border-industrial-700 text-xs font-mono text-slate-300 max-w-sm pointer-events-auto">
          <div className="flex items-center justify-between mb-1">
            <span className="text-telemetry-cyan font-bold uppercase">{selectedEquipment}</span>
            <span className="text-[10px] text-emerald-400">STATUS: RUNNING</span>
          </div>
          <div className="text-[11px] text-slate-400 space-y-0.5">
            <div>Live Belt Pressure: <span className="text-white">{telemetry.beltPressPressureBar} bar</span></div>
            <div>Cake Moisture: <span className="text-telemetry-teal">{telemetry.cakeMoisturePercent}%</span></div>
            <div>Centrifuge Speed: <span className="text-white">{telemetry.centrifugeSpeedRpm} RPM</span></div>
          </div>
          <div className="mt-2 text-[10px] text-slate-500 italic">
            Tip: Click on 3D equipment models or drag to rotate camera view.
          </div>
        </div>

        {/* Simulated Telemetry Provenance Watermark */}
        <div className="absolute top-4 right-4 bg-industrial-900/80 px-2.5 py-1 rounded border border-industrial-700 text-[10px] font-mono text-amber-400">
          [SIMULATED 3D TWIN STREAM]
        </div>
      </div>
    </div>
  );
};
