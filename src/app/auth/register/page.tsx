"use client";

import Navbar from "../../../components/layout/Navbar";
import Footer from "../../../components/layout/Footer";
import { COUNTRIES } from "../../../data/dummy";
import Link from "next/link";
import { motion } from "framer-motion";

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
        >
          <div>
            <div className="flex justify-center space-x-reverse space-x-1 mb-4">
              <span className="text-4xl font-bold text-[var(--color-eshk-orange)]">عُشَّ</span>
              <span className="text-4xl font-bold text-[var(--color-eshk-teal)]">ك</span>
            </div>
            <h2 className="text-center text-3xl font-extrabold text-gray-900">
              إنشاء حساب جديد
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              أو{" "}
              <Link href="#" className="font-medium text-[var(--color-eshk-teal)] hover:text-teal-500">
                تسجيل الدخول لحسابك الحالي
              </Link>
            </p>
          </div>
          
          <form className="mt-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="rounded-md shadow-sm space-y-4">
              <div>
                <label htmlFor="name" className="sr-only">الاسم الكامل</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[var(--color-eshk-teal)] focus:border-[var(--color-eshk-teal)] focus:z-10 sm:text-sm"
                  placeholder="الاسم الكامل"
                />
              </div>
              
              <div>
                <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">الدولة</label>
                <select
                  id="country"
                  name="country"
                  className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[var(--color-eshk-teal)] focus:border-[var(--color-eshk-teal)] focus:z-10 sm:text-sm"
                  defaultValue=""
                >
                  <option value="" disabled>اختر دولتك...</option>
                  {COUNTRIES.map((country) => (
                    <option key={country.code} value={country.code}>
                      {country.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="phone" className="sr-only">رقم الهاتف</label>
                <div className="flex">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className="appearance-none rounded-r-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[var(--color-eshk-teal)] focus:border-[var(--color-eshk-teal)] focus:z-10 sm:text-sm"
                    placeholder="رقم الهاتف"
                  />
                  <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                    +00
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="email-address" className="sr-only">البريد الإلكتروني</label>
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[var(--color-eshk-teal)] focus:border-[var(--color-eshk-teal)] focus:z-10 sm:text-sm"
                  placeholder="البريد الإلكتروني"
                />
              </div>
              
              <div>
                <label htmlFor="password" className="sr-only">كلمة المرور</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[var(--color-eshk-teal)] focus:border-[var(--color-eshk-teal)] focus:z-10 sm:text-sm"
                  placeholder="كلمة المرور"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-white bg-[var(--color-eshk-orange)] hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--color-eshk-orange)] transition-colors"
              >
                إنشاء حساب
              </button>
            </div>
          </form>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
