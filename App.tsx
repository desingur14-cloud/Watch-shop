
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import WatchCard from './components/WatchCard';
import CartDrawer from './components/CartDrawer';
import WatchConsultant from './components/WatchConsultant';
import { WATCHES } from './constants';
import { Watch, CartItem } from './types';
import { ArrowRight, ChevronDown, Clock, Shield, Star, Award } from 'lucide-react';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [filter, setFilter] = useState<string>('All');

  const addToCart = (watch: Watch) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === watch.id);
      if (existing) {
        return prev.map(item => item.id === watch.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...watch, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const filteredWatches = filter === 'All' 
    ? WATCHES 
    : WATCHES.filter(w => w.category === filter);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar onCartClick={() => setIsCartOpen(true)} cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-40"
            alt="Hero background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/80 to-[#0a0a0a]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <p className="text-amber-500 font-medium tracking-[0.4em] uppercase mb-4 animate-fade-in">Established 1884</p>
          <h1 className="text-5xl md:text-8xl font-serif font-bold mb-8 leading-tight">
            Precision in <br />
            <span className="gold-text">Every Second</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover a legacy of timeless elegance. Hand-assembled masterpieces for the discerning collector who values legacy and precision.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="px-8 py-4 bg-amber-500 text-black font-bold uppercase tracking-widest rounded-lg hover:bg-amber-400 transition-all flex items-center gap-2 group">
              Explore Collection
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 glass text-white font-bold uppercase tracking-widest rounded-lg hover:bg-white/10 transition-all">
              Our Heritage
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/30" />
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 glass rounded-full flex items-center justify-center mx-auto text-amber-500">
            <Clock className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-serif font-bold">Swiss Precision</h3>
          <p className="text-white/50 text-sm">Every movement is hand-calibrated to chronometer standards.</p>
        </div>
        <div className="text-center space-y-4">
          <div className="w-16 h-16 glass rounded-full flex items-center justify-center mx-auto text-amber-500">
            <Shield className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-serif font-bold">Life Guarantee</h3>
          <p className="text-white/50 text-sm">Comprehensive lifetime warranty on all artisanal components.</p>
        </div>
        <div className="text-center space-y-4">
          <div className="w-16 h-16 glass rounded-full flex items-center justify-center mx-auto text-amber-500">
            <Star className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-serif font-bold">Curated Rarity</h3>
          <p className="text-white/50 text-sm">Limited production runs ensuring exclusivity for every piece.</p>
        </div>
        <div className="text-center space-y-4">
          <div className="w-16 h-16 glass rounded-full flex items-center justify-center mx-auto text-amber-500">
            <Award className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-serif font-bold">Master Horology</h3>
          <p className="text-white/50 text-sm">Over 150 years of master craftsmanship heritage.</p>
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="py-24 px-6 bg-gradient-to-b from-transparent to-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <p className="text-amber-500 font-medium tracking-widest uppercase mb-2">The Collection</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold">Available Pieces</h2>
            </div>
            
            <div className="flex flex-wrap gap-4">
              {['All', 'Luxury', 'Sport', 'Vintage', 'Classic'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    filter === cat ? 'bg-amber-500 text-black' : 'bg-white/5 hover:bg-white/10 text-white/70'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredWatches.map(watch => (
              <WatchCard 
                key={watch.id} 
                watch={watch} 
                onAddToCart={addToCart}
                onViewDetails={(w) => console.log('View details', w)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-serif font-bold tracking-widest gold-text">CHRONOS</span>
            </div>
            <p className="text-white/50 leading-relaxed">
              Elevating time into an art form. Join the legacy of precision and luxury.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Collections</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Vanguard Series</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Classic Heritage</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Sport Elite</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Vintage Archive</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Experience</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Private Viewing</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Bespoke Fitting</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Care & Service</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Horology Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-bold text-lg mb-6">Join The Circle</h4>
            <p className="text-white/50 text-sm mb-4">Subscribe to receive exclusive access to new releases.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 flex-1 focus:outline-none focus:border-amber-500"
              />
              <button className="p-2 bg-amber-500 text-black rounded-lg hover:bg-amber-400 transition-colors">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/10 text-center text-white/30 text-xs tracking-widest uppercase">
          © 2024 Chronos Luxury Timepieces. All rights reserved. Precision in Every Moment.
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />
      
      <WatchConsultant />
    </div>
  );
};

export default App;
