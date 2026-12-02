import React from 'react';

export const BackgroundEngine: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none bg-[#08090d]">
      {/* Refined editorial atmospheric gradients */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 70% 50% at 80% 10%, rgba(56, 189, 248, 0.08) 0%, rgba(99, 102, 241, 0.03) 45%, transparent 75%),
            radial-gradient(ellipse 60% 50% at 15% 85%, rgba(16, 185, 129, 0.06) 0%, rgba(56, 189, 248, 0.02) 45%, transparent 70%),
            radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.025) 0%, transparent 55%)
          `,
        }}
      />

      {/* Fine architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Soft edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(8,9,13,0.75) 100%)',
        }}
      />
    </div>
  );
};
