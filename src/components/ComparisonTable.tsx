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
      <div className="text-center py-24 bg-white rounded-xl border border-gray-100">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">جدول المقارنة فارغ</h3>
        <p className="text-gray-500">
          اختر بعض المنتجات من المتجر وأضفها هنا لتبدأ المقارنة.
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
            <th className="p-6 w-1/5 border-l border-gray-100 align-bottom bg-gray-50/50">
              <h4 className="font-semibold text-gray-900">المواصفات</h4>
              <p className="text-xs text-gray-500 font-normal mt-1">مقارنة تفصيلية</p>
            </th>
            {products.map((product) => (
              <th key={product.id} className="p-6 w-1/4 relative border-l border-gray-100 last:border-l-0">
                <button 
                  onClick={() => removeProduct(product.id)}
                  className="absolute top-4 left-4 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={18} strokeWidth={1.5} />
                </button>
                <div className="flex flex-col items-center text-center">
                  <div className="relative w-28 h-28 mb-4 bg-white rounded-lg p-2">
                    <Image src={product.image} alt={product.name} fill className="object-contain mix-blend-multiply" />
                  </div>
                  <h3 className="font-medium text-gray-900 text-sm mb-1 h-10 line-clamp-2">{product.name}</h3>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {/* Prices Section */}
          <tr>
            <td className="p-6 font-medium text-sm text-gray-700 border-l border-gray-100 bg-gray-50/50">
              أفضل سعر متوفر
            </td>
            {products.map((product) => {
              const bestOffer = product.offers.reduce((prev, curr) => (prev.price < curr.price ? prev : curr));
              const company = COMPANIES.find((c) => c.id === bestOffer.companyId);
              
              return (
                <td key={`price-${product.id}`} className="p-6 text-center border-l border-gray-100 last:border-l-0">
                  <div className="flex flex-col items-center">
                    <div className="flex items-end gap-1 mb-1 text-[var(--color-eshk-primary)]">
                      <span className="text-2xl font-bold">{bestOffer.price}</span>
                      <span className="text-sm font-medium mb-1">ج.م</span>
                    </div>
                    <div className="text-xs text-gray-500 mb-4">بواسطة {company?.name}</div>
                    
                    <button 
                      onClick={() => addItem(product, bestOffer)}
                      disabled={!bestOffer.inStock}
                      className="w-full py-2.5 bg-[var(--color-eshk-primary)] text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors disabled:bg-gray-200 disabled:text-gray-400 flex justify-center items-center gap-2"
                    >
                      <ShoppingCart size={16} />
                      إضافة للسلة
                    </button>
                  </div>
                </td>
              );
            })}
          </tr>

          {/* Features */}
          {allFeatures.map((featureName, idx) => (
            <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
              <td className="p-6 font-medium text-sm text-gray-700 border-l border-gray-100 bg-gray-50/50">
                {featureName}
              </td>
              {products.map((product) => {
                const feature = product.features.find((f) => f.name === featureName);
                return (
                  <td key={`${product.id}-${featureName}`} className="p-6 text-sm text-gray-600 text-center border-l border-gray-100 last:border-l-0">
                    {feature ? feature.value : <span className="text-gray-300">—</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
