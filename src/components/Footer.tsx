import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-christmas-darkGreen border-t-4 border-christmas-gold mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🎄</span>
              <h3 className="font-display text-xl text-christmas-cream font-bold">
                Snowy Spoon Bistro
              </h3>
            </div>
            <p className="text-christmas-cream/70 text-sm">
              Warm Christmas comfort food, delivered with love to your doorstep.
              Family-owned since 2018.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg text-christmas-gold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/menu" className="text-christmas-cream/70 hover:text-christmas-gold transition-colors">
                  🍜 Full Menu
                </Link>
              </li>
              <li>
                <Link to="/ai-meal-elf" className="text-christmas-cream/70 hover:text-christmas-gold transition-colors">
                  🎅 AI Meal Elf
                </Link>
              </li>
              <li>
                <Link to="/orders" className="text-christmas-cream/70 hover:text-christmas-gold transition-colors">
                  📦 Track Order
                </Link>
              </li>
              <li>
                <Link to="/owner" className="text-christmas-cream/70 hover:text-christmas-gold transition-colors">
                  👨‍🍳 Owner Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg text-christmas-gold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-christmas-cream/70 text-sm">
              <li className="flex items-center gap-2">
                <span>📍</span>
                <span>123 Winter Lane, Chicago, IL</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <span>(312) 555-SNOW</span>
              </li>
              <li className="flex items-center gap-2">
                <span>🕐</span>
                <span>Mon-Sun: 11am - 10pm</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-christmas-green/50 mt-8 pt-6 text-center">
          <p className="text-christmas-cream/50 text-sm">
            © 2024 Snowy Spoon Bistro. Made with ❄️ for the holidays.
          </p>
        </div>
      </div>
    </footer>
  );
}

