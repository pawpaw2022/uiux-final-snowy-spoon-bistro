import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { OrderStatus } from '../types';

const statusSteps: { status: OrderStatus; label: string; icon: string }[] = [
  { status: 'received', label: 'Order Received', icon: '📋' },
  { status: 'cooking', label: 'Cooking', icon: '👨‍🍳' },
  { status: 'packed', label: 'Packed', icon: '🎁' },
  { status: 'on-the-sleigh', label: 'On the Sleigh', icon: '🛷' },
  { status: 'delivered', label: 'Delivered', icon: '🏠' },
];

export default function OrderConfirmation() {
  const { orderId } = useParams<{ orderId: string }>();
  const { state, updateOrderStatus } = useApp();

  const order = state.orders.find(o => o.id === orderId);

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-christmas-darkGreen">
        <div className="text-center">
          <span className="text-6xl mb-4 block">🔍</span>
          <h1 className="text-2xl text-christmas-cream font-display mb-4">Order not found</h1>
          <Link to="/orders" className="text-christmas-gold hover:underline">
            View all orders
          </Link>
        </div>
      </div>
    );
  }

  const currentStatusIndex = statusSteps.findIndex(s => s.status === order.status);

  // Demo function to simulate status progression
  const simulateProgress = () => {
    const nextIndex = currentStatusIndex + 1;
    if (nextIndex < statusSteps.length) {
      updateOrderStatus(order.id, statusSteps[nextIndex].status);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-b from-christmas-darkGreen to-christmas-green">
      <div className="max-w-3xl mx-auto">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="text-7xl mb-4 animate-bounce">🎄</div>
          <h1 className="font-display text-4xl text-christmas-cream font-bold mb-3">
            Thank You, {order.customer.name}!
          </h1>
          <p className="text-christmas-cream/80 text-lg">
            Your Christmas feast is on its way! 🎁
          </p>
          <p className="text-christmas-gold font-mono text-lg mt-2">
            Order #{order.id}
          </p>
        </div>

        {/* Status Timeline */}
        <div className="bg-christmas-darkGreen/50 rounded-3xl p-6 md:p-8 border-2 border-christmas-gold/30 mb-8">
          <h2 className="font-display text-2xl text-christmas-cream font-bold mb-6 text-center">
            Order Status
          </h2>

          {/* Progress Track - Santa's Sleigh Journey */}
          <div className="relative mb-8">
            {/* Track Line */}
            <div className="absolute top-8 left-0 right-0 h-2 bg-christmas-darkGreen rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-christmas-red to-christmas-gold transition-all duration-500"
                style={{ width: `${((currentStatusIndex + 1) / statusSteps.length) * 100}%` }}
              />
            </div>

            {/* Snowflake decorations on track */}
            <div className="absolute top-6 left-0 right-0 flex justify-between pointer-events-none">
              {[...Array(10)].map((_, i) => (
                <span key={i} className="text-white/30 text-xs">❄️</span>
              ))}
            </div>

            {/* Status Steps */}
            <div className="relative flex justify-between">
              {statusSteps.map((step, index) => {
                const isCompleted = index <= currentStatusIndex;
                const isCurrent = index === currentStatusIndex;

                return (
                  <div key={step.status} className="flex flex-col items-center">
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl transition-all ${
                        isCompleted
                          ? 'bg-christmas-gold text-christmas-darkGreen shadow-lg'
                          : 'bg-christmas-darkGreen text-christmas-cream/50 border-2 border-christmas-gold/30'
                      } ${isCurrent ? 'ring-4 ring-christmas-gold/50 animate-pulse' : ''}`}
                    >
                      {step.icon}
                    </div>
                    <p
                      className={`mt-2 text-sm font-medium text-center ${
                        isCompleted ? 'text-christmas-gold' : 'text-christmas-cream/50'
                      }`}
                    >
                      {step.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Santa's Sleigh Animation */}
          <div className="relative h-12 mb-4 overflow-hidden">
            <div
              className="absolute text-4xl transition-all duration-500"
              style={{
                left: `${((currentStatusIndex + 0.5) / statusSteps.length) * 100}%`,
                transform: 'translateX(-50%)',
              }}
            >
              🛷
            </div>
          </div>

          {/* Estimated Delivery */}
          <div className="text-center bg-christmas-green/30 rounded-xl p-4">
            <p className="text-christmas-cream/80">
              <span className="text-2xl mr-2">⏱️</span>
              Estimated delivery: <strong className="text-christmas-gold">{order.estimatedDelivery}</strong>
            </p>
          </div>

          {/* Demo: Simulate Progress Button */}
          {currentStatusIndex < statusSteps.length - 1 && (
            <button
              onClick={simulateProgress}
              className="mt-4 w-full bg-christmas-green/50 hover:bg-christmas-green text-christmas-cream py-3 rounded-xl font-medium transition-all"
            >
              🎬 Demo: Advance to Next Status
            </button>
          )}
        </div>

        {/* Order Details */}
        <div className="bg-christmas-darkGreen/50 rounded-2xl p-6 border border-christmas-gold/20 mb-6">
          <h2 className="font-display text-xl text-christmas-cream font-bold mb-4 flex items-center gap-2">
            <span>📦</span>
            Order Details
          </h2>

          <div className="space-y-4">
            {/* Delivery Address */}
            <div>
              <p className="text-christmas-cream/60 text-sm">Delivery Address</p>
              <p className="text-christmas-cream">{order.customer.address}</p>
            </div>

            {/* Items */}
            <div>
              <p className="text-christmas-cream/60 text-sm mb-2">Items Ordered</p>
              <div className="space-y-2">
                {order.items.map((item) => (
                  <div key={item.dish.id} className="flex justify-between text-christmas-cream">
                    <span>
                      {item.quantity}x {item.dish.name}
                      {item.size && <span className="text-christmas-cream/60"> ({item.size})</span>}
                    </span>
                    <span>${(item.dish.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gift Message */}
            {order.giftMessage && (
              <div className="bg-christmas-green/30 rounded-xl p-4">
                <p className="text-christmas-cream/60 text-sm mb-1">🎁 Gift Message</p>
                <p className="text-christmas-cream italic">"{order.giftMessage}"</p>
              </div>
            )}

            {/* Total */}
            <div className="border-t border-christmas-gold/30 pt-4">
              <div className="flex justify-between text-christmas-cream/80">
                <span>Subtotal</span>
                <span>${(order.total - order.deliveryFee).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-christmas-cream/80">
                <span>Delivery Fee</span>
                <span>${order.deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-christmas-gold font-bold text-xl mt-2">
                <span>Total Paid</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/orders"
            className="flex items-center justify-center gap-2 bg-christmas-green/50 hover:bg-christmas-green text-christmas-cream px-6 py-3 rounded-full font-semibold transition-all"
          >
            <span>📜</span>
            View All Orders
          </Link>
          <Link
            to="/menu"
            className="flex items-center justify-center gap-2 bg-christmas-red hover:bg-christmas-darkRed text-white px-6 py-3 rounded-full font-semibold transition-all"
          >
            <span>🍽️</span>
            Order Again
          </Link>
        </div>
      </div>
    </div>
  );
}

