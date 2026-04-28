import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="w-full flex justify-center py-12">
      <div className="flex flex-col items-center gap-1">
        <h1 className="text-5xl font-black tracking-tighter text-[#D4AF37] select-none">
          B.O.S
        </h1>
        <p className="text-[10px] tracking-[0.4em] uppercase text-white/50 font-medium">
          Blueprint of Success
        </p>
      </div>
    </header>
  );
};
