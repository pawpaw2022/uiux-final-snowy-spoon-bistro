import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAiMealElf } from '../hooks/useAi';

export default function AiMealElf() {
  const { addToCart } = useApp();
  const navigate = useNavigate();
  const { loading, recommendation, getRecommendation } = useAiMealElf();

  const [peopleCount, setPeopleCount] = useState(2);
  const [budgetPerPerson, setBudgetPerPerson] = useState(15);
  const [spiceLevel, setSpiceLevel] = useState('medium');
  const [dietaryPreferences, setDietaryPreferences] = useState<string[]>([]);
  const [additionalNotes, setAdditionalNotes] = useState('');

  const handleSubmit = async () => {
    await getRecommendation({
      peopleCount,
      budgetPerPerson,
      spiceLevel,
      dietaryPreferences,
      additionalNotes,
    });
  };

  const handleAddAllToCart = () => {
    if (recommendation) {
      recommendation.dishes.forEach(dish => {
        addToCart({ dish, quantity: 1 });
      });
      navigate('/cart');
    }
  };

  const toggleDietary = (pref: string) => {
    setDietaryPreferences(prev =>
      prev.includes(pref)
        ? prev.filter(p => p !== pref)
        : [...prev, pref]
    );
  };

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-b from-christmas-darkGreen to-christmas-green">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-7xl mb-4 animate-bounce">🎅</div>
          <h1 className="font-display text-4xl text-christmas-cream font-bold mb-3">
            Ask the Christmas Meal Elf
          </h1>
          <p className="text-christmas-cream/70 max-w-xl mx-auto">
            Tell our AI elf what you're craving, and it will suggest a personalized festive meal from our menu!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div
            className="bg-christmas-darkGreen/50 rounded-3xl p-6 border-2 border-christmas-gold/30"
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z\' fill=\'%23ffd700\' fill-opacity=\'0.05\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")',
            }}
          >
            <div className="space-y-6">
              {/* People Count */}
              <div>
                <label className="block text-christmas-cream font-semibold mb-3 flex items-center gap-2">
                  <span>👥</span>
                  How many people are eating?
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <button
                      key={num}
                      onClick={() => setPeopleCount(num)}
                      className={`w-12 h-12 rounded-full font-bold transition-all ${
                        peopleCount === num
                          ? 'bg-christmas-gold text-christmas-darkGreen'
                          : 'bg-christmas-darkGreen/50 text-christmas-cream border border-christmas-gold/30 hover:border-christmas-gold'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-christmas-cream font-semibold mb-3 flex items-center gap-2">
                  <span>💰</span>
                  Budget per person
                </label>
                <div className="flex gap-2 flex-wrap">
                  {[10, 15, 20, 30].map((budget) => (
                    <button
                      key={budget}
                      onClick={() => setBudgetPerPerson(budget)}
                      className={`px-5 py-2 rounded-full font-medium transition-all ${
                        budgetPerPerson === budget
                          ? 'bg-christmas-gold text-christmas-darkGreen'
                          : 'bg-christmas-darkGreen/50 text-christmas-cream border border-christmas-gold/30 hover:border-christmas-gold'
                      }`}
                    >
                      ${budget}
                    </button>
                  ))}
                </div>
              </div>

              {/* Spice Level */}
              <div>
                <label className="block text-christmas-cream font-semibold mb-3 flex items-center gap-2">
                  <span>🌶️</span>
                  Spice Level
                </label>
                <div className="flex gap-2 flex-wrap">
                  {['none', 'mild', 'medium', 'spicy'].map((level) => (
                    <button
                      key={level}
                      onClick={() => setSpiceLevel(level)}
                      className={`px-5 py-2 rounded-full font-medium capitalize transition-all ${
                        spiceLevel === level
                          ? 'bg-christmas-red text-white'
                          : 'bg-christmas-darkGreen/50 text-christmas-cream border border-christmas-gold/30 hover:border-christmas-gold'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dietary Preferences */}
              <div>
                <label className="block text-christmas-cream font-semibold mb-3 flex items-center gap-2">
                  <span>🥗</span>
                  Dietary Preferences
                </label>
                <div className="flex gap-2 flex-wrap">
                  {['vegetarian', 'no-pork', 'no-seafood', 'gluten-free'].map((pref) => (
                    <button
                      key={pref}
                      onClick={() => toggleDietary(pref)}
                      className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-all ${
                        dietaryPreferences.includes(pref)
                          ? 'bg-christmas-green text-white'
                          : 'bg-christmas-darkGreen/50 text-christmas-cream border border-christmas-gold/30 hover:border-christmas-gold'
                      }`}
                    >
                      {pref.replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Additional Notes */}
              <div>
                <label className="block text-christmas-cream font-semibold mb-3 flex items-center gap-2">
                  <span>✨</span>
                  Anything else you're in the mood for?
                </label>
                <textarea
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="E.g., something warm and comforting, or festive desserts..."
                  className="w-full px-4 py-3 rounded-xl bg-christmas-darkGreen/50 border border-christmas-gold/30 text-christmas-cream placeholder-christmas-cream/40 focus:border-christmas-gold focus:outline-none transition-colors resize-none"
                  rows={3}
                />
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-christmas-red hover:bg-christmas-darkRed disabled:bg-christmas-red/50 text-white py-4 rounded-2xl font-bold text-lg transition-all hover:scale-[1.02] shadow-lg flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="animate-spin">❄️</span>
                    Meal Elf is thinking...
                  </>
                ) : (
                  <>
                    <span>🎁</span>
                    Summon Recommendation
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Results */}
          <div>
            {loading && (
              <div className="bg-christmas-darkGreen/50 rounded-3xl p-8 border-2 border-christmas-gold/30 text-center">
                <div className="text-6xl mb-4 animate-bounce">🎅</div>
                <p className="text-christmas-cream text-lg">
                  The Meal Elf is checking Santa's recipe book...
                </p>
                <div className="flex justify-center gap-2 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className="text-2xl animate-bounce"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    >
                      ❄️
                    </span>
                  ))}
                </div>
              </div>
            )}

            {recommendation && !loading && (
              <div className="bg-christmas-darkGreen/50 rounded-3xl p-6 border-2 border-christmas-gold/30">
                <div className="text-center mb-6">
                  <span className="text-5xl mb-2 block">🎁</span>
                  <h2 className="font-display text-2xl text-christmas-cream font-bold mb-2">
                    Recommended Combo
                  </h2>
                  <p className="text-christmas-gold">{recommendation.message}</p>
                </div>

                <div className="space-y-3 mb-6">
                  {recommendation.dishes.map((dish) => (
                    <div
                      key={dish.id}
                      className="flex items-center gap-4 bg-christmas-darkGreen/50 rounded-xl p-3 border border-christmas-gold/20"
                    >
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="text-christmas-cream font-semibold">
                          {dish.name}
                        </h3>
                        <p className="text-christmas-cream/60 text-sm line-clamp-1">
                          {dish.description}
                        </p>
                      </div>
                      <span className="text-christmas-gold font-bold">
                        ${dish.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="bg-christmas-green/30 rounded-xl p-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-christmas-cream font-semibold">
                      Total for {peopleCount} {peopleCount === 1 ? 'person' : 'people'}
                    </span>
                    <span className="text-christmas-gold font-bold text-2xl">
                      ${recommendation.totalCost.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleAddAllToCart}
                  className="w-full bg-christmas-gold hover:bg-yellow-500 text-christmas-darkGreen py-4 rounded-2xl font-bold text-lg transition-all hover:scale-[1.02] shadow-lg flex items-center justify-center gap-2"
                >
                  <span>🛒</span>
                  Add All to Cart
                </button>
              </div>
            )}

            {!recommendation && !loading && (
              <div className="bg-christmas-darkGreen/50 rounded-3xl p-8 border-2 border-christmas-gold/30 text-center">
                <div className="text-6xl mb-4">🎄</div>
                <h3 className="font-display text-xl text-christmas-cream font-bold mb-2">
                  Ready to Help!
                </h3>
                <p className="text-christmas-cream/70">
                  Tell the Meal Elf your preferences and get personalized Christmas meal recommendations!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

