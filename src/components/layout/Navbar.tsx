"use client";

import Link from "next/link";
import { ShoppingCart, Scale, Search, User } from "lucide-react";
import { useCartStore } from "../../store/useCartStore";
import { useCompareStore } from "../../store/useCompareStore";

export default function Navbar() {
  const cartItems = useCartStore((state) => state.items);
  const compareItems = useCompareStore((state) => state.products);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center space-x-reverse space-x-1">
              <span className="text-3xl font-bold text-[var(--color-eshk-orange)]">عُشَّ</span>
              <span className="text-3xl font-bold text-[var(--color-eshk-teal)]">ك</span>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8 hidden md:flex">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="ابحث عن المنتجات، الماركات..."
                className="w-full bg-gray-50 border border-gray-200 rounded-full py-2 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-[var(--color-eshk-teal)] transition-all"
              />
              <div className="absolute right-3 top-2.5 text-gray-400">
                <Search size={20} />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-reverse space-x-6">
            <Link href="/auth/register" className="text-gray-600 hover:text-[var(--color-eshk-orange)] transition-colors flex flex-col items-center">
              <User size={24} />
              <span className="text-xs mt-1">حسابي</span>
            </Link>
            
            <Link href="/compare" className="text-gray-600 hover:text-[var(--color-eshk-orange)] transition-colors flex flex-col items-center relative">
              <Scale size={24} />
              {compareItems.length > 0 && (
                <span className="absolute -top-1 -right-2 bg-[var(--color-eshk-pink)] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {compareItems.length}
                </span>
              )}
              <span className="text-xs mt-1">مقارنة</span>
            </Link>

            <Link href="/cart" className="text-gray-600 hover:text-[var(--color-eshk-orange)] transition-colors flex flex-col items-center relative">
              <ShoppingCart size={24} />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-2 bg-[var(--color-eshk-orange)] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
              <span className="text-xs mt-1">السلة</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
