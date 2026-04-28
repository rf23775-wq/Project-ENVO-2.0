import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full flex flex-col items-center gap-4 pb-12 pt-12 border-t border-white/5 px-6">
      <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-[11px] font-medium tracking-widest uppercase">
        <span className="text-white/40">Created by</span>
        <span className="text-[#D4AF37]">AimGenz International</span>
        <span className="text-white/10 hidden sm:inline">|</span>
        <span className="text-white/40">Powered by</span>
        <span className="text-white/80">ENVO</span>
      </div>
      <div className="flex gap-6 opacity-30 text-[10px] tracking-wider uppercase">
        <span>Privacy Policy</span>
        <span>Terms of Service</span>
        <span>Help Center</span>
      </div>
    </footer>
  );
};
