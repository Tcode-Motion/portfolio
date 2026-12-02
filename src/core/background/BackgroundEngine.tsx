import React from 'react';

export const BackgroundEngine: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none bg-[#0a0a0c]">
      {/* Cobalt & warm-bone split-complementary ambient wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 75% 45% at 75% 0%, rgba(69, 92, 233, 0.085) 0%, rgba(69, 92, 233, 0.02) 45%, transparent 75%),
            radial-gradient(ellipse 55% 40% at 15% 95%, rgba(228, 222, 211, 0.035) 0%, transparent 65%)
          `,
        }}
      />

      {/* Soft edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(10,10,12,0.75) 100%)',
        }}
      />
    </div>
  );
};
