import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Header() {
  const { getCartItemCount, state, toggleOwnerMode } = useApp();
  const location = useLocation();
  const cartCount = getCartItemCount();
  const isOwnerSection = location.pathname.startsWith('/owner');

  return (
    <header className="bg-gradient-to-r from-christmas-darkGreen via-christmas-green to-christmas-darkGreen border-b-4 border-christmas-gold shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <span className="text-4xl">🎄</span>
              <span className="absolute -top-1 -right-1 text-lg animate-bounce">⭐</span>
            </div>
            <div>
              <h1 className="font-display text-2xl text-christmas-cream font-bold group-hover:text-christmas-gold transition-colors">
                Snowy Spoon Bistro
              </h1>
              <div className="flex items-center gap-2 text-sm text-christmas-cream/80">
                <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span>Open • 20-30 min delivery</span>
              </div>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-4">
            {!isOwnerSection && (
              <>
                <Link
                  to="/menu"
                  className="text-christmas-cream hover:text-christmas-gold transition-colors font-medium px-3 py-2 rounded-lg hover:bg-white/10"
                >
                  Menu
                </Link>
                <Link
                  to="/ai-meal-elf"
                  className="text-christmas-cream hover:text-christmas-gold transition-colors font-medium px-3 py-2 rounded-lg hover:bg-white/10 flex items-center gap-1"
                >
                  <span>🎅</span>
                  <span className="hidden sm:inline">Meal Elf</span>
                </Link>
                <Link
                  to="/orders"
                  className="text-christmas-cream hover:text-christmas-gold transition-colors font-medium px-3 py-2 rounded-lg hover:bg-white/10"
                >
                  Orders
                </Link>
                <Link
                  to="/cart"
                  className="relative bg-christmas-red hover:bg-christmas-darkRed text-white px-4 py-2 rounded-full font-semibold transition-all hover:scale-105 flex items-center gap-2 glow-on-hover"
                >
                  <span>🛒</span>
                  <span className="hidden sm:inline">Cart</span>
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-christmas-gold text-christmas-darkGreen w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold animate-bounce">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </>
            )}

            {isOwnerSection && (
              <>
                <Link
                  to="/owner"
                  className={`text-christmas-cream hover:text-christmas-gold transition-colors font-medium px-3 py-2 rounded-lg ${location.pathname === '/owner' ? 'bg-white/20' : 'hover:bg-white/10'}`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/owner/orders"
                  className={`text-christmas-cream hover:text-christmas-gold transition-colors font-medium px-3 py-2 rounded-lg ${location.pathname === '/owner/orders' ? 'bg-white/20' : 'hover:bg-white/10'}`}
                >
                  Orders
                </Link>
                <Link
                  to="/owner/menu"
                  className={`text-christmas-cream hover:text-christmas-gold transition-colors font-medium px-3 py-2 rounded-lg ${location.pathname === '/owner/menu' ? 'bg-white/20' : 'hover:bg-white/10'}`}
                >
                  Menu & AI
                </Link>
              </>
            )}

            {/* Owner Toggle */}
            <button
              onClick={toggleOwnerMode}
              className={`ml-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                state.isOwner
                  ? 'bg-christmas-gold text-christmas-darkGreen'
                  : 'bg-white/10 text-christmas-cream hover:bg-white/20'
              }`}
            >
              {state.isOwner ? '👨‍🍳 Owner' : '👤 Guest'}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}

