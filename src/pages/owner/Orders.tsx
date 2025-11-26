import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Order, OrderStatus } from '../../types';

const statusOptions: { value: OrderStatus; label: string; icon: string }[] = [
  { value: 'received', label: 'Received', icon: '📋' },
  { value: 'cooking', label: 'Cooking', icon: '👨‍🍳' },
  { value: 'packed', label: 'Packed', icon: '🎁' },
  { value: 'on-the-sleigh', label: 'On the Sleigh', icon: '🛷' },
  { value: 'delivered', label: 'Delivered', icon: '✅' },
];

const statusColors: Record<OrderStatus, string> = {
  'received': 'bg-blue-500',
  'cooking': 'bg-orange-500',
  'packed': 'bg-purple-500',
  'on-the-sleigh': 'bg-christmas-gold text-christmas-darkGreen',
  'delivered': 'bg-green-500',
};

export default function OwnerOrders() {
  const { state, updateOrderStatus } = useApp();
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = state.orders.filter(order => {
    if (filter === 'active') return order.status !== 'delivered';
    if (filter === 'completed') return order.status === 'delivered';
    return true;
  });

  const getTimeSince = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - new Date(date).getTime()) / 1000 / 60);
    if (diff < 1) return 'Just now';
    if (diff < 60) return `${diff} min ago`;
    return `${Math.floor(diff / 60)}h ${diff % 60}m ago`;
  };

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-b from-christmas-darkGreen to-christmas-green">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-4xl text-christmas-cream font-bold mb-2 flex items-center gap-3">
            <span>📋</span>
            Orders Management
          </h1>
          <p className="text-christmas-cream/70">
            View and manage all incoming orders in real time
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6">
          {[
            { value: 'all', label: 'All Orders' },
            { value: 'active', label: 'Active' },
            { value: 'completed', label: 'Completed' },
          ].map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value as typeof filter)}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                filter === f.value
                  ? 'bg-christmas-gold text-christmas-darkGreen'
                  : 'bg-christmas-darkGreen/50 text-christmas-cream border border-christmas-gold/30 hover:border-christmas-gold'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Orders List */}
          <div className="lg:col-span-2">
            {filteredOrders.length === 0 ? (
              <div className="bg-christmas-darkGreen/50 rounded-2xl p-8 text-center border border-christmas-gold/20">
                <span className="text-6xl mb-4 block">📭</span>
                <p className="text-christmas-cream/70">No orders found</p>
              </div>
            ) : (
              <div className="bg-christmas-darkGreen/50 rounded-2xl border border-christmas-gold/20 overflow-hidden">
                <table className="w-full">
                  <thead className="bg-christmas-darkGreen">
                    <tr>
                      <th className="text-left text-christmas-cream/70 font-medium p-4">Order</th>
                      <th className="text-left text-christmas-cream/70 font-medium p-4 hidden md:table-cell">Customer</th>
                      <th className="text-left text-christmas-cream/70 font-medium p-4">Total</th>
                      <th className="text-left text-christmas-cream/70 font-medium p-4">Status</th>
                      <th className="text-left text-christmas-cream/70 font-medium p-4 hidden md:table-cell">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr
                        key={order.id}
                        onClick={() => setSelectedOrder(order)}
                        className={`border-t border-christmas-gold/10 hover:bg-christmas-darkGreen/30 cursor-pointer transition-colors ${
                          selectedOrder?.id === order.id ? 'bg-christmas-darkGreen/50' : ''
                        }`}
                      >
                        <td className="p-4">
                          <p className="text-christmas-cream font-semibold">{order.id}</p>
                          <p className="text-christmas-cream/60 text-sm md:hidden">
                            {order.customer.name}
                          </p>
                        </td>
                        <td className="p-4 hidden md:table-cell">
                          <p className="text-christmas-cream">{order.customer.name}</p>
                          <p className="text-christmas-cream/60 text-sm truncate max-w-[150px]">
                            {order.customer.address}
                          </p>
                        </td>
                        <td className="p-4">
                          <p className="text-christmas-gold font-bold">${order.total.toFixed(2)}</p>
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-sm font-medium text-white ${statusColors[order.status]}`}>
                            {statusOptions.find(s => s.value === order.status)?.icon}{' '}
                            <span className="hidden sm:inline">
                              {statusOptions.find(s => s.value === order.status)?.label}
                            </span>
                          </span>
                        </td>
                        <td className="p-4 hidden md:table-cell">
                          <p className="text-christmas-cream/60 text-sm">
                            {getTimeSince(order.createdAt)}
                          </p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Order Details Panel */}
          <div className="lg:col-span-1">
            {selectedOrder ? (
              <div className="bg-christmas-darkGreen/50 rounded-2xl p-6 border-2 border-christmas-gold/30 sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-xl text-christmas-cream font-bold">
                    Order Details
                  </h2>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="text-christmas-cream/60 hover:text-christmas-cream"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-christmas-cream/60 text-sm">Order ID</p>
                    <p className="text-christmas-gold font-mono">{selectedOrder.id}</p>
                  </div>

                  <div>
                    <p className="text-christmas-cream/60 text-sm">Customer</p>
                    <p className="text-christmas-cream font-semibold">{selectedOrder.customer.name}</p>
                    <p className="text-christmas-cream/80 text-sm">{selectedOrder.customer.phone}</p>
                  </div>

                  <div>
                    <p className="text-christmas-cream/60 text-sm">Delivery Address</p>
                    <p className="text-christmas-cream">{selectedOrder.customer.address}</p>
                  </div>

                  {selectedOrder.giftMessage && (
                    <div className="bg-christmas-green/30 rounded-xl p-3">
                      <p className="text-christmas-cream/60 text-sm mb-1">🎁 Gift Message</p>
                      <p className="text-christmas-cream italic">"{selectedOrder.giftMessage}"</p>
                    </div>
                  )}

                  <div>
                    <p className="text-christmas-cream/60 text-sm mb-2">Items</p>
                    <div className="space-y-2">
                      {selectedOrder.items.map((item, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span className="text-christmas-cream">
                            {item.quantity}x {item.dish.name}
                          </span>
                          <span className="text-christmas-cream/80">
                            ${(item.dish.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-christmas-gold/30 pt-4">
                    <div className="flex justify-between text-christmas-gold font-bold">
                      <span>Total</span>
                      <span>${selectedOrder.total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Status Update */}
                  <div>
                    <p className="text-christmas-cream/60 text-sm mb-2">Update Status</p>
                    <select
                      value={selectedOrder.status}
                      onChange={(e) => {
                        updateOrderStatus(selectedOrder.id, e.target.value as OrderStatus);
                        setSelectedOrder({
                          ...selectedOrder,
                          status: e.target.value as OrderStatus,
                        });
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-christmas-darkGreen border border-christmas-gold/30 text-christmas-cream focus:border-christmas-gold focus:outline-none transition-colors"
                    >
                      {statusOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.icon} {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Quick Status Buttons */}
                  {selectedOrder.status !== 'delivered' && (
                    <div className="grid grid-cols-2 gap-2">
                      {statusOptions
                        .slice(statusOptions.findIndex(s => s.value === selectedOrder.status) + 1)
                        .slice(0, 2)
                        .map((option) => (
                          <button
                            key={option.value}
                            onClick={() => {
                              updateOrderStatus(selectedOrder.id, option.value);
                              setSelectedOrder({
                                ...selectedOrder,
                                status: option.value,
                              });
                            }}
                            className="px-3 py-2 rounded-xl bg-christmas-green/50 hover:bg-christmas-green text-christmas-cream text-sm font-medium transition-all flex items-center justify-center gap-1"
                          >
                            <span>{option.icon}</span>
                            {option.label}
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-christmas-darkGreen/50 rounded-2xl p-8 border border-christmas-gold/20 text-center">
                <span className="text-5xl mb-4 block">👆</span>
                <p className="text-christmas-cream/70">
                  Select an order to view details
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

