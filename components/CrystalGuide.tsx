import React from 'react';
import { BEADS_DATA } from '../constants';

const CrystalGuide: React.FC = () => {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-beadify-charcoal mb-4">Gemstone Guide</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Discover the ancient meanings and modern associations of our ethically sourced stones.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {BEADS_DATA.map(bead => (
            <div key={bead.id} className="flex gap-4 items-start p-4 hover:bg-beadify-beige/30 rounded-2xl transition-colors">
              <img src={bead.imageUrl} alt={bead.name} className="w-16 h-16 rounded-full object-cover shadow-sm flex-shrink-0" />
              <div>
                <h3 className="font-serif text-lg text-beadify-charcoal">{bead.name}</h3>
                <span className="text-xs font-semibold text-beadify-orangeDark uppercase tracking-wider block mb-1">{bead.intention.split(' ')[0]}</span>
                <p className="text-sm text-gray-500 leading-relaxed mb-2">{bead.description}</p>
                {bead.chakra && <span className="inline-block bg-gray-100 text-gray-600 text-[10px] px-2 py-1 rounded-full">Chakra: {bead.chakra}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CrystalGuide;
