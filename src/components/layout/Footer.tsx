import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-reverse space-x-1">
              <span className="text-3xl font-bold text-[var(--color-eshk-orange)]">عُشَّ</span>
              <span className="text-3xl font-bold text-[var(--color-eshk-teal)]">ك</span>
            </Link>
            <p className="mt-4 text-gray-500 text-sm leading-relaxed">
              الوجهة الأولى والموثوقة لتجهيز منزلك بأفضل الأسعار وأعلى جودة. قارن ووفّر!
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">روابط سريعة</h3>
            <ul className="space-y-3">
              <li><Link href="/products" className="text-base text-gray-500 hover:text-[var(--color-eshk-teal)]">المنتجات</Link></li>
              <li><Link href="/compare" className="text-base text-gray-500 hover:text-[var(--color-eshk-teal)]">المقارنة</Link></li>
              <li><Link href="/cart" className="text-base text-gray-500 hover:text-[var(--color-eshk-teal)]">السلة</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">خدمة العملاء</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-base text-gray-500 hover:text-[var(--color-eshk-teal)]">تواصل معنا</Link></li>
              <li><Link href="#" className="text-base text-gray-500 hover:text-[var(--color-eshk-teal)]">الأسئلة الشائعة</Link></li>
              <li><Link href="#" className="text-base text-gray-500 hover:text-[var(--color-eshk-teal)]">سياسة الاسترجاع</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">النشرة البريدية</h3>
            <p className="text-sm text-gray-500 mb-4">اشترك ليصلك تنبيهات بأفضل العروض وتخفيضات الأسعار.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="البريد الإلكتروني"
                className="w-full bg-gray-50 border border-gray-200 rounded-r-md py-2 px-4 focus:outline-none focus:ring-1 focus:ring-[var(--color-eshk-teal)]"
              />
              <button className="bg-[var(--color-eshk-teal)] text-white px-4 py-2 rounded-l-md hover:bg-teal-600 transition-colors">
                اشترك
              </button>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8 text-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} عُشَّك. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
