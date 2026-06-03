"use client";

import Link from "next/link";
import { ShoppingCart, Scale, Search, User } from "lucide-react";
import { useCartStore } from "../../store/useCartStore";
import { useCompareStore } from "../../store/useCompareStore";
import { useEffect, useState } from "react";

export default function Navbar() {
  const cartItems = useCartStore((state) => state.items);
  const compareItems = useCompareStore((state) => state.products);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full top-0 z-40 transition-all duration-300 ${isScrolled ? "glass shadow-sm border-b border-gray-200" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center space-x-reverse space-x-1 tracking-widest">
              <span className={`text-2xl font-light ${isScrolled ? "text-[var(--color-eshk-primary)]" : "text-[var(--color-eshk-primary)]"}`}>عُشَّ</span>
              <span className={`text-2xl font-light ${isScrolled ? "text-[var(--color-eshk-accent)]" : "text-[var(--color-eshk-accent)]"}`}>ك</span>
            </Link>
          </div>

          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex space-x-reverse space-x-8 items-center">
            <Link href="/" className="text-sm font-medium text-gray-600 hover:text-[var(--color-eshk-accent)] transition-colors">الرئيسية</Link>
            <Link href="/products" className="text-sm font-medium text-gray-600 hover:text-[var(--color-eshk-accent)] transition-colors">التسوق</Link>
            <Link href="/compare" className="text-sm font-medium text-gray-600 hover:text-[var(--color-eshk-accent)] transition-colors">المقارنة الذكية</Link>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-reverse space-x-6">
            <button className="text-gray-600 hover:text-[var(--color-eshk-accent)] transition-colors">
              <Search size={22} strokeWidth={1.5} />
            </button>
            <Link href="/auth/register" className="text-gray-600 hover:text-[var(--color-eshk-accent)] transition-colors">
              <User size={22} strokeWidth={1.5} />
            </Link>
            
            <Link href="/compare" className="text-gray-600 hover:text-[var(--color-eshk-accent)] transition-colors relative">
              <Scale size={22} strokeWidth={1.5} />
              {compareItems.length > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-[var(--color-eshk-primary)] text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
                  {compareItems.length}
                </span>
              )}
            </Link>

            <Link href="/cart" className="text-gray-600 hover:text-[var(--color-eshk-accent)] transition-colors relative">
              <ShoppingCart size={22} strokeWidth={1.5} />
              {cartItems.length > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-[var(--color-eshk-accent)] text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center">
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
