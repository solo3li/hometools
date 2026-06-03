"use client";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ProductCard from "../components/ProductCard";
import { PRODUCTS } from "../data/dummy";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Truck, ShieldCheck } from "lucide-react";

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-eshk-background)]">
      <Navbar />
      <main className="flex-1">
        
        {/* Clean Hero Banner */}
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="w-full md:w-1/2 text-right">
              <span className="inline-block py-1 px-3 rounded-full bg-emerald-50 text-[var(--color-eshk-primary)] text-sm font-medium mb-6">
                المنصة الأولى لمقارنة الأسعار
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6 tracking-tight">
                أدواتك المنزلية بأفضل سعر، 
                <span className="text-[var(--color-eshk-primary)] block mt-2">بكل بساطة وشفافية.</span>
              </h1>
              <p className="text-lg text-gray-500 mb-8 max-w-lg leading-relaxed">
                اكتشف، قارن، ووفر عند شراء الأدوات المنزلية. نجمع لك أفضل العروض من أقوى الشركات في مكان واحد.
              </p>
              <div className="flex gap-4">
                <Link href="/products" className="bg-[var(--color-eshk-primary)] text-white px-8 py-3 rounded-lg font-medium hover:bg-emerald-700 transition-colors">
                  تصفح المنتجات
                </Link>
                <Link href="/compare" className="bg-white text-gray-700 border border-gray-300 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  جرب المقارنة
                </Link>
              </div>
            </div>
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="relative w-full max-w-md aspect-square bg-emerald-50 rounded-full flex items-center justify-center p-8">
                <img 
                  src="https://images.unsplash.com/photo-1584990347449-a6ebaa31d9b4?w=500&q=80" 
                  alt="Home Tools" 
                  className="w-full h-full object-contain mix-blend-multiply" 
                />
              </div>
            </div>
          </div>
        </div>

        {/* Features Row */}
        <div className="border-b border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-[var(--color-eshk-primary)]">
                  <CheckCircle2 size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">مقارنة شفافة</h4>
                  <p className="text-sm text-gray-500">أسعار محدثة من جميع الشركات</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-[var(--color-eshk-primary)]">
                  <Truck size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">توصيل سريع</h4>
                  <p className="text-sm text-gray-500">من المستورد لباب بيتك</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-[var(--color-eshk-primary)]">
                  <ShieldCheck size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">جودة مضمونة</h4>
                  <p className="text-sm text-gray-500">علامات تجارية موثوقة أصلية</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">أحدث الإضافات</h2>
              <p className="text-gray-500">تشكيلة مختارة من أفضل العروض الحالية</p>
            </div>
            <Link href="/products" className="text-[var(--color-eshk-primary)] font-medium hover:underline flex items-center gap-1">
              عرض الكل
              <ArrowLeft size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
