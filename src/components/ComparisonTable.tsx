"use client";

import Image from "next/image";
import { Trash2, ShoppingCart } from "lucide-react";
import { useCompareStore } from "../store/useCompareStore";
import { useCartStore } from "../store/useCartStore";
import { COMPANIES } from "../data/dummy";

export default function ComparisonTable() {
  const { products, removeProduct } = useCompareStore();
  const { addItem } = useCartStore();

  if (products.length === 0) {
    return (
      <div className="text-center py-24 bg-white rounded-2xl border border-gray-100">
        <h3 className="text-2xl font-light text-[var(--color-eshk-primary)] mb-2">جدول المقارنة فارغ</h3>
        <p className="text-gray-500 font-light max-w-md mx-auto">
          لم تقم بإضافة أي منتجات للمقارنة بعد. تصفح مجموعاتنا الفاخرة وأضف المنتجات لاختيار الأنسب لك.
        </p>
      </div>
    );
  }

  const allFeatures = Array.from(
    new Set(products.flatMap((p) => p.features.map((f) => f.name)))
  );

  return (
    <div className="overflow-x-auto bg-white border border-gray-100 rounded-xl shadow-sm">
      <table className="w-full min-w-[800px] text-right">
        <thead>
          <tr className="border-b border-gray-100">
            <th className="p-8 bg-gray-50/50 w-1/5 border-l border-gray-100 align-bottom">
              <h4 className="font-medium text-[var(--color-eshk-primary)] text-sm uppercase tracking-widest">مواصفات</h4>
              <p className="text-xs text-gray-400 font-light mt-1">المقارنة الشاملة</p>
            </th>
            {products.map((product) => (
              <th key={product.id} className="p-8 w-1/4 relative border-l border-gray-100 last:border-l-0">
                <button 
                  onClick={() => removeProduct(product.id)}
                  className="absolute top-4 left-4 text-gray-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} strokeWidth={1.5} />
                </button>
                <div className="flex flex-col items-center text-center">
                  <div className="relative w-32 h-32 mb-6 bg-[#f4f4f4] rounded-full overflow-hidden p-2">
                    <div className="relative w-full h-full rounded-full overflow-hidden mix-blend-multiply">
                      <Image src={product.image} alt={product.name} fill className="object-cover" />
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-2">{product.category}</p>
                  <h3 className="font-medium text-[var(--color-eshk-primary)] text-sm mb-1 h-10 leading-relaxed">{product.name}</h3>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {allFeatures.map((featureName, idx) => (
            <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
              <td className="p-5 bg-gray-50/50 font-medium text-[13px] text-gray-600 border-l border-gray-100">
                {featureName}
              </td>
              {products.map((product) => {
                const feature = product.features.find((f) => f.name === featureName);
                return (
                  <td key={`${product.id}-${featureName}`} className="p-5 text-[13px] font-light text-gray-500 text-center border-l border-gray-100 last:border-l-0">
                    {feature ? feature.value : <span className="text-gray-300">—</span>}
                  </td>
                );
              })}
            </tr>
          ))}
          
          {/* Prices Section */}
          <tr className="bg-gray-50/50">
            <td className="p-8 font-medium text-[13px] text-gray-600 border-l border-gray-100">
              أفضل سعر
            </td>
            {products.map((product) => {
              const bestOffer = product.offers.reduce((prev, curr) => (prev.price < curr.price ? prev : curr));
              const company = COMPANIES.find((c) => c.id === bestOffer.companyId);
              
              return (
                <td key={`price-${product.id}`} className="p-8 text-center border-l border-gray-100 last:border-l-0">
                  <div className="flex flex-col items-center">
                    <div className="flex items-start gap-1 mb-1">
                      <span className="text-2xl font-light text-[var(--color-eshk-accent)]">{bestOffer.price}</span>
                      <span className="text-[10px] text-gray-500 uppercase mt-1">ج.م</span>
                    </div>
                    <div className="text-[11px] text-gray-400 mb-6 font-light">بواسطة {company?.name}</div>
                    
                    <button 
                      onClick={() => addItem(product, bestOffer)}
                      disabled={!bestOffer.inStock}
                      className="w-full py-3 bg-[var(--color-eshk-primary)] text-white text-sm font-medium rounded hover:bg-gray-800 transition-colors disabled:bg-gray-200 disabled:text-gray-400"
                    >
                      إضافة للسلة
                    </button>
                  </div>
                </td>
              );
            })}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
