import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface ActionCardProps {
  title: string;
  icon: LucideIcon;
  soon?: boolean;
  onClick: () => void;
}

export const ActionCard: React.FC<ActionCardProps> = ({ title, icon: Icon, soon, onClick }) => {
  return (
    <motion.button
      whileHover={soon ? {} : { scale: 1.02 }}
      whileTap={soon ? {} : { scale: 0.98 }}
      onClick={soon ? undefined : onClick}
      className={`group relative flex flex-col items-start p-8 text-left transition-all duration-300
        ${soon 
          ? 'bg-[#0a0a0a] border border-white/5 rounded-2xl opacity-50 cursor-not-allowed' 
          : 'action-card'}`}
    >
      {soon && (
        <div className="absolute top-4 right-4 bg-white/10 px-2 py-1 rounded text-[9px] uppercase tracking-widest text-white/80">
          Soon
        </div>
      )}

      <div className={`icon-container mb-6 group-hover:scale-110 ${soon ? 'bg-white/5 border-white/10 opacity-50' : ''}`}>
        <Icon size={24} strokeWidth={soon ? 1.5 : 2} className={soon ? 'stroke-white' : ''} />
      </div>
      
      <h3 className={`text-xl font-semibold mb-2 transition-colors duration-300
        ${soon ? 'text-white/60' : 'text-white'}`}>
        {title}
      </h3>
      
      <p className={`text-sm leading-relaxed
        ${soon ? 'text-white/20' : 'text-white/40'}`}>
        {title === 'Gawan mo ako ng Caption' && 'Taglish, emotional, at Facebook-ready na captions para sa posts mo.'}
        {title === 'Gawan mo ako ng Image' && 'Cinematic at realistic na marketing images gamit ang AI.'}
        {title === 'Gawan mo ako ng Video' && 'AI-generated video scripts and visual storyboard sequences.'}
        {title === 'Gawan mo ako ng Ads' && 'High-converting Facebook and TikTok ad copy strategies.'}
      </p>
    </motion.button>
  );
};
