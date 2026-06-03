"use client";

import SplashScreen from "../components/SplashScreen";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ProductCard from "../components/ProductCard";
import { PRODUCTS } from "../data/dummy";
import Link from "next/link";
import { ArrowLeft, UtensilsCrossed, Coffee, Wind, Sofa } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <SplashScreen>
      <Navbar />
      <main className="flex-1 bg-[var(--color-eshk-background)]">
        {/* Premium Hero Section */}
        <div className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80')" }}
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-eshk-primary)]/80 via-transparent to-black/30" />
          
          {/* Glassmorphism Content Box */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="relative z-10 glass px-8 py-16 md:px-16 md:py-20 mx-4 max-w-3xl rounded-3xl text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-[var(--color-eshk-primary)] mb-6 leading-tight">
              تفاصيل تصنع <br/> 
              <span className="font-bold text-[var(--color-eshk-accent)]">فخامة منزلك</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 font-light mb-10 max-w-xl mx-auto leading-relaxed">
              تسوّق أرقى الأدوات المنزلية وقارن بين أفضل الماركات العالمية لتجهيز مساحتك الخاصة بذكاء وأناقة.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/products" className="bg-[var(--color-eshk-primary)] text-white font-medium py-4 px-10 rounded-xl hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl">
                استكشف المجموعات
              </Link>
              <Link href="/compare" className="bg-white/50 backdrop-blur-sm text-[var(--color-eshk-primary)] font-medium py-4 px-10 rounded-xl border border-[var(--color-eshk-primary)]/20 hover:bg-white/80 transition-all">
                المقارنة الذكية
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Categories Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-[0.2em] text-[var(--color-eshk-accent)] font-semibold mb-3">التصنيفات</h2>
            <h3 className="text-3xl font-light text-[var(--color-eshk-primary)]">اكتشف مساحاتك</h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: UtensilsCrossed, name: "المطبخ والطبخ", img: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500&q=80" },
              { icon: Coffee, name: "أدوات السفرة", img: "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=500&q=80" },
              { icon: Wind, name: "الأجهزة الكهربائية", img: "https://images.unsplash.com/photo-1585659722983-3a6750f2fd82?w=500&q=80" },
              { icon: Sofa, name: "الديكور والزينة", img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=500&q=80" },
            ].map((cat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer text-center"
              >
                <div className="relative h-48 md:h-64 rounded-2xl overflow-hidden mb-4 shadow-sm">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                  <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700" style={{ backgroundImage: `url('${cat.img}')` }} />
                  <div className="absolute inset-0 flex items-center justify-center z-20">
                    <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                      <cat.icon strokeWidth={1} size={28} />
                    </div>
                  </div>
                </div>
                <h4 className="text-lg font-medium text-[var(--color-eshk-primary)]">{cat.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        <div className="bg-white py-24 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-sm uppercase tracking-[0.2em] text-[var(--color-eshk-accent)] font-semibold mb-3">المختارات</h2>
                <h3 className="text-3xl font-light text-[var(--color-eshk-primary)]">القطع الأكثر طلباً</h3>
              </div>
              <Link href="/products" className="hidden md:flex items-center gap-2 text-sm font-medium text-[var(--color-eshk-primary)] hover:text-[var(--color-eshk-accent)] transition-colors group pb-2 border-b border-transparent hover:border-[var(--color-eshk-accent)]">
                عرض التشكيلة كاملة
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
              {featuredProducts.map((product, idx) => (
                <div key={product.id} className={`delay-[${idx * 100}ms]`}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
            
            <div className="mt-12 text-center md:hidden">
              <Link href="/products" className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-eshk-primary)] border-b border-[var(--color-eshk-primary)] pb-1">
                عرض التشكيلة كاملة
                <ArrowLeft size={16} />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </SplashScreen>
  );
}
