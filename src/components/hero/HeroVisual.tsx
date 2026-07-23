"use client";

import { Canvas } from "@react-three/fiber";
import { Scene } from "./three/Scene";

export const HeroVisual = () => {
  return (
    <div className="relative h-150 w-full">
      <Canvas
        camera={{
          position: [0, 0, 8],
          fov: 45,
        }}
      >
      <Scene/>
      </Canvas>
    </div>
  );
};