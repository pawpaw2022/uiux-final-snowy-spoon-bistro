import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAiMenuCopyAssistant } from '../../hooks/useAi';
import { MenuItem } from '../../types';

export default function MenuEditor() {
  const { state, updateMenuItem } = useApp();
  const { loading, result, generateCopy, setResult } = useAiMenuCopyAssistant();

  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [editedDescription, setEditedDescription] = useState('');
  const [aiStyle, setAiStyle] = useState<'appealing' | 'christmas' | 'translate-en' | 'translate-cn'>('appealing');

  const handleEdit = (item: MenuItem) => {
    setSelectedItem(item);
    setEditedDescription(item.description);
    setResult(null);
  };

  const handleSave = () => {
    if (selectedItem) {
      updateMenuItem({
        ...selectedItem,
        description: editedDescription,
      });
      setSelectedItem(null);
    }
  };

  const handleGenerateAi = async () => {
    if (selectedItem) {
      await generateCopy({
        dishName: selectedItem.name,
        currentDescription: editedDescription,
        style: aiStyle,
      });
    }
  };

  const handleApplyAiResult = () => {
    if (result) {
      setEditedDescription(result.improved);
      setResult(null);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 bg-gradient-to-b from-christmas-darkGreen to-christmas-green">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-4xl text-christmas-cream font-bold mb-2 flex items-center gap-3">
            <span>🍽️</span>
            Menu & AI Copy Assistant
          </h1>
          <p className="text-christmas-cream/70">
            Edit your menu items and use AI to create compelling descriptions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Menu List */}
          <div className="bg-christmas-darkGreen/50 rounded-2xl border border-christmas-gold/20 overflow-hidden">
            <div className="p-4 bg-christmas-darkGreen border-b border-christmas-gold/20">
              <h2 className="font-display text-xl text-christmas-cream font-bold">
                Menu Items
              </h2>
            </div>
            <div className="max-h-[600px] overflow-y-auto">
              {state.menuItems.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-4 p-4 border-b border-christmas-gold/10 hover:bg-christmas-darkGreen/30 transition-colors ${
                    selectedItem?.id === item.id ? 'bg-christmas-darkGreen/50' : ''
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-christmas-cream font-semibold truncate">
                        {item.name}
                      </h3>
                      {item.isChristmasSpecial && (
                        <span className="text-xs bg-christmas-red text-white px-2 py-0.5 rounded-full">
                          ⭐ Special
                        </span>
                      )}
                    </div>
                    <p className="text-christmas-cream/60 text-sm truncate">
                      {item.category}
                    </p>
                    <p className="text-christmas-gold font-bold">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateMenuItem({ ...item, isAvailable: !item.isAvailable })}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                        item.isAvailable
                          ? 'bg-green-500 text-white'
                          : 'bg-christmas-cream/20 text-christmas-cream/60'
                      }`}
                    >
                      {item.isAvailable ? '✓ Available' : 'Hidden'}
                    </button>
                    <button
                      onClick={() => handleEdit(item)}
                      className="px-3 py-1 rounded-full bg-christmas-gold text-christmas-darkGreen text-sm font-medium hover:bg-yellow-500 transition-all"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Edit Panel + AI Assistant */}
          <div>
            {selectedItem ? (
              <div className="space-y-6">
                {/* Edit Form */}
                <div className="bg-christmas-darkGreen/50 rounded-2xl p-6 border-2 border-christmas-gold/30">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display text-xl text-christmas-cream font-bold">
                      Edit: {selectedItem.name}
                    </h2>
                    <button
                      onClick={() => setSelectedItem(null)}
                      className="text-christmas-cream/60 hover:text-christmas-cream text-xl"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-christmas-cream/80 text-sm mb-2">
                        Description
                      </label>
                      <textarea
                        value={editedDescription}
                        onChange={(e) => setEditedDescription(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-christmas-darkGreen border border-christmas-gold/30 text-christmas-cream focus:border-christmas-gold focus:outline-none transition-colors resize-none"
                        rows={4}
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="christmas-special"
                        checked={selectedItem.isChristmasSpecial}
                        onChange={(e) => setSelectedItem({
                          ...selectedItem,
                          isChristmasSpecial: e.target.checked,
                        })}
                        className="w-4 h-4"
                      />
                      <label htmlFor="christmas-special" className="text-christmas-cream text-sm">
                        Mark as Christmas Special ⭐
                      </label>
                    </div>

                    <button
                      onClick={handleSave}
                      className="w-full bg-christmas-green hover:bg-christmas-darkGreen text-white py-3 rounded-xl font-bold transition-all"
                    >
                      💾 Save Changes
                    </button>
                  </div>
                </div>

                {/* AI Copy Assistant */}
                <div
                  className="bg-christmas-darkGreen/50 rounded-2xl p-6 border-2 border-christmas-gold/30"
                  style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ffd700\' fill-opacity=\'0.03\' fill-rule=\'evenodd\'%3E%3Cpath d=\'M0 40L40 0H20L0 20M40 40V20L20 40\'/%3E%3C/g%3E%3C/svg%3E")',
                  }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl">🎅</span>
                    <div>
                      <h3 className="font-display text-lg text-christmas-cream font-bold">
                        AI Copy Assistant
                      </h3>
                      <p className="text-christmas-cream/60 text-sm">
                        Let our AI elves help rewrite your menu!
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-christmas-cream/80 text-sm mb-2">
                        What would you like AI to do?
                      </label>
                      <select
                        value={aiStyle}
                        onChange={(e) => setAiStyle(e.target.value as typeof aiStyle)}
                        className="w-full px-4 py-3 rounded-xl bg-christmas-darkGreen border border-christmas-gold/30 text-christmas-cream focus:border-christmas-gold focus:outline-none transition-colors"
                      >
                        <option value="appealing">✨ Make it more appealing</option>
                        <option value="christmas">🎄 Add Christmas/winter vibe</option>
                        <option value="translate-en">🇺🇸 Translate to English</option>
                        <option value="translate-cn">🇨🇳 Translate to Chinese</option>
                      </select>
                    </div>

                    <button
                      onClick={handleGenerateAi}
                      disabled={loading}
                      className="w-full bg-christmas-gold hover:bg-yellow-500 disabled:bg-christmas-gold/50 text-christmas-darkGreen py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <span className="animate-spin">❄️</span>
                          AI elves are rewriting...
                        </>
                      ) : (
                        <>
                          <span>✍️</span>
                          Generate New Description
                        </>
                      )}
                    </button>

                    {/* AI Result */}
                    {result && (
                      <div className="bg-christmas-cream/10 rounded-xl p-4 border border-christmas-gold/30">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xl">📜</span>
                          <span className="text-christmas-cream font-semibold">AI Suggestion</span>
                        </div>
                        <p className="text-christmas-cream/90 text-sm mb-4 leading-relaxed">
                          {result.improved}
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={handleApplyAiResult}
                            className="flex-1 bg-christmas-green hover:bg-green-600 text-white py-2 rounded-lg font-medium transition-all text-sm"
                          >
                            ✓ Apply This
                          </button>
                          <button
                            onClick={() => setResult(null)}
                            className="flex-1 bg-christmas-cream/20 hover:bg-christmas-cream/30 text-christmas-cream py-2 rounded-lg font-medium transition-all text-sm"
                          >
                            ✕ Keep Original
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Santa's Writing Desk Decoration */}
                  <div className="mt-4 pt-4 border-t border-christmas-gold/20 flex items-center justify-center gap-4 text-christmas-cream/40">
                    <span>📜</span>
                    <span>✒️</span>
                    <span>🕯️</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-christmas-darkGreen/50 rounded-2xl p-8 border border-christmas-gold/20 text-center h-full flex flex-col items-center justify-center">
                <span className="text-6xl mb-4">📝</span>
                <h3 className="font-display text-xl text-christmas-cream font-bold mb-2">
                  Select an Item to Edit
                </h3>
                <p className="text-christmas-cream/70 max-w-sm">
                  Click on any menu item to edit its details and use AI to improve the description
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

