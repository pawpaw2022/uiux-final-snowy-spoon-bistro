import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getMenuByCategory, getCategoryById } from '../data/menu';

export default function MenuList() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const { addToCart } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const category = getCategoryById(categoryId || '');
  const dishes = getMenuByCategory(categoryId || '');

  const allTags = Array.from(new Set(dishes.flatMap(dish => dish.tags)));

  const filteredDishes = dishes.filter(dish => {
    const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dish.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = !activeTag || dish.tags.includes(activeTag);
    return matchesSearch && matchesTag;
  });

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-christmas-darkGreen">
        <div className="text-center">
          <span className="text-6xl mb-4 block">🎄</span>
          <h1 className="text-2xl text-christmas-cream font-display mb-4">Category not found</h1>
          <Link to="/menu" className="text-christmas-gold hover:underline">
            Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-b from-christmas-darkGreen to-christmas-green">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-christmas-cream/70 mb-6">
          <Link to="/" className="hover:text-christmas-gold transition-colors">Home</Link>
          <span>›</span>
          <Link to="/menu" className="hover:text-christmas-gold transition-colors">Menu</Link>
          <span>›</span>
          <span className="text-christmas-gold">{category.name}</span>
          <span className="ml-2">🛷</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-8">
          <span className="text-5xl mb-4 block">{category.icon}</span>
          <h1 className="font-display text-4xl text-christmas-cream font-bold mb-2">
            {category.name}
          </h1>
          <p className="text-christmas-cream/70">{category.description}</p>
        </div>

        {/* Search and Filter - v1: Search moved to bottom, less prominent */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => setActiveTag(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                !activeTag
                  ? 'bg-christmas-gold text-christmas-darkGreen'
                  : 'bg-christmas-darkGreen/50 text-christmas-cream border border-christmas-gold/30 hover:border-christmas-gold'
              }`}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag === activeTag ? null : tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTag === tag
                    ? 'bg-christmas-gold text-christmas-darkGreen'
                    : 'bg-christmas-darkGreen/50 text-christmas-cream border border-christmas-gold/30 hover:border-christmas-gold'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
          
          {/* v1: Search bar at bottom, smaller and less prominent */}
          <div className="relative max-w-xs mx-auto mt-4">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 pl-10 rounded-full bg-christmas-darkGreen/50 border border-christmas-gold/30 text-christmas-cream placeholder-christmas-cream/50 focus:border-christmas-gold focus:outline-none transition-colors text-sm"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">🔍</span>
          </div>
        </div>

        {/* Dishes List */}
        <div className="space-y-4">
          {filteredDishes.map((dish) => (
            <div
              key={dish.id}
              className="bg-christmas-darkGreen/50 rounded-2xl overflow-hidden border border-christmas-gold/20 hover:border-christmas-gold/50 transition-all group"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Image */}
                <Link
                  to={`/dish/${dish.id}`}
                  className="sm:w-48 h-40 sm:h-auto relative overflow-hidden"
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {dish.isChristmasSpecial && (
                    <div className="absolute top-2 left-2 bg-christmas-red text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                      <span>⭐</span> Special
                    </div>
                  )}
                  {/* Holly Overlay */}
                  <div className="absolute bottom-2 right-2 text-xl opacity-60">🌿</div>
                </Link>

                {/* Content */}
                <div className="flex-1 p-5 flex flex-col sm:flex-row sm:items-center">
                  <div className="flex-1">
                    <Link to={`/dish/${dish.id}`}>
                      <h3 className="font-display text-xl text-christmas-cream font-semibold mb-1 hover:text-christmas-gold transition-colors">
                        {dish.name}
                      </h3>
                    </Link>
                    <p className="text-christmas-cream/60 text-sm mb-3 line-clamp-2">
                      {dish.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {dish.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 rounded-full bg-christmas-green/50 text-christmas-cream/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price and Add Button */}
                  <div className="flex items-center gap-4 mt-4 sm:mt-0 sm:ml-6">
                    <span className="text-christmas-gold font-bold text-xl">
                      ${dish.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => addToCart({ dish, quantity: 1 })}
                      className="bg-christmas-red hover:bg-christmas-darkRed text-white w-10 h-10 rounded-full font-bold text-xl transition-all hover:scale-110 flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredDishes.length === 0 && (
          <div className="text-center py-12">
            <span className="text-6xl mb-4 block">🔍</span>
            <p className="text-christmas-cream/70">No dishes found. Try a different search!</p>
          </div>
        )}

        {/* Back to Categories */}
        <div className="mt-8 text-center">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-christmas-gold hover:text-christmas-cream transition-colors font-semibold"
          >
            <span>←</span>
            Back to Categories
          </Link>
        </div>
      </div>
    </div>
  );
}

