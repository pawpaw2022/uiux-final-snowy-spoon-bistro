import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Order, CustomerInfo } from '../types';

export default function Checkout() {
  const { state, placeOrder, getCartTotal } = useApp();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<CustomerInfo>({
    name: '',
    phone: '',
    address: '',
    deliveryTime: 'asap',
    paymentMethod: 'cash',
  });
  const [giftMessage, setGiftMessage] = useState('');
  const [errors, setErrors] = useState<Partial<CustomerInfo>>({});

  const subtotal = getCartTotal();
  const deliveryFee = 4.99;
  const total = subtotal + deliveryFee;

  const validateForm = (): boolean => {
    const newErrors: Partial<CustomerInfo> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Delivery address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const order: Order = {
      id: `ORD-${Date.now().toString(36).toUpperCase()}`,
      items: state.cart,
      customer: formData,
      status: 'received',
      total: total,
      deliveryFee: deliveryFee,
      createdAt: new Date(),
      estimatedDelivery: '25-35 minutes',
      giftMessage: giftMessage || undefined,
    };

    placeOrder(order);
    navigate(`/order/${order.id}/confirmation`);
  };

  if (state.cart.length === 0) {
    return (
      <div className="min-h-screen py-16 px-4 bg-gradient-to-b from-christmas-darkGreen to-christmas-green flex items-center justify-center">
        <div className="text-center">
          <span className="text-6xl mb-4 block">🛒</span>
          <h1 className="text-2xl text-christmas-cream font-display mb-4">Your cart is empty</h1>
          <Link to="/menu" className="text-christmas-gold hover:underline">
            Browse our menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-b from-christmas-darkGreen to-christmas-green">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <span className="text-5xl mb-4 block">🎅</span>
          <h1 className="font-display text-4xl text-christmas-cream font-bold">
            Complete Your Order
          </h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Delivery Information */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-christmas-darkGreen/50 rounded-2xl p-6 border border-christmas-gold/20">
                <h2 className="font-display text-2xl text-christmas-cream font-bold mb-6 flex items-center gap-2">
                  <span>📍</span>
                  Delivery Information
                </h2>

                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-christmas-cream font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Emily Chen"
                      className={`w-full px-4 py-3 rounded-xl bg-christmas-darkGreen/50 border ${
                        errors.name ? 'border-christmas-red' : 'border-christmas-gold/30'
                      } text-christmas-cream placeholder-christmas-cream/40 focus:border-christmas-gold focus:outline-none transition-colors`}
                    />
                    {errors.name && (
                      <p className="text-christmas-red text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-christmas-cream font-medium mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(312) 555-1234"
                      className={`w-full px-4 py-3 rounded-xl bg-christmas-darkGreen/50 border ${
                        errors.phone ? 'border-christmas-red' : 'border-christmas-gold/30'
                      } text-christmas-cream placeholder-christmas-cream/40 focus:border-christmas-gold focus:outline-none transition-colors`}
                    />
                    {errors.phone && (
                      <p className="text-christmas-red text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-christmas-cream font-medium mb-2">
                      Delivery Address *
                    </label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="123 Winter Lane, Apt 4B, Chicago, IL 60601"
                      rows={3}
                      className={`w-full px-4 py-3 rounded-xl bg-christmas-darkGreen/50 border ${
                        errors.address ? 'border-christmas-red' : 'border-christmas-gold/30'
                      } text-christmas-cream placeholder-christmas-cream/40 focus:border-christmas-gold focus:outline-none transition-colors resize-none`}
                    />
                    {errors.address && (
                      <p className="text-christmas-red text-sm mt-1">{errors.address}</p>
                    )}
                  </div>

                  {/* Delivery Time */}
                  <div>
                    <label className="block text-christmas-cream font-medium mb-2">
                      Delivery Time
                    </label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="deliveryTime"
                          value="asap"
                          checked={formData.deliveryTime === 'asap'}
                          onChange={(e) => setFormData({ ...formData, deliveryTime: e.target.value })}
                          className="w-4 h-4 text-christmas-gold"
                        />
                        <span className="text-christmas-cream">ASAP (25-35 min)</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="deliveryTime"
                          value="scheduled"
                          checked={formData.deliveryTime === 'scheduled'}
                          onChange={(e) => setFormData({ ...formData, deliveryTime: e.target.value })}
                          className="w-4 h-4 text-christmas-gold"
                        />
                        <span className="text-christmas-cream">Schedule Later</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gift Message */}
              <div className="bg-christmas-darkGreen/50 rounded-2xl p-6 border border-christmas-gold/20">
                <h2 className="font-display text-2xl text-christmas-cream font-bold mb-4 flex items-center gap-2">
                  <span>🎁</span>
                  Gift / Special Notes
                </h2>
                <textarea
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Merry Christmas! Please include extra napkins..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl bg-christmas-darkGreen/50 border border-christmas-gold/30 text-christmas-cream placeholder-christmas-cream/40 focus:border-christmas-gold focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Payment Method */}
              <div className="bg-christmas-darkGreen/50 rounded-2xl p-6 border border-christmas-gold/20">
                <h2 className="font-display text-2xl text-christmas-cream font-bold mb-4 flex items-center gap-2">
                  <span>💳</span>
                  Payment Method
                </h2>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 rounded-xl bg-christmas-darkGreen/30 border border-christmas-gold/20 cursor-pointer hover:border-christmas-gold transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="cash"
                      checked={formData.paymentMethod === 'cash'}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as 'cash' | 'card' })}
                      className="w-4 h-4"
                    />
                    <span className="text-2xl">💵</span>
                    <span className="text-christmas-cream">Pay at Door (Cash)</span>
                  </label>
                  <label className="flex items-center gap-3 p-4 rounded-xl bg-christmas-darkGreen/30 border border-christmas-gold/20 cursor-pointer hover:border-christmas-gold transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as 'cash' | 'card' })}
                      className="w-4 h-4"
                    />
                    <span className="text-2xl">💳</span>
                    <span className="text-christmas-cream">Credit Card (Demo)</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div
                className="bg-christmas-darkGreen/60 rounded-2xl p-6 border-2 border-christmas-gold/30 sticky top-24"
                style={{
                  backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,215,0,0.03) 10px, rgba(255,215,0,0.03) 20px)',
                }}
              >
                {/* Christmas Lights Border Effect */}
                <div className="flex justify-around mb-4">
                  {['🔴', '🟡', '🟢', '🔵', '🟣'].map((light, i) => (
                    <span key={i} className="text-sm animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}>
                      {light}
                    </span>
                  ))}
                </div>

                <h2 className="font-display text-xl text-christmas-cream font-bold mb-4">
                  Your Order
                </h2>

                {/* Items List */}
                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                  {state.cart.map((item) => (
                    <div key={item.dish.id} className="flex justify-between text-sm">
                      <span className="text-christmas-cream/80">
                        {item.quantity}x {item.dish.name}
                      </span>
                      <span className="text-christmas-cream">
                        ${(item.dish.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-christmas-gold/30 pt-4 space-y-2">
                  <div className="flex justify-between text-christmas-cream/80">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-christmas-cream/80">
                    <span>Delivery</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-christmas-gold font-bold text-xl pt-2 border-t border-christmas-gold/30">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-christmas-green/30 rounded-xl text-center">
                  <p className="text-christmas-cream/80 text-sm flex items-center justify-center gap-2">
                    <span>🛷</span>
                    Delivery in 25-35 minutes
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full mt-6 bg-christmas-red hover:bg-christmas-darkRed text-white py-4 rounded-2xl font-bold text-lg transition-all hover:scale-[1.02] shadow-lg flex items-center justify-center gap-2"
                >
                  <span>🔔</span>
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

