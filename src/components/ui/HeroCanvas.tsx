"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Stars } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "@/lib/hooks";

function ComplexGeometry() {
  const groupRef = useRef<THREE.Group>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* Outer glowing wireframe */}
        <mesh ref={wireframeRef} scale={[1.8, 1.8, 1.8]}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial 
            color="#6366F1"
            wireframe={true}
            transparent={true}
            opacity={0.4}
            emissive="#6366F1"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Inner liquid core */}
        <Sphere args={[1, 64, 64]} scale={[1.2, 1.2, 1.2]}>
          <MeshDistortMaterial 
            color="#06B6D4" 
            distort={0.4} 
            speed={2} 
            roughness={0.2}
            metalness={0.8}
            envMapIntensity={1}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </Sphere>
      </Float>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
      <directionalLight position={[-10, -10, -5]} intensity={1} color="#6366F1" />
      <ComplexGeometry />
      <Stars radius={50} depth={50} count={300} factor={4} saturation={1} fade speed={1} />
    </>
  );
}

export function HeroCanvas() {
  const shouldReduceMotion = useReducedMotion();

  // We explicitly return null if animations are globally disabled by the user's OS
  if (shouldReduceMotion) return null;

  return (
    <div className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing z-20">
      <Canvas 
        camera={{ position: [0, 0, 6], fov: 45 }} 
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 2]} // Optimize pixel ratio
      >
        <Scene />
      </Canvas>
    </div>
  );
}
