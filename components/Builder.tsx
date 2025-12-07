import React, { useState, useEffect, useCallback } from 'react';
import { Bead, Intention, BeadColor, DraggedItem } from '../types';
import { BEADS_DATA, BRACELET_SIZE, RECIPES } from '../constants';
import BraceletCanvas from './BraceletCanvas';
import BeadCard from './BeadCard';
import { Undo2, Redo2, RotateCcw, Save, ShoppingBag, Eye, Wand2, Palette } from 'lucide-react';

const Builder: React.FC = () => {
  // State
  const [bracelet, setBracelet] = useState<(Bead | null)[]>(Array(BRACELET_SIZE).fill(null));
  const [history, setHistory] = useState<(Bead | null)[][]>([Array(BRACELET_SIZE).fill(null)]);
  const [historyIndex, setHistoryIndex] = useState(0);
  
  // Filters
  const [activeIntention, setActiveIntention] = useState<string>('All');
  const [activeColor, setActiveColor] = useState<string>('All');
  const [showInspiration, setShowInspiration] = useState(false);
  const [showColorRules, setShowColorRules] = useState(false);

  // Drag State
  const [draggedItem, setDraggedItem] = useState<DraggedItem | null>(null);

  // Derived state
  const totalPrice = bracelet.reduce((sum, bead) => sum + (bead?.price || 0), 0);
  const filledSlots = bracelet.filter(b => b !== null).length;
  
  const uniqueIntentions = Array.from(new Set(bracelet.filter(b => b).map(b => b!.intention.split(' ')[0])));
  
  // Filter logic
  const filteredBeads = BEADS_DATA.filter(bead => {
    const intentionMatch = activeIntention === 'All' || bead.intention === activeIntention;
    const colorMatch = activeColor === 'All' || bead.colorCategory === activeColor;
    return intentionMatch && colorMatch;
  });

  // --- Actions ---

  const addToHistory = (newBracelet: (Bead | null)[]) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newBracelet);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setBracelet(newBracelet);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setBracelet(history[historyIndex - 1]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setBracelet(history[historyIndex + 1]);
    }
  };

  const handleReset = () => {
    addToHistory(Array(BRACELET_SIZE).fill(null));
  };

  const loadRecipe = (recipeId: string) => {
    const recipe = RECIPES.find(r => r.id === recipeId);
    if (!recipe) return;

    const newBracelet = Array(BRACELET_SIZE).fill(null);
    recipe.beadIds.forEach((id, index) => {
      if (index < BRACELET_SIZE) {
        const bead = BEADS_DATA.find(b => b.id === id);
        if (bead) newBracelet[index] = bead;
      }
    });
    addToHistory(newBracelet);
    setShowInspiration(false);
  };

  // --- Drag & Drop Handlers ---

  const handleDragStartNew = (e: React.DragEvent, bead: Bead) => {
    setDraggedItem({ type: 'NEW_BEAD', bead });
    e.dataTransfer.setData('application/json', JSON.stringify({ type: 'NEW_BEAD', beadId: bead.id }));
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDragStartExisting = (e: React.DragEvent, index: number) => {
    const bead = bracelet[index];
    if (!bead) return;
    setDraggedItem({ type: 'EXISTING_BEAD', bead, index });
    e.dataTransfer.setData('application/json', JSON.stringify({ type: 'EXISTING_BEAD', index }));
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (!draggedItem) return;

    const newBracelet = [...bracelet];

    if (draggedItem.type === 'NEW_BEAD' && draggedItem.bead) {
      // Placing new bead
      newBracelet[dropIndex] = draggedItem.bead;
    } else if (draggedItem.type === 'EXISTING_BEAD' && typeof draggedItem.index === 'number') {
      // Moving existing bead
      const sourceIndex = draggedItem.index;
      const beadToMove = newBracelet[sourceIndex];
      // Swap or move
      newBracelet[sourceIndex] = newBracelet[dropIndex]; // Swap logic could be here, but let's just move/replace for simplicity
      newBracelet[dropIndex] = beadToMove!; 
    }

    addToHistory(newBracelet);
    setDraggedItem(null);
  };

  const removeBead = (index: number) => {
    const newBracelet = [...bracelet];
    newBracelet[index] = null;
    addToHistory(newBracelet);
  };

  // --- Render ---

  return (
    <section id="builder" className="py-16 md:py-24 px-4 max-w-7xl mx-auto min-h-screen">
      <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100 relative">
        
        {/* Top Bar inside Builder */}
        <div className="p-6 md:p-10 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h2 className="font-serif text-3xl text-beadify-charcoal mb-2">Design Your Symbol</h2>
            <p className="text-gray-500 text-sm">Drag and drop beads onto the chain.</p>
          </div>
          <div className="flex items-center gap-4 bg-beadify-beige/50 px-6 py-3 rounded-full">
            <div className="text-right">
              <span className="block text-xs text-gray-500 uppercase tracking-widest">Investment</span>
              <span className="block font-serif text-xl text-beadify-charcoal">€{totalPrice}</span>
            </div>
            <div className="w-px h-8 bg-gray-300"></div>
            <div className="text-left">
               <span className="block text-xs text-gray-500 uppercase tracking-widest">Energy</span>
               <span className="block text-sm font-medium text-beadify-orangeDark">
                 {uniqueIntentions.length > 0 ? uniqueIntentions.join(' · ') : 'Empty'}
               </span>
            </div>
          </div>
        </div>

        {/* Builder Content Area */}
        <div className="flex flex-col lg:flex-row min-h-[600px]">
          
          {/* LEFT: Bead Selector */}
          <div className="lg:w-1/3 bg-gray-50/50 p-6 border-r border-gray-100 flex flex-col gap-6">
            
            {/* Filters */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-gray-700">Select Beads</h3>
                <button 
                  onClick={() => setShowInspiration(!showInspiration)}
                  className="text-xs font-medium text-beadify-orangeDark hover:text-orange-600 flex items-center gap-1"
                >
                  <Wand2 size={14} /> Inspiration
                </button>
              </div>
              
              {/* Intention Pills */}
              <div className="flex flex-wrap gap-2">
                {['All', ...Object.values(Intention)].map(i => (
                  <button
                    key={i}
                    onClick={() => setActiveIntention(i)}
                    className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                      activeIntention === i 
                        ? 'bg-beadify-charcoal text-white border-beadify-charcoal' 
                        : 'bg-white text-gray-600 border-gray-200 hover:border-beadify-orange'
                    }`}
                  >
                    {i === 'All' ? 'All Intentions' : i.split(' ')[0]}
                  </button>
                ))}
              </div>

              {/* Color Dropdown (Simplified as Select) */}
              <select 
                value={activeColor}
                onChange={(e) => setActiveColor(e.target.value)}
                className="w-full p-2 rounded-lg border border-gray-200 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-beadify-orange/50"
              >
                <option value="All">All Colors</option>
                {Object.values(BeadColor).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Grid */}
            <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-2 gap-4 auto-rows-min content-start max-h-[500px] hide-scrollbar">
              {filteredBeads.map(bead => (
                <BeadCard 
                  key={bead.id} 
                  bead={bead} 
                  onDragStart={handleDragStartNew}
                  onClick={() => {/* Maybe show detail modal */}}
                />
              ))}
            </div>
          </div>

          {/* RIGHT: Canvas & Actions */}
          <div className="flex-1 bg-white p-6 md:p-10 flex flex-col justify-between relative">
            
            {/* Inspiration Panel Overlay */}
            {showInspiration && (
              <div className="absolute top-4 right-4 z-30 w-72 bg-white rounded-2xl shadow-xl border border-orange-100 p-4 animate-in fade-in slide-in-from-top-4">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-serif font-medium text-lg">Recipes</h4>
                  <button onClick={() => setShowInspiration(false)}><X size={16} /></button>
                </div>
                <div className="space-y-3">
                  {RECIPES.map(recipe => (
                    <div key={recipe.id} className="p-3 bg-beadify-beige rounded-xl hover:bg-orange-50 transition-colors cursor-pointer group" onClick={() => loadRecipe(recipe.id)}>
                      <div className="flex justify-between items-start">
                        <span className="font-medium text-sm text-gray-800">{recipe.name}</span>
                        <span className="text-[10px] uppercase bg-white px-2 py-0.5 rounded text-gray-500">{recipe.intention}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{recipe.description}</p>
                      <button className="text-xs font-medium text-beadify-orangeDark mt-2 opacity-0 group-hover:opacity-100 transition-opacity">Apply Layout →</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Canvas Area */}
            <div className="flex-1 flex flex-col items-center justify-center min-h-[300px]">
              <BraceletCanvas 
                bracelet={bracelet}
                onDropBead={handleDrop}
                onRemoveBead={removeBead}
                onDragStartExisting={handleDragStartExisting}
              />
              
              {/* Color Tips */}
              <div className="mt-8 text-center transition-all duration-500">
                <button 
                  onClick={() => setShowColorRules(!showColorRules)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-gray-400 hover:text-beadify-orangeDark mb-2"
                >
                  <Palette size={14} /> Color Harmony Analysis {showColorRules ? '(ON)' : '(OFF)'}
                </button>
                {showColorRules && (
                  <p className="text-sm text-gray-500 animate-in fade-in">
                    Tip: Try balancing the warm {activeColor !== 'All' ? activeColor : 'tones'} with a contrasting {activeColor === 'Red' ? 'Blue' : 'Neutral'} stone for visual harmony.
                  </p>
                )}
              </div>
            </div>

            {/* Action Bar */}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <div className="flex items-center bg-gray-50 rounded-full p-1 border border-gray-100">
                <button 
                  onClick={handleUndo} 
                  disabled={historyIndex === 0}
                  className="p-3 rounded-full hover:bg-white hover:shadow-sm disabled:opacity-30 disabled:hover:bg-transparent transition-all" 
                  title="Undo"
                >
                  <Undo2 size={18} />
                </button>
                <button 
                  onClick={handleRedo} 
                  disabled={historyIndex === history.length - 1}
                  className="p-3 rounded-full hover:bg-white hover:shadow-sm disabled:opacity-30 disabled:hover:bg-transparent transition-all" 
                  title="Redo"
                >
                  <Redo2 size={18} />
                </button>
                <div className="w-px h-6 bg-gray-200 mx-1"></div>
                <button 
                  onClick={handleReset}
                  className="p-3 rounded-full hover:bg-white hover:shadow-sm text-red-400 hover:text-red-500 transition-all" 
                  title="Reset"
                >
                  <RotateCcw size={18} />
                </button>
              </div>

              <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-full hover:border-beadify-orange hover:text-beadify-orangeDark transition-colors text-sm font-medium shadow-sm">
                <Eye size={18} /> Preview
              </button>
              
              <button className="flex items-center gap-2 px-6 py-3 bg-beadify-charcoal text-white rounded-full hover:bg-black transition-all hover:shadow-lg hover:shadow-orange-200 transform hover:-translate-y-0.5 text-sm font-medium">
                <ShoppingBag size={18} /> Add to Cart — €{totalPrice}
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

// Helper for X icon
const X = ({size = 24, className = ""}: {size?: number, className?: string}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18"/><path d="m6 6 18 18"/></svg>
);

export default Builder;
