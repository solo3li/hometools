import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import ProductCard from "../../components/ProductCard";
import { PRODUCTS } from "../../data/dummy";

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">جميع المنتجات</h1>
          
          <div className="flex flex-col md:flex-row gap-8">
            {/* Filters Sidebar - Dummy for now */}
            <div className="w-full md:w-64 flex-shrink-0">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
                <h3 className="font-bold text-lg mb-4 border-b pb-2">التصنيفات</h3>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex justify-between items-center cursor-pointer hover:text-[var(--color-eshk-orange)]">
                    <span>الكل</span>
                    <span className="bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full text-xs">24</span>
                  </li>
                  <li className="flex justify-between items-center cursor-pointer hover:text-[var(--color-eshk-orange)] font-bold text-[var(--color-eshk-orange)]">
                    <span>المطبخ</span>
                    <span className="bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full text-xs">12</span>
                  </li>
                  <li className="flex justify-between items-center cursor-pointer hover:text-[var(--color-eshk-orange)]">
                    <span>الأجهزة الكهربائية</span>
                    <span className="bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full text-xs">8</span>
                  </li>
                  <li className="flex justify-between items-center cursor-pointer hover:text-[var(--color-eshk-orange)]">
                    <span>أدوات السفرة</span>
                    <span className="bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full text-xs">4</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {PRODUCTS.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
