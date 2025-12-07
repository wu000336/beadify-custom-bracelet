import React, { useState, useEffect } from 'react';
import Builder from './components/Builder';
import CrystalGuide from './components/CrystalGuide';
import { ShoppingBag, Menu, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToBuilder = () => {
    const builder = document.getElementById('builder');
    builder?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-sans text-beadify-charcoal antialiased overflow-x-hidden">
      
      {/* Announcement Bar */}
      <div className="bg-beadify-charcoal text-white text-xs text-center py-2 tracking-wide">
        Free shipping on orders over $99 – Craft your energy today.
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="font-serif text-2xl font-bold tracking-tight">Beadify</div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#" className="hover:text-beadify-orangeDark transition-colors">Home</a>
            <button onClick={scrollToBuilder} className="hover:text-beadify-orangeDark transition-colors">Create Bracelet</button>
            <a href="#guide" className="hover:text-beadify-orangeDark transition-colors">Crystal Guide</a>
            <a href="#" className="hover:text-beadify-orangeDark transition-colors">About</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ShoppingBag size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-beadify-orangeDark rounded-full"></span>
            </button>
            <button className="md:hidden p-2">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Warm Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFF6EE] via-[#F7C68F]/20 to-[#F39E5A]/10 z-0"></div>
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-beadify-orange/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-100/30 rounded-full blur-[80px] pointer-events-none"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-white border border-orange-100 text-beadify-orangeDark text-xs font-semibold tracking-widest uppercase mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Mid-Season Collection
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-beadify-charcoal mb-6 leading-tight animate-in fade-in slide-in-from-bottom-8 duration-1000">
            Craft Your <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-beadify-orangeDark to-orange-400 italic pr-2">Energy</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
            Empowering you to design your own energetic symbol. Select authentic crystals resonating with your intentions to create a talisman unique to your journey.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
            <button 
              onClick={scrollToBuilder}
              className="px-8 py-4 bg-beadify-charcoal text-white rounded-full font-medium hover:bg-black hover:shadow-lg hover:shadow-orange-200 transition-all transform hover:-translate-y-1 flex items-center gap-2"
            >
              Start Designing <ArrowRight size={16} />
            </button>
            <button className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-full font-medium hover:border-beadify-orange transition-all">
              Browse Collections
            </button>
          </div>
        </div>
      </header>

      {/* Main Builder Section */}
      <Builder />

      {/* Crystal Guide Section */}
      <div id="guide">
        <CrystalGuide />
      </div>

      {/* Story Section */}
      <section className="py-24 bg-beadify-beige relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-serif text-4xl mb-6">Our Story</h2>
          <div className="w-16 h-1 bg-beadify-orange mx-auto mb-8 rounded-full"></div>
          <p className="text-lg text-gray-700 leading-loose mb-6">
            Beadify was born from a simple belief: jewelry should be more than just an accessory. It should be a personal totem, a physical manifestation of your inner intentions.
          </p>
          <p className="text-lg text-gray-700 leading-loose">
            We source our crystals ethically from around the globe, ensuring that every bead carries not just beauty, but integrity. Whether you seek grounding protection or soaring creativity, your design is your story.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-beadify-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-700 pb-12 mb-8">
          <div className="md:col-span-1">
            <h3 className="font-serif text-2xl mb-6">Beadify</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Mindful jewelry designed by you, crafted with intention.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-beadify-orange transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-beadify-orange transition-colors">Bestsellers</a></li>
              <li><a href="#" className="hover:text-beadify-orange transition-colors">Gift Sets</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Learn</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-beadify-orange transition-colors">Crystal Guide</a></li>
              <li><a href="#" className="hover:text-beadify-orange transition-colors">Chakra Guide</a></li>
              <li><a href="#" className="hover:text-beadify-orange transition-colors">Ethical Sourcing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4">Stay Connected</h4>
            <div className="flex gap-2">
              <input type="email" placeholder="Your email" className="bg-gray-800 border-none rounded px-4 py-2 text-sm w-full focus:ring-1 focus:ring-beadify-orange" />
              <button className="bg-beadify-orange text-beadify-charcoal px-4 py-2 rounded text-sm font-medium hover:bg-white transition-colors">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© 2025 Beadify. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
