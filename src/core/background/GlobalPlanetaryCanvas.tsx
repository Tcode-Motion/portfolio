import React, { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { PlanetaryGlobe } from '@/modules/hero/PlanetaryGlobe';

export const GlobalPlanetaryCanvas: React.FC = () => {
  const [canRender, setCanRender] = useState(true);

  useEffect(() => {
    // Check if user explicitly asked for reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCanRender(false);
    }
  }, []);

  if (!canRender) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[1] overflow-hidden select-none"
      style={{ opacity: 0.85 }}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 44 }}
        dpr={1}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: 'default',
          preserveDrawingBuffer: false,
        }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          // Crucial: prevent browser from permanently abandoning context on transient driver hiccups
          dom.addEventListener(
            'webglcontextlost',
            (event) => {
              event.preventDefault();
            },
            false
          );
        }}
        style={{ background: 'transparent', pointerEvents: 'none', width: '100%', height: '100%' }}
      >
        <PlanetaryGlobe />
      </Canvas>

    </div>
  );
};
