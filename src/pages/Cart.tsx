import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Cart() {
  const { state, updateQuantity, removeFromCart, getCartTotal } = useApp();
  const navigate = useNavigate();

  const subtotal = getCartTotal();
  const deliveryFee = subtotal > 0 ? 4.99 : 0;
  const total = subtotal + deliveryFee;

  if (state.cart.length === 0) {
    return (
      <div className="min-h-screen py-16 px-4 bg-gradient-to-b from-christmas-darkGreen to-christmas-green flex items-center justify-center">
        <div className="text-center">
          <div className="text-8xl mb-6 animate-bounce">🧦</div>
          <h1 className="font-display text-3xl text-christmas-cream font-bold mb-4">
            Your Christmas Basket is Empty!
          </h1>
          <p className="text-christmas-cream/70 mb-8 max-w-md mx-auto">
            Looks like Santa's sleigh hasn't been loaded yet. Browse our festive menu and add some delicious dishes!
          </p>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 bg-christmas-red hover:bg-christmas-darkRed text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105"
          >
            <span>🍽️</span>
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-b from-christmas-darkGreen to-christmas-green">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <span className="text-5xl mb-4 block">🎄</span>
          <h1 className="font-display text-4xl text-christmas-cream font-bold">
            Your Christmas Basket
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {state.cart.map((item) => {
              let itemPrice = item.dish.price;
              if (item.size && item.dish.sizes) {
                const sizeOption = item.dish.sizes.find(s => s.name === item.size);
                if (sizeOption) {
                  itemPrice += sizeOption.priceModifier;
                }
              }

              return (
                <div
                  key={`${item.dish.id}-${item.size}-${item.spiceLevel}`}
                  className="bg-christmas-darkGreen/50 rounded-2xl p-4 border border-christmas-gold/20 flex gap-4"
                  style={{
                    backgroundImage: 'linear-gradient(135deg, rgba(22, 91, 51, 0.3) 0%, transparent 100%)',
                  }}
                >
                  {/* Image */}
                  <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src={item.dish.image}
                      alt={item.dish.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-lg text-christmas-cream font-semibold mb-1">
                      {item.dish.name}
                    </h3>
                    {(item.size || item.spiceLevel) && (
                      <p className="text-christmas-cream/60 text-sm mb-2">
                        {item.size && <span>{item.size}</span>}
                        {item.size && item.spiceLevel && <span> • </span>}
                        {item.spiceLevel && <span>{item.spiceLevel}</span>}
                      </p>
                    )}
                    <p className="text-christmas-gold font-bold">
                      ${itemPrice.toFixed(2)} each
                    </p>
                  </div>

                  {/* Quantity & Remove */}
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeFromCart(item.dish.id)}
                      className="text-christmas-cream/50 hover:text-christmas-red transition-colors text-xl"
                      title="Remove item"
                    >
                      ☃️
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.dish.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full bg-christmas-darkGreen text-christmas-cream border border-christmas-gold/30 hover:border-christmas-gold text-lg font-bold transition-all"
                      >
                        −
                      </button>
                      <span className="text-christmas-cream font-bold w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.dish.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-christmas-darkGreen text-christmas-cream border border-christmas-gold/30 hover:border-christmas-gold text-lg font-bold transition-all"
                      >
                        +
                      </button>
                    </div>

                    <p className="text-christmas-cream font-bold">
                      ${(itemPrice * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Special Instructions */}
            <div className="bg-christmas-darkGreen/50 rounded-2xl p-4 border border-christmas-gold/20">
              <label className="block text-christmas-cream font-semibold mb-2 flex items-center gap-2">
                <span>🎁</span>
                Gift Message / Special Instructions
              </label>
              <textarea
                placeholder="E.g., Please include extra napkins, or add a holiday greeting..."
                className="w-full px-4 py-3 rounded-xl bg-christmas-darkGreen/50 border border-christmas-gold/30 text-christmas-cream placeholder-christmas-cream/40 focus:border-christmas-gold focus:outline-none transition-colors resize-none"
                rows={3}
              />
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div
              className="bg-christmas-darkGreen/60 rounded-2xl p-6 border-2 border-christmas-gold/30 sticky top-24"
              style={{
                backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffd700\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
              }}
            >
              {/* Decorative Christmas Lights */}
              <div className="flex justify-center gap-2 mb-4 text-2xl">
                <span className="text-christmas-red animate-pulse">●</span>
                <span className="text-christmas-gold animate-pulse" style={{ animationDelay: '0.3s' }}>●</span>
                <span className="text-christmas-green animate-pulse" style={{ animationDelay: '0.6s' }}>●</span>
                <span className="text-blue-400 animate-pulse" style={{ animationDelay: '0.9s' }}>●</span>
              </div>

              <h2 className="font-display text-2xl text-christmas-cream font-bold mb-6 text-center">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-christmas-cream/80">
                  <span>Subtotal ({state.cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-christmas-cream/80">
                  <span>Delivery Fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="border-t border-christmas-gold/30 pt-3">
                  <div className="flex justify-between text-christmas-gold font-bold text-xl">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-christmas-green/30 rounded-xl p-3 mb-6 text-center">
                <p className="text-christmas-cream/80 text-sm flex items-center justify-center gap-2">
                  <span>🚀</span>
                  Estimated delivery: 25-35 minutes
                </p>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-christmas-red hover:bg-christmas-darkRed text-white py-4 rounded-2xl font-bold text-lg transition-all hover:scale-[1.02] shadow-lg flex items-center justify-center gap-2"
              >
                <span>🛷</span>
                Proceed to Checkout
              </button>

              <Link
                to="/menu"
                className="block text-center mt-4 text-christmas-gold hover:text-christmas-cream transition-colors font-medium"
              >
                + Add More Items
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

