import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/menu';

export default function MenuCategories() {
  return (
    <div className="min-h-screen py-12 px-4 bg-gradient-to-b from-christmas-darkGreen to-christmas-green">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center gap-2 mb-4">
            <span className="text-3xl animate-float">❄️</span>
            <span className="text-4xl animate-float" style={{ animationDelay: '0.3s' }}>🍽️</span>
            <span className="text-3xl animate-float" style={{ animationDelay: '0.6s' }}>❄️</span>
          </div>
          <h1 className="font-display text-5xl text-christmas-cream font-bold mb-4">
            Choose Your Feast
          </h1>
          <p className="text-christmas-cream/70 max-w-xl mx-auto">
            Explore our festive menu categories and find the perfect dishes for your Christmas celebration
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/menu/${category.id}`}
              className="group relative overflow-hidden rounded-3xl bg-christmas-darkGreen/60 border-2 border-christmas-gold/30 hover:border-christmas-gold p-8 transition-all hover:scale-[1.02] hover:shadow-2xl"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Ribbon Decoration */}
              <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
                <div className="absolute top-4 right-[-35px] w-[170px] transform rotate-45 bg-christmas-red text-white text-center py-1 text-xs font-semibold shadow-lg">
                  🎁 Festive
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10 flex items-center gap-6">
                <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <div className="flex-1">
                  <h2 className="font-display text-2xl text-christmas-cream font-bold mb-2 group-hover:text-christmas-gold transition-colors">
                    {category.name}
                  </h2>
                  <p className="text-christmas-cream/60 mb-4">
                    {category.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-christmas-gold font-semibold">
                    Browse Items
                    <span className="group-hover:translate-x-2 transition-transform">→</span>
                  </span>
                </div>
              </div>

              {/* Hover Effect Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-christmas-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

              {/* Corner Decorations */}
              <div className="absolute bottom-3 right-3 text-2xl opacity-30 group-hover:opacity-60 transition-opacity">
                ❄️
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/ai-meal-elf"
            className="flex items-center justify-center gap-2 bg-christmas-red hover:bg-christmas-darkRed text-white px-6 py-3 rounded-full font-semibold transition-all hover:scale-105"
          >
            <span>🎅</span>
            Get AI Recommendations
          </Link>
          <Link
            to="/cart"
            className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-christmas-cream border-2 border-christmas-gold px-6 py-3 rounded-full font-semibold transition-all hover:scale-105"
          >
            <span>🛒</span>
            View Cart
          </Link>
        </div>
      </div>
    </div>
  );
}

