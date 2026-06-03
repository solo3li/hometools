"use client";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { useCartStore } from "../../store/useCartStore";
import { COMPANIES } from "../../data/dummy";
import Link from "next/link";
import Image from "next/image";
import { Trash2, ArrowRight } from "lucide-react";

export default function CartPage() {
  const { items, removeItem, getTotal } = useCartStore();

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/products" className="text-gray-400 hover:text-[var(--color-eshk-orange)] transition-colors">
              <ArrowRight size={24} />
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">سلة المشتريات</h1>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="text-gray-400 mb-4 flex justify-center">
                <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-medium text-gray-900">سلتك فارغة</h3>
              <p className="mt-2 text-gray-500 mb-6">ابدأ التسوق الآن واكتشف أفضل العروض للأدوات المنزلية.</p>
              <Link href="/products" className="inline-block bg-[var(--color-eshk-teal)] text-white px-6 py-2 rounded-lg hover:bg-teal-600 transition-colors">
                تصفح المنتجات
              </Link>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <ul className="divide-y divide-gray-100">
                    {items.map((item) => {
                      const company = COMPANIES.find(c => c.id === item.offer.companyId);
                      return (
                        <li key={`${item.product.id}-${item.offer.companyId}`} className="p-6 flex flex-col sm:flex-row gap-4 sm:items-center">
                          <div className="relative w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                            <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-lg font-bold text-gray-900">{item.product.name}</h4>
                            <p className="text-sm text-gray-500 mb-2">المورد: <span className="font-medium text-gray-700">{company?.name}</span></p>
                            <div className="text-[var(--color-eshk-orange)] font-bold">{item.offer.price} ج.م</div>
                          </div>
                          <div className="flex items-center gap-4 mt-4 sm:mt-0">
                            <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                              <span className="px-4 py-2 font-medium">{item.quantity}</span>
                            </div>
                            <button 
                              onClick={() => removeItem(item.product.id, item.offer.companyId)}
                              className="text-gray-400 hover:text-red-500 transition-colors p-2"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              <div className="w-full lg:w-80">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-4">ملخص الطلب</h3>
                  <div className="space-y-3 mb-6 text-gray-600">
                    <div className="flex justify-between">
                      <span>المجموع الفرعي:</span>
                      <span className="font-medium">{getTotal()} ج.م</span>
                    </div>
                    <div className="flex justify-between">
                      <span>الشحن:</span>
                      <span className="text-green-600 font-medium">مجاني</span>
                    </div>
                  </div>
                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-gray-900">الإجمالي:</span>
                      <span className="text-2xl font-bold text-[var(--color-eshk-orange)]">{getTotal()} ج.م</span>
                    </div>
                  </div>
                  <Link 
                    href="/checkout" 
                    className="w-full block text-center py-3 bg-[var(--color-eshk-teal)] text-white rounded-lg font-bold hover:bg-teal-600 transition-colors shadow-sm"
                  >
                    متابعة الدفع
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
