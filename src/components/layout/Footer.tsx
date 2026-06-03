import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-12">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[var(--color-eshk-primary)] rounded-lg flex items-center justify-center text-white font-bold text-xl pb-1">ع</div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">عُشَّك</span>
            </div>
            <p className="text-gray-500 text-sm mb-4 leading-relaxed">
              وجهتك الذكية لمقارنة أسعار الأدوات المنزلية. نوفر لك الشفافية التامة لاختيار الأنسب لك بكل سهولة.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">الدعم والمساعدة</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-sm text-gray-500 hover:text-[var(--color-eshk-primary)] transition-colors">مركز المساعدة</Link></li>
              <li><Link href="#" className="text-sm text-gray-500 hover:text-[var(--color-eshk-primary)] transition-colors">كيف تقارن الأسعار</Link></li>
              <li><Link href="#" className="text-sm text-gray-500 hover:text-[var(--color-eshk-primary)] transition-colors">تواصل معنا</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">روابط سريعة</h3>
            <ul className="space-y-3">
              <li><Link href="/products" className="text-sm text-gray-500 hover:text-[var(--color-eshk-primary)] transition-colors">تصفح المنتجات</Link></li>
              <li><Link href="/compare" className="text-sm text-gray-500 hover:text-[var(--color-eshk-primary)] transition-colors">المقارنة الذكية</Link></li>
              <li><Link href="/auth/register" className="text-sm text-gray-500 hover:text-[var(--color-eshk-primary)] transition-colors">إنشاء حساب</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">القائمة البريدية</h3>
            <p className="text-sm text-gray-500 mb-4 leading-relaxed">انضم إلينا لتصلك أحدث العروض والأسعار المخفضة مباشرة.</p>
            <div className="flex rounded-lg overflow-hidden border border-gray-200 focus-within:border-[var(--color-eshk-primary)] transition-colors">
              <input
                type="email"
                placeholder="البريد الإلكتروني"
                className="w-full py-2 px-3 text-sm focus:outline-none"
              />
              <button className="bg-[var(--color-eshk-primary)] text-white px-4 py-2 text-sm font-medium hover:bg-emerald-700 transition-colors">
                متابعة
              </button>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} عُشَّك. جميع الحقوق محفوظة.
          </p>
          <div className="flex gap-4">
            <span className="text-gray-400 text-sm">شروط الاستخدام</span>
            <span className="text-gray-400 text-sm">سياسة الخصوصية</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
