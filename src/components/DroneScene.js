// frontend/src/components/DroneScene.js
import React, { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useSpring, a } from "@react-spring/three";

// ✅ Child component that can safely use hooks
function AnimatedDrone({ target }) {
  const startPos = useMemo(
    () => ({
      x: (Math.random() - 0.5) * 200,
      y: (Math.random() - 0.5) * 200,
      z: (Math.random() - 0.5) * 200,
    }),
    []
  );

  const { x, y, z } = useSpring({
    from: startPos,
    to: { x: target.x, y: target.y, z: target.z },
    config: { mass: 1, tension: 120, friction: 15 },
  });

  return (
    <a.mesh position-x={x} position-y={y} position-z={z}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshStandardMaterial emissive="#00ffff" emissiveIntensity={1.5} />
    </a.mesh>
  );
}

function DroneScene({ formationData }) {
  // Convert backend coords [[x,y,z], ...] into objects {x,y,z}
  const drones = useMemo(
    () => (formationData.coords || []).map(([x, y, z]) => ({ x, y, z })),
    [formationData]
  );

  return (
    <Canvas style={{ height: "100vh", background: "#000" }}>
      <PerspectiveCamera makeDefault position={[0, 0, 150]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[50, 50, 50]} />
      <OrbitControls />

      {/* Render animated drones */}
      {drones.map((drone, i) => (
        <AnimatedDrone key={i} target={drone} />
      ))}
    </Canvas>
  );
}

export default DroneScene;
