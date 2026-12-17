import React, { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { PlanetaryGlobe } from '@/modules/hero/PlanetaryGlobe';

// Exact original globe restored (same component, colors, position, opacity,
// camera and dpr as before removal). Only invisible perf wrappers added:
// mount after idle so first paint stays fast, pause rendering when tab hidden.
export const GlobalPlanetaryCanvas: React.FC = () => {
  const [canRender, setCanRender] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const ric = (window as any).requestIdleCallback as
      | ((cb: () => void, o?: object) => number)
      | undefined;
    const id = ric
      ? ric(() => setCanRender(true), { timeout: 1200 })
      : window.setTimeout(() => setCanRender(true), 600);
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      if (ric && (window as any).cancelIdleCallback) {
        (window as any).cancelIdleCallback(id);
      } else {
        clearTimeout(id as number);
      }
      document.removeEventListener('visibilitychange', onVis);
    };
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
        frameloop={visible ? 'always' : 'never'}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: 'default',
          preserveDrawingBuffer: false,
        }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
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
