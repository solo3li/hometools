import SplashScreen from "../components/SplashScreen";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ProductCard from "../components/ProductCard";
import { PRODUCTS } from "../data/dummy";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function Home() {
  // Select a few featured products for home page
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <SplashScreen>
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <div className="bg-[var(--color-eshk-orange)] text-white overflow-hidden relative">
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1600&q=80')] bg-cover bg-center" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
                قارن، وفّر، وافرش <span className="text-white underline decoration-4 underline-offset-8">عُشَّك</span> بذكاء.
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-10">
                المنصة الأولى لمقارنة أسعار ومواصفات الأدوات المنزلية من أكبر المستوردين والشركات. 
                اكتشف أفضل العروض في مكان واحد.
              </p>
              <div className="flex gap-4">
                <Link href="/products" className="bg-white hover:bg-gray-100 text-[var(--color-eshk-orange)] font-bold py-3 px-8 rounded-lg transition-colors text-lg shadow-sm">
                  تسوق الآن
                </Link>
                <Link href="/compare" className="bg-white/20 hover:bg-white/30 text-white font-bold py-3 px-8 rounded-lg border border-white/40 transition-colors text-lg">
                  جرب المقارنة
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Products */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">عروض مميزة للعرائس</h2>
              <p className="text-gray-500">اخترنا لكِ أفضل الأدوات بأقل الأسعار في السوق</p>
            </div>
            <Link href="/products" className="text-[var(--color-eshk-teal)] font-medium hover:text-teal-700 flex items-center gap-1 group">
              عرض الكل
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </SplashScreen>
  );
}
