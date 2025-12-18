
import React from 'react';
import { ShoppingCart, Menu, Search, User, Watch as WatchIcon } from 'lucide-react';

interface NavbarProps {
  onCartClick: () => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ onCartClick, cartCount }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer group">
          <WatchIcon className="w-8 h-8 gold-text group-hover:scale-110 transition-transform" />
          <span className="text-2xl font-serif font-bold tracking-widest gold-text">CHRONOS</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase text-white/70">
          <a href="#" className="hover:text-white transition-colors">Collection</a>
          <a href="#" className="hover:text-white transition-colors">Heritage</a>
          <a href="#" className="hover:text-white transition-colors">Bespoke</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-6">
          <button className="hover:text-amber-400 transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="hover:text-amber-400 transition-colors">
            <User className="w-5 h-5" />
          </button>
          <button 
            onClick={onCartClick}
            className="relative hover:text-amber-400 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-500 text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button className="md:hidden">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
