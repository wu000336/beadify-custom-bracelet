import React from 'react';
import { Bead } from '../types';
import { BRACELET_SIZE } from '../constants';
import { X, RefreshCw } from 'lucide-react';

interface BraceletCanvasProps {
  bracelet: (Bead | null)[];
  onDropBead: (e: React.DragEvent<HTMLDivElement>, index: number) => void;
  onRemoveBead: (index: number) => void;
  onDragStartExisting: (e: React.DragEvent<HTMLDivElement>, index: number) => void;
}

const BraceletCanvas: React.FC<BraceletCanvasProps> = ({ 
  bracelet, 
  onDropBead, 
  onRemoveBead,
  onDragStartExisting
}) => {
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); // Necessary to allow dropping
    e.dataTransfer.dropEffect = 'move';
  };

  return (
    <div className="relative w-full h-64 bg-white/50 backdrop-blur-sm rounded-3xl border border-white shadow-xl flex items-center justify-center overflow-hidden">
      {/* Background texture dots */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#2E2B29 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>

      {/* The Chain Line */}
      <div className="absolute w-[90%] h-1 bg-gradient-to-r from-gray-300 via-gray-400 to-gray-300 rounded-full shadow-sm z-0"></div>
      
      {/* Clasps */}
      <div className="absolute left-[2%] text-gray-400 font-serif text-xs flex items-center gap-1">
        <span className="w-4 h-4 border-2 border-gray-400 rounded-full inline-block"></span>
        <span className="italic">Clasp</span>
      </div>
      <div className="absolute right-[2%] text-gray-400 font-serif text-xs flex items-center gap-1">
        <span className="italic">Ring</span>
        <span className="w-4 h-4 border-2 border-gray-400 rounded-full inline-block"></span>
      </div>

      {/* Slots */}
      <div className="relative z-10 flex gap-2 md:gap-4 lg:gap-6 px-12 overflow-x-auto hide-scrollbar max-w-full items-center justify-start md:justify-center">
        {Array.from({ length: BRACELET_SIZE }).map((_, index) => {
          const bead = bracelet[index];
          
          return (
            <div
              key={index}
              className={`
                relative flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full 
                flex items-center justify-center transition-all duration-300
                ${bead ? 'hover:scale-110 z-20' : 'bg-gray-100/50 border-2 border-dashed border-gray-300 hover:border-beadify-orange'}
              `}
              onDragOver={handleDragOver}
              onDrop={(e) => onDropBead(e, index)}
            >
              {bead ? (
                <div 
                  className="relative w-full h-full group"
                  draggable
                  onDragStart={(e) => onDragStartExisting(e, index)}
                >
                  <img 
                    src={bead.imageUrl} 
                    alt={bead.name} 
                    className="w-full h-full rounded-full object-cover shadow-md"
                  />
                  {/* Remove Button on Hover */}
                  <button
                    onClick={() => onRemoveBead(index)}
                    className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
                    title="Remove bead"
                  >
                    <X size={12} className="text-red-500" />
                  </button>
                  
                  {/* Tooltip on Hover */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-32 bg-beadify-charcoal text-white text-xs p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 text-center">
                    <p className="font-semibold">{bead.name}</p>
                    <p className="font-light text-[10px] opacity-80">{bead.intention}</p>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-beadify-charcoal"></div>
                  </div>
                </div>
              ) : (
                <span className="text-gray-300 text-xs select-none pointer-events-none">+</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BraceletCanvas;
