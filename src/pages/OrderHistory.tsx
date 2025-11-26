import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const statusLabels: Record<string, { label: string; color: string; icon: string }> = {
  'received': { label: 'Received', color: 'bg-blue-500', icon: '📋' },
  'cooking': { label: 'Cooking', color: 'bg-orange-500', icon: '👨‍🍳' },
  'packed': { label: 'Packed', color: 'bg-purple-500', icon: '🎁' },
  'on-the-sleigh': { label: 'On the Way', color: 'bg-christmas-gold', icon: '🛷' },
  'delivered': { label: 'Delivered', color: 'bg-green-500', icon: '✅' },
};

export default function OrderHistory() {
  const { state, reorder } = useApp();
  const navigate = useNavigate();

  const handleReorder = (orderId: string) => {
    const order = state.orders.find(o => o.id === orderId);
    if (order) {
      reorder(order.items);
      navigate('/cart');
    }
  };

  if (state.orders.length === 0) {
    return (
      <div className="min-h-screen py-16 px-4 bg-gradient-to-b from-christmas-darkGreen to-christmas-green flex items-center justify-center">
        <div className="text-center">
          <div className="text-8xl mb-6">📜</div>
          <h1 className="font-display text-3xl text-christmas-cream font-bold mb-4">
            No Orders Yet
          </h1>
          <p className="text-christmas-cream/70 mb-8 max-w-md mx-auto">
            Start your first Snowy Spoon Christmas feast! Our delicious dishes are waiting for you.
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
          <span className="text-5xl mb-4 block">📜</span>
          <h1 className="font-display text-4xl text-christmas-cream font-bold">
            Your Past Feasts
          </h1>
          <p className="text-christmas-cream/70 mt-2">
            View your order history and easily reorder your favorites
          </p>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {state.orders.map((order) => {
            const status = statusLabels[order.status];
            const orderDate = new Date(order.createdAt);

            return (
              <div
                key={order.id}
                className="bg-christmas-darkGreen/50 rounded-2xl overflow-hidden border border-christmas-gold/20 hover:border-christmas-gold/40 transition-all"
              >
                {/* Order Header */}
                <div className="bg-christmas-green/30 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">🗓️</span>
                      <div>
                        <p className="text-christmas-cream font-semibold">
                          {orderDate.toLocaleDateString('en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                        <p className="text-christmas-cream/60 text-sm">
                          {orderDate.toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </div>
                    <span className="text-christmas-gold font-mono">
                      #{order.id}
                    </span>
                  </div>

                  <div className={`px-4 py-2 rounded-full ${status.color} text-white text-sm font-semibold flex items-center gap-2`}>
                    <span>{status.icon}</span>
                    {status.label}
                    {order.status === 'delivered' && <span>❄️</span>}
                  </div>
                </div>

                {/* Order Content */}
                <div className="p-6">
                  {/* Items Preview */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {order.items.slice(0, 3).map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 bg-christmas-darkGreen/50 rounded-full px-3 py-1"
                      >
                        <img
                          src={item.dish.image}
                          alt={item.dish.name}
                          className="w-6 h-6 rounded-full object-cover"
                        />
                        <span className="text-christmas-cream text-sm">
                          {item.quantity}x {item.dish.name}
                        </span>
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <span className="text-christmas-cream/60 text-sm px-3 py-1">
                        +{order.items.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Total and Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-christmas-cream/60 text-sm">Total</p>
                      <p className="text-christmas-gold font-bold text-xl">
                        ${order.total.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <Link
                        to={`/order/${order.id}/confirmation`}
                        className="px-5 py-2 rounded-full bg-christmas-green/50 hover:bg-christmas-green text-christmas-cream font-medium transition-all flex items-center gap-2"
                      >
                        <span>👁️</span>
                        View Details
                      </Link>
                      <button
                        onClick={() => handleReorder(order.id)}
                        className="px-5 py-2 rounded-full bg-christmas-red hover:bg-christmas-darkRed text-white font-medium transition-all flex items-center gap-2"
                      >
                        <span>🔄</span>
                        Reorder
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Back to Menu */}
        <div className="mt-8 text-center">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-christmas-gold hover:text-christmas-cream transition-colors font-semibold"
          >
            <span>🍽️</span>
            Browse Menu
          </Link>
        </div>
      </div>
    </div>
  );
}

