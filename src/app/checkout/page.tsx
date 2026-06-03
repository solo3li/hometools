"use client";

import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { useCartStore } from "../../store/useCartStore";
import { useState, useEffect } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function CheckoutPage() {
  const { getTotal, clearCart } = useCartStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // We capture the total on mount so it doesn't change when cart clears
  const [finalTotal, setFinalTotal] = useState(0);

  useEffect(() => {
    setFinalTotal(getTotal());
  }, [getTotal]);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <>
        <Navbar />
        <main className="flex-1 bg-gray-50 py-12 flex items-center justify-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-md w-full bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center"
          >
            <div className="flex justify-center mb-6">
              <CheckCircle2 size={80} className="text-green-500" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">تم الطلب بنجاح!</h2>
            <p className="text-gray-600 mb-6">
              شكرًا لثقتك في عُشَّك. رقم طلبك هو #{Math.floor(Math.random() * 1000000)}
            </p>
            <div className="bg-gray-50 p-4 rounded-lg mb-8">
              <span className="block text-sm text-gray-500 mb-1">المبلغ المدفوع</span>
              <span className="text-2xl font-bold text-[var(--color-eshk-orange)]">{finalTotal} ج.م</span>
            </div>
            <Link 
              href="/products" 
              className="inline-block w-full py-3 bg-[var(--color-eshk-teal)] text-white rounded-lg font-bold hover:bg-teal-600 transition-colors"
            >
              العودة للتسوق
            </Link>
          </motion.div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">إتمام الطلب والدفع</h1>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">معلومات التوصيل والدفع</h2>
              <p className="text-sm text-gray-500">يرجى تعبئة بيانات الدفع الخاصة بك لإتمام الطلب. (محاكاة)</p>
            </div>
            
            <form onSubmit={handleCheckout} className="p-6">
              <div className="space-y-6 mb-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">رقم البطاقة</label>
                  <input
                    type="text"
                    required
                    placeholder="0000 0000 0000 0000"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[var(--color-eshk-teal)] focus:border-[var(--color-eshk-teal)]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">تاريخ الانتهاء</label>
                    <input
                      type="text"
                      required
                      placeholder="MM/YY"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[var(--color-eshk-teal)] focus:border-[var(--color-eshk-teal)]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">الرقم السري (CVV)</label>
                    <input
                      type="text"
                      required
                      placeholder="123"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[var(--color-eshk-teal)] focus:border-[var(--color-eshk-teal)]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الاسم على البطاقة</label>
                  <input
                    type="text"
                    required
                    placeholder="الاسم كاملًا"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[var(--color-eshk-teal)] focus:border-[var(--color-eshk-teal)]"
                  />
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg flex justify-between items-center mb-6">
                <span className="font-bold text-gray-900">إجمالي المطلوب دفعه:</span>
                <span className="text-2xl font-bold text-[var(--color-eshk-orange)]">{finalTotal} ج.م</span>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full flex justify-center items-center py-4 bg-[var(--color-eshk-teal)] text-white rounded-lg font-bold hover:bg-teal-600 transition-colors shadow-sm disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>جاري معالجة الدفع...</span>
                  </div>
                ) : (
                  <span>ادفع الآن ({finalTotal} ج.م)</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
