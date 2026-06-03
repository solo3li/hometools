"use client";

import Link from "next/link";
import { ShoppingCart, Scale, Search, User } from "lucide-react";
import { useCartStore } from "../../store/useCartStore";
import { useCompareStore } from "../../store/useCompareStore";

export default function Navbar() {
  const cartItems = useCartStore((state) => state.items);
  const compareItems = useCompareStore((state) => state.products);

  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[var(--color-eshk-primary)] rounded-lg flex items-center justify-center text-white font-bold text-xl pb-1">ع</div>
            <span className="font-bold text-xl text-gray-900 tracking-tight">عُشَّك</span>
          </Link>

          {/* Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-gray-600 hover:text-[var(--color-eshk-primary)]">الرئيسية</Link>
            <Link href="/products" className="text-sm font-medium text-gray-600 hover:text-[var(--color-eshk-primary)]">جميع المنتجات</Link>
            <Link href="/compare" className="text-sm font-medium text-gray-600 hover:text-[var(--color-eshk-primary)]">المقارنة</Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-5">
            <button className="text-gray-500 hover:text-[var(--color-eshk-primary)] transition-colors">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <Link href="/auth/register" className="text-gray-500 hover:text-[var(--color-eshk-primary)] transition-colors">
              <User size={20} strokeWidth={1.5} />
            </Link>
            
            <Link href="/compare" className="text-gray-500 hover:text-[var(--color-eshk-primary)] transition-colors relative">
              <Scale size={20} strokeWidth={1.5} />
              {compareItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-[var(--color-eshk-primary)] text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {compareItems.length}
                </span>
              )}
            </Link>

            <Link href="/cart" className="text-gray-500 hover:text-[var(--color-eshk-primary)] transition-colors relative pl-4 border-l border-gray-200">
              <ShoppingCart size={20} strokeWidth={1.5} />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 right-2 bg-[var(--color-eshk-primary)] text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
