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
      <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="text-gray-400 mb-4 flex justify-center">
          <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
          </svg>
        </div>
        <h3 className="text-xl font-medium text-gray-900">لم تقم بإضافة منتجات للمقارنة</h3>
        <p className="mt-2 text-gray-500">تصفح المنتجات وأضف ما يعجبك لتقارن بين الأسعار والمواصفات بسهولة.</p>
      </div>
    );
  }

  // Get all unique feature names from all products
  const allFeatures = Array.from(
    new Set(products.flatMap((p) => p.features.map((f) => f.name)))
  );

  return (
    <div className="overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-100">
      <table className="w-full min-w-[800px] text-right">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="p-6 bg-gray-50 w-1/5 border-l border-gray-200">
              <h4 className="font-bold text-gray-900 text-lg">المواصفات</h4>
              <p className="text-sm text-gray-500 font-normal">نقاط المقارنة</p>
            </th>
            {products.map((product) => (
              <th key={product.id} className="p-6 w-1/4 relative border-l border-gray-100 last:border-l-0">
                <button 
                  onClick={() => removeProduct(product.id)}
                  className="absolute top-4 left-4 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={20} />
                </button>
                <div className="flex flex-col items-center text-center">
                  <div className="relative w-32 h-32 mb-4 bg-gray-100 rounded-xl overflow-hidden">
                    <Image src={product.image} alt={product.name} fill className="object-cover" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1 h-10">{product.name}</h3>
                  <p className="text-xs text-[var(--color-eshk-teal)]">{product.category}</p>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {allFeatures.map((featureName, idx) => (
            <tr key={idx} className="hover:bg-gray-50 transition-colors">
              <td className="p-4 bg-gray-50 font-medium text-gray-700 border-l border-gray-200">
                {featureName}
              </td>
              {products.map((product) => {
                const feature = product.features.find((f) => f.name === featureName);
                return (
                  <td key={`${product.id}-${featureName}`} className="p-4 text-gray-600 text-center border-l border-gray-100 last:border-l-0">
                    {feature ? feature.value : "-"}
                  </td>
                );
              })}
            </tr>
          ))}
          
          {/* Prices Section */}
          <tr className="bg-gray-50">
            <td className="p-6 font-bold text-gray-900 border-l border-gray-200 border-t-2 border-[var(--color-eshk-orange)]">
              أفضل سعر متوفر
            </td>
            {products.map((product) => {
              const bestOffer = product.offers.reduce((prev, curr) => (prev.price < curr.price ? prev : curr));
              const company = COMPANIES.find((c) => c.id === bestOffer.companyId);
              
              return (
                <td key={`price-${product.id}`} className="p-6 text-center border-l border-gray-100 last:border-l-0 border-t-2 border-[var(--color-eshk-orange)]">
                  <div className="flex flex-col items-center">
                    <div className="text-2xl font-bold text-[var(--color-eshk-orange)] mb-1">
                      {bestOffer.price} ج.م
                    </div>
                    <div className="text-xs text-gray-500 mb-4">لدى: {company?.name}</div>
                    
                    <button 
                      onClick={() => addItem(product, bestOffer)}
                      disabled={!bestOffer.inStock}
                      className="w-full py-2 bg-[var(--color-eshk-teal)] text-white rounded-lg flex items-center justify-center gap-2 hover:bg-teal-600 transition-colors"
                    >
                      <ShoppingCart size={16} />
                      <span className="text-sm">أضف للسلة</span>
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
