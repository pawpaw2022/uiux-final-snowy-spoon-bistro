import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

export default function OwnerDashboard() {
  const { state } = useApp();

  // Calculate stats
  const todayOrders = state.orders.filter(order => {
    const orderDate = new Date(order.createdAt);
    const today = new Date();
    return orderDate.toDateString() === today.toDateString();
  });

  const todayRevenue = todayOrders.reduce((sum, order) => sum + order.total, 0);

  // Find most popular dish
  const dishCounts: Record<string, { name: string; count: number }> = {};
  state.orders.forEach(order => {
    order.items.forEach(item => {
      if (!dishCounts[item.dish.id]) {
        dishCounts[item.dish.id] = { name: item.dish.name, count: 0 };
      }
      dishCounts[item.dish.id].count += item.quantity;
    });
  });

  const mostPopular = Object.values(dishCounts).sort((a, b) => b.count - a.count)[0];

  const statusColors: Record<string, string> = {
    'received': 'bg-blue-500',
    'cooking': 'bg-orange-500',
    'packed': 'bg-purple-500',
    'on-the-sleigh': 'bg-christmas-gold',
    'delivered': 'bg-green-500',
  };

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-b from-christmas-darkGreen to-christmas-green">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-4xl text-christmas-cream font-bold mb-2 flex items-center gap-3">
            <span>👨‍🍳</span>
            Owner Dashboard
          </h1>
          <p className="text-christmas-cream/70">
            Welcome back, Chef Wei! Here's your restaurant at a glance.
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Orders Today */}
          <div className="bg-christmas-darkGreen/50 rounded-2xl p-6 border border-christmas-gold/20 relative overflow-hidden">
            <div className="absolute top-2 right-2 text-4xl opacity-20">📦</div>
            <p className="text-christmas-cream/60 mb-1">Orders Today</p>
            <p className="text-4xl font-bold text-christmas-cream mb-2">
              {todayOrders.length}
            </p>
            <div className="flex items-center gap-2 text-sm text-christmas-green">
              <span>📈</span>
              <span>Active orders: {todayOrders.filter(o => o.status !== 'delivered').length}</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-christmas-gold/30">
              <div className="h-full bg-christmas-gold" style={{ width: `${Math.min(todayOrders.length * 10, 100)}%` }}></div>
            </div>
          </div>

          {/* Revenue Today */}
          <div className="bg-christmas-darkGreen/50 rounded-2xl p-6 border border-christmas-gold/20 relative overflow-hidden">
            <div className="absolute top-2 right-2 text-4xl opacity-20">💰</div>
            <div className="absolute top-3 right-3 text-xl">🎄</div>
            <p className="text-christmas-cream/60 mb-1">Revenue Today</p>
            <p className="text-4xl font-bold text-christmas-gold mb-2">
              ${todayRevenue.toFixed(2)}
            </p>
            <div className="flex items-center gap-2 text-sm text-christmas-cream/60">
              <span>💵</span>
              <span>Avg order: ${todayOrders.length > 0 ? (todayRevenue / todayOrders.length).toFixed(2) : '0.00'}</span>
            </div>
          </div>

          {/* Most Popular */}
          <div className="bg-christmas-darkGreen/50 rounded-2xl p-6 border border-christmas-gold/20 relative overflow-hidden">
            <div className="absolute top-2 right-2 text-4xl opacity-20">⭐</div>
            <p className="text-christmas-cream/60 mb-1">Most Popular Today</p>
            <p className="text-2xl font-bold text-christmas-cream mb-2 truncate">
              {mostPopular?.name || 'No orders yet'}
            </p>
            {mostPopular && (
              <div className="flex items-center gap-2 text-sm text-christmas-gold">
                <span>🔥</span>
                <span>{mostPopular.count} orders</span>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Link
            to="/owner/orders"
            className="bg-christmas-red hover:bg-christmas-darkRed text-white p-6 rounded-2xl transition-all hover:scale-[1.01] flex items-center gap-4"
          >
            <span className="text-4xl">📋</span>
            <div>
              <h3 className="font-bold text-lg">Manage Orders</h3>
              <p className="text-white/80 text-sm">View and update order statuses</p>
            </div>
          </Link>
          <Link
            to="/owner/menu"
            className="bg-christmas-gold hover:bg-yellow-500 text-christmas-darkGreen p-6 rounded-2xl transition-all hover:scale-[1.01] flex items-center gap-4"
          >
            <span className="text-4xl">🍽️</span>
            <div>
              <h3 className="font-bold text-lg">Menu & AI Assistant</h3>
              <p className="text-christmas-darkGreen/80 text-sm">Edit menu and generate descriptions</p>
            </div>
          </Link>
        </div>

        {/* Latest Orders */}
        <div className="bg-christmas-darkGreen/50 rounded-2xl p-6 border border-christmas-gold/20">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-2xl text-christmas-cream font-bold flex items-center gap-2">
              <span>📦</span>
              Latest Orders
            </h2>
            <Link
              to="/owner/orders"
              className="text-christmas-gold hover:text-christmas-cream transition-colors font-medium"
            >
              View All →
            </Link>
          </div>

          {state.orders.length === 0 ? (
            <div className="text-center py-8">
              <span className="text-5xl mb-4 block">📭</span>
              <p className="text-christmas-cream/70">No orders yet. They'll appear here!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {state.orders.slice(0, 5).map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between bg-christmas-darkGreen/30 rounded-xl p-4 hover:bg-christmas-darkGreen/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${statusColors[order.status]}`}></div>
                    <div>
                      <p className="text-christmas-cream font-semibold">
                        {order.id}
                      </p>
                      <p className="text-christmas-cream/60 text-sm">
                        {order.customer.name} • {order.items.length} items
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-christmas-gold font-bold">
                      ${order.total.toFixed(2)}
                    </p>
                    <p className="text-christmas-cream/60 text-sm capitalize">
                      {order.status.replace('-', ' ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

