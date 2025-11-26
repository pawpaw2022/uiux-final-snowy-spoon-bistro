import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { getChristmasSpecials } from '../data/menu';

export default function Home() {
  const { addToCart } = useApp();
  const specials = getChristmasSpecials();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1482049016gy4-b30d-467a-a003-66e56ef0b8e8?w=1920&h=1080&fit=crop)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-christmas-darkGreen/80 via-christmas-darkGreen/60 to-christmas-darkGreen"></div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 text-6xl animate-float opacity-60">🎄</div>
        <div className="absolute top-20 right-20 text-4xl animate-float" style={{ animationDelay: '1s' }}>⭐</div>
        <div className="absolute bottom-20 left-20 text-5xl animate-float" style={{ animationDelay: '0.5s' }}>🎁</div>
        <div className="absolute bottom-10 right-10 text-6xl animate-float" style={{ animationDelay: '1.5s' }}>🦌</div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-6 flex justify-center gap-4 text-5xl">
            <span className="animate-bounce" style={{ animationDelay: '0s' }}>❄️</span>
            <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>🎅</span>
            <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>❄️</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl text-christmas-cream font-bold mb-6 drop-shadow-lg">
            Warm Christmas 
            <span className="block text-christmas-gold">Comfort Food</span>
            <span className="block text-4xl md:text-5xl mt-2">Delivered</span>
          </h1>
          <p className="text-xl text-christmas-cream/90 mb-8 max-w-2xl mx-auto">
            Experience the magic of holiday dining from the comfort of your home. 
            Fresh, festive Asian fusion dishes made with love.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="bg-christmas-red hover:bg-christmas-darkRed text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-lg glow-on-hover flex items-center justify-center gap-2"
            >
              <span>🍜</span>
              Start Ordering
            </Link>
            <Link
              to="/menu"
              className="bg-white/10 hover:bg-white/20 text-christmas-cream border-2 border-christmas-gold px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 flex items-center justify-center gap-2"
            >
              <span>⭐</span>
              View Christmas Specials
            </Link>
          </div>
        </div>
      </section>

      {/* Today's Specials Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-christmas-darkGreen to-christmas-green">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-4xl mb-4 block">🎄</span>
            <h2 className="font-display text-4xl text-christmas-cream font-bold mb-4">
              Today's Christmas Specials
            </h2>
            <p className="text-christmas-cream/70 max-w-xl mx-auto">
              Limited-time festive dishes crafted specially for the holiday season
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specials.slice(0, 6).map((dish) => (
              <div
                key={dish.id}
                className="bg-christmas-darkGreen/50 rounded-2xl overflow-hidden border-2 border-christmas-gold/30 hover:border-christmas-gold transition-all hover:scale-[1.02] group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-christmas-red text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <span>⭐</span> Special
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-christmas-darkGreen/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl text-christmas-cream font-semibold mb-2">
                    {dish.name}
                  </h3>
                  <p className="text-christmas-cream/60 text-sm mb-4 line-clamp-2">
                    {dish.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-christmas-gold font-bold text-xl">
                      ${dish.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => addToCart({ dish, quantity: 1 })}
                      className="bg-christmas-red hover:bg-christmas-darkRed text-white px-4 py-2 rounded-full font-semibold transition-all hover:scale-105 flex items-center gap-1"
                    >
                      <span>+</span> Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 text-christmas-gold hover:text-christmas-cream transition-colors font-semibold text-lg"
            >
              View Full Menu
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Order Direct Section */}
      <section className="py-16 px-4 bg-christmas-darkGreen">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-4xl mb-4 block">💚</span>
            <h2 className="font-display text-4xl text-christmas-cream font-bold mb-4">
              Why Order Direct?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-2xl bg-christmas-green/30 border border-christmas-gold/20">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="font-display text-xl text-christmas-gold font-semibold mb-3">
                Lower Fees
              </h3>
              <p className="text-christmas-cream/70">
                Skip the middleman. No platform commissions means better prices for you.
              </p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-christmas-green/30 border border-christmas-gold/20">
              <div className="text-5xl mb-4">🏠</div>
              <h3 className="font-display text-xl text-christmas-gold font-semibold mb-3">
                Support Local
              </h3>
              <p className="text-christmas-cream/70">
                Your order directly supports our family restaurant and local community.
              </p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-christmas-green/30 border border-christmas-gold/20">
              <div className="text-5xl mb-4">🍲</div>
              <h3 className="font-display text-xl text-christmas-gold font-semibold mb-3">
                Fresher Food
              </h3>
              <p className="text-christmas-cream/70">
                Direct orders mean faster preparation and delivery to your table.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Elf Promo */}
      <section className="py-16 px-4 bg-gradient-to-r from-christmas-red via-christmas-darkRed to-christmas-red">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-6xl mb-6 animate-bounce">🎅</div>
          <h2 className="font-display text-4xl text-christmas-cream font-bold mb-4">
            Not Sure What to Order?
          </h2>
          <p className="text-christmas-cream/90 mb-8 text-lg max-w-2xl mx-auto">
            Let our AI Christmas Meal Elf help you pick the perfect festive meal based on your preferences!
          </p>
          <Link
            to="/ai-meal-elf"
            className="inline-flex items-center gap-3 bg-christmas-cream text-christmas-darkRed px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-lg"
          >
            <span>🎁</span>
            Ask the Meal Elf
          </Link>
        </div>
      </section>
    </div>
  );
}

