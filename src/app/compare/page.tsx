import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import ComparisonTable from "../../components/ComparisonTable";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ComparePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/products" className="text-gray-400 hover:text-[var(--color-eshk-orange)] transition-colors">
              <ArrowRight size={24} />
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">المقارنة الذكية</h1>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
            <p className="text-gray-600 mb-4">
              من خلال جدول المقارنة الذكي، يمكنك اختيار أفضل عرض من حيث السعر، المواصفات، ومدة الضمان 
              لاتخاذ قرار الشراء الأذكى.
            </p>
            <div className="flex items-center gap-2 text-sm text-[var(--color-eshk-teal)] bg-teal-50 px-4 py-2 rounded-lg w-fit">
              <span className="w-2 h-2 rounded-full bg-[var(--color-eshk-orange)] block"></span>
              نحن نظلل السعر الأفضل دائمًا باللون البرتقالي لتسهيل الاختيار عليك.
            </div>
          </div>

          <ComparisonTable />
        </div>
      </main>
      <Footer />
    </>
  );
}
