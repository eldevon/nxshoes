'use client'

import { ShoppingCart, User } from 'lucide-react'

interface HeaderProps {
  cartItemsCount: number;
  onCartOpen: () => void;
}

export default function Header({ cartItemsCount, onCartOpen }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900">ShoesStore</h1>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-500 hover:text-gray-900">Men</a>
            <a href="#" className="text-gray-500 hover:text-gray-900">Women</a>
            <a href="#" className="text-gray-500 hover:text-gray-900">Kids</a>
            <a href="#" className="text-gray-500 hover:text-gray-900">Sale</a>
          </nav>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-gray-500">
              <User size={20} />
            </button>
            <button
              onClick={onCartOpen}
              className="p-2 text-gray-400 hover:text-gray-500 relative"
            >
              <ShoppingCart size={20} />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

