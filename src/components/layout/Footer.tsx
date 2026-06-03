import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-eshk-primary)] text-white mt-24">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-reverse space-x-1 tracking-widest mb-6">
              <span className="text-3xl font-light text-white">عُشَّ</span>
              <span className="text-3xl font-light text-[var(--color-eshk-accent)]">ك</span>
            </Link>
            <p className="text-gray-400 text-sm leading-loose font-light">
              وجهتك الفاخرة لتجهيز منزلك. نحن نجمع بين الأناقة والأسعار التنافسية لنوفر لك تجربة تسوق استثنائية.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-white tracking-wider mb-6">اكتشف</h3>
            <ul className="space-y-4">
              <li><Link href="/products" className="text-sm font-light text-gray-400 hover:text-white transition-colors">المجموعات الفاخرة</Link></li>
              <li><Link href="/compare" className="text-sm font-light text-gray-400 hover:text-white transition-colors">المقارنة الذكية</Link></li>
              <li><Link href="#" className="text-sm font-light text-gray-400 hover:text-white transition-colors">أحدث العروض</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium text-white tracking-wider mb-6">المساعدة</h3>
            <ul className="space-y-4">
              <li><Link href="#" className="text-sm font-light text-gray-400 hover:text-white transition-colors">خدمة العملاء</Link></li>
              <li><Link href="#" className="text-sm font-light text-gray-400 hover:text-white transition-colors">الأسئلة الشائعة</Link></li>
              <li><Link href="#" className="text-sm font-light text-gray-400 hover:text-white transition-colors">سياسة الخصوصية</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium text-white tracking-wider mb-6">انضم لعالمنا</h3>
            <p className="text-sm font-light text-gray-400 mb-6 leading-loose">احصل على دعوات حصرية وإشعارات بأحدث الإضافات لمجموعاتنا.</p>
            <div className="flex border-b border-gray-600 focus-within:border-[var(--color-eshk-accent)] transition-colors">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="w-full bg-transparent py-2 text-sm text-white focus:outline-none placeholder-gray-500 font-light"
              />
              <button className="text-[var(--color-eshk-accent)] px-2 py-2 text-sm font-medium hover:text-white transition-colors">
                اشتراك
              </button>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-gray-800 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500 font-light">
            &copy; {new Date().getFullYear()} عُشَّك. جميع الحقوق محفوظة.
          </p>
          <div className="flex gap-4">
            {/* Social Icons Placeholders */}
            <div className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center text-gray-500 hover:text-white hover:border-white transition-colors cursor-pointer">in</div>
            <div className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center text-gray-500 hover:text-white hover:border-white transition-colors cursor-pointer">ig</div>
            <div className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center text-gray-500 hover:text-white hover:border-white transition-colors cursor-pointer">fb</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
