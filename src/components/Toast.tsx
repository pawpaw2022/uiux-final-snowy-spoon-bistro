import React from 'react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { state } = useApp();

  if (!state.toast?.visible) return null;

  return (
    <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 toast">
      <div className="bg-christmas-green border-2 border-christmas-gold text-christmas-cream px-6 py-3 rounded-full shadow-lg flex items-center gap-2">
        <span className="text-xl">🎁</span>
        <span className="font-medium">{state.toast.message}</span>
      </div>
    </div>
  );
}

