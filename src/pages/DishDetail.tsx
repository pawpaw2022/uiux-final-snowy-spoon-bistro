import React, { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getDishById, menuItems } from '../data/menu';

export default function DishDetail() {
  const { dishId } = useParams<{ dishId: string }>();
  const navigate = useNavigate();
  const { addToCart } = useApp();

  const dish = getDishById(dishId || '');
  
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(dish?.sizes?.[0]?.name || '');
  const [selectedSpice, setSelectedSpice] = useState(dish?.spiceLevels?.[1] || '');

  if (!dish) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-christmas-darkGreen">
        <div className="text-center">
          <span className="text-6xl mb-4 block">🍽️</span>
          <h1 className="text-2xl text-christmas-cream font-display mb-4">Dish not found</h1>
          <Link to="/menu" className="text-christmas-gold hover:underline">
            Back to Menu
          </Link>
        </div>
      </div>
    );
  }

  const calculatePrice = () => {
    let price = dish.price;
    if (selectedSize && dish.sizes) {
      const sizeOption = dish.sizes.find(s => s.name === selectedSize);
      if (sizeOption) {
        price += sizeOption.priceModifier;
      }
    }
    return price * quantity;
  };

  const handleAddToCart = () => {
    addToCart({
      dish,
      quantity,
      size: selectedSize,
      spiceLevel: selectedSpice,
    });
    navigate('/cart');
  };

  // Get related dishes from the same category
  const relatedDishes = menuItems
    .filter(item => item.category === dish.category && item.id !== dish.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-b from-christmas-darkGreen to-christmas-green">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-christmas-gold hover:text-christmas-cream transition-colors mb-6"
        >
          <span>←</span>
          <span>Back</span>
        </button>

        {/* Main Content */}
        <div className="bg-christmas-darkGreen/50 rounded-3xl overflow-hidden border-2 border-christmas-gold/30">
          {/* Image Section - Snow Globe Style */}
          <div className="relative">
            <div className="relative h-72 md:h-96 overflow-hidden rounded-b-[50%] border-b-4 border-christmas-gold/30">
              <img
                src={dish.image}
                alt={dish.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-christmas-darkGreen/60 to-transparent"></div>
              
              {/* Snow Globe Frame Effect */}
              <div className="absolute inset-0 rounded-b-[50%] border-8 border-christmas-cream/10 pointer-events-none"></div>
              
              {/* Decorative Ornaments */}
              <div className="absolute top-4 left-4 text-2xl animate-float">🎄</div>
              <div className="absolute top-6 right-6 text-xl animate-float" style={{ animationDelay: '0.5s' }}>⭐</div>
            </div>

            {dish.isChristmasSpecial && (
              <div className="absolute top-4 right-4 bg-christmas-red text-white px-4 py-2 rounded-full font-semibold flex items-center gap-2 shadow-lg">
                <span>⭐</span>
                Christmas Special
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="p-6 md:p-8">
            {/* Name and Tags */}
            <div className="mb-6">
              <h1 className="font-display text-3xl md:text-4xl text-christmas-cream font-bold mb-3">
                {dish.name}
              </h1>
              <div className="flex flex-wrap gap-2 mb-4">
                {dish.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-sm bg-christmas-green/50 text-christmas-cream border border-christmas-gold/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-christmas-cream/80 text-lg leading-relaxed">
                {dish.description}
              </p>
            </div>

            {/* Cozy Message */}
            <div className="bg-christmas-green/30 rounded-xl p-4 mb-6 border border-christmas-gold/20">
              <p className="text-christmas-cream/90 italic flex items-center gap-2">
                <span>❄️</span>
                Perfect for a cozy winter night with loved ones
                <span>🔥</span>
              </p>
            </div>

            {/* Options */}
            <div className="space-y-6 mb-8">
              {/* Size Selection */}
              {dish.sizes && dish.sizes.length > 0 && (
                <div>
                  <label className="block text-christmas-cream font-semibold mb-3">
                    Size
                  </label>
                  <div className="flex gap-3">
                    {dish.sizes.map((size) => (
                      <button
                        key={size.name}
                        onClick={() => setSelectedSize(size.name)}
                        className={`px-6 py-3 rounded-xl font-medium transition-all ${
                          selectedSize === size.name
                            ? 'bg-christmas-gold text-christmas-darkGreen'
                            : 'bg-christmas-darkGreen/50 text-christmas-cream border border-christmas-gold/30 hover:border-christmas-gold'
                        }`}
                      >
                        {size.name}
                        {size.priceModifier > 0 && (
                          <span className="ml-1 text-sm opacity-80">
                            (+${size.priceModifier})
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Spice Level */}
              {dish.spiceLevels && dish.spiceLevels.length > 0 && (
                <div>
                  <label className="block text-christmas-cream font-semibold mb-3">
                    Spice Level 🌶️
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {dish.spiceLevels.map((level) => (
                      <button
                        key={level}
                        onClick={() => setSelectedSpice(level)}
                        className={`px-5 py-2 rounded-xl font-medium transition-all ${
                          selectedSpice === level
                            ? 'bg-christmas-red text-white'
                            : 'bg-christmas-darkGreen/50 text-christmas-cream border border-christmas-gold/30 hover:border-christmas-gold'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div>
                <label className="block text-christmas-cream font-semibold mb-3">
                  Quantity
                </label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 rounded-full bg-christmas-darkGreen/50 text-christmas-cream border border-christmas-gold/30 hover:border-christmas-gold text-xl font-bold transition-all"
                  >
                    −
                  </button>
                  <span className="text-christmas-cream text-2xl font-bold w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 rounded-full bg-christmas-darkGreen/50 text-christmas-cream border border-christmas-gold/30 hover:border-christmas-gold text-xl font-bold transition-all"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="w-full bg-christmas-red hover:bg-christmas-darkRed text-white py-4 rounded-2xl font-bold text-xl transition-all hover:scale-[1.02] shadow-lg flex items-center justify-center gap-3"
            >
              <span>🛒</span>
              Add to Cart - ${calculatePrice().toFixed(2)}
            </button>
          </div>
        </div>

        {/* Pairs Well With */}
        {relatedDishes.length > 0 && (
          <div className="mt-12">
            <h2 className="font-display text-2xl text-christmas-cream font-bold mb-6 flex items-center gap-2">
              <span>🎁</span>
              Pairs Well With...
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedDishes.map((related) => (
                <Link
                  key={related.id}
                  to={`/dish/${related.id}`}
                  className="bg-christmas-darkGreen/50 rounded-xl overflow-hidden border border-christmas-gold/20 hover:border-christmas-gold/50 transition-all group"
                >
                  <div className="h-32 overflow-hidden">
                    <img
                      src={related.image}
                      alt={related.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-christmas-cream font-semibold mb-1 group-hover:text-christmas-gold transition-colors">
                      {related.name}
                    </h3>
                    <p className="text-christmas-gold font-bold">
                      ${related.price.toFixed(2)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

