import React from 'react';
import { Bead } from '../types';
import { GripHorizontal, Info } from 'lucide-react';

interface BeadCardProps {
  bead: Bead;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, bead: Bead) => void;
  onClick: () => void;
}

const BeadCard: React.FC<BeadCardProps> = ({ bead, onDragStart, onClick }) => {
  return (
    <div
      className="group relative bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all duration-300 cursor-grab active:cursor-grabbing border border-transparent hover:border-beadify-orange/30"
      draggable
      onDragStart={(e) => onDragStart(e, bead)}
      onClick={onClick}
    >
      <div className="flex flex-col items-center">
        <div className="relative w-20 h-20 mb-3 rounded-full overflow-hidden shadow-inner bg-gray-50">
          <img 
            src={bead.imageUrl} 
            alt={bead.name} 
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          />
          {/* Subtle shine overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none" />
        </div>
        
        <h3 className="font-serif font-medium text-slate-800 text-center text-sm mb-1">{bead.name}</h3>
        <span className="text-xs text-slate-500 uppercase tracking-wide text-center">{bead.intention.split(' ')[0]}</span>
        <span className="mt-2 font-medium text-beadify-orangeDark">€{bead.price}</span>
      </div>

      {/* Hover action hint */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <GripHorizontal size={16} className="text-gray-400" />
      </div>
    </div>
  );
};

export default BeadCard;
