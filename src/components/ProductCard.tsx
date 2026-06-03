"use client";

import Image from "next/image";
import { ShoppingCart, Scale, Check } from "lucide-react";
import { Product, COMPANIES } from "../data/dummy";
import { useCartStore } from "../store/useCartStore";
import { useCompareStore } from "../store/useCompareStore";
import { useState } from "react";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCartStore();
  const { addProduct, removeProduct, products: compareProducts } = useCompareStore();
  
  const [selectedOfferIdx, setSelectedOfferIdx] = useState(0);
  const bestOffer = product.offers.reduce((prev, curr) => (prev.price < curr.price ? prev : curr));
  const currentOffer = product.offers[selectedOfferIdx];
  const company = COMPANIES.find(c => c.id === currentOffer.companyId);

  const isCompared = compareProducts.some(p => p.id === product.id);

  const handleCompareToggle = () => {
    if (isCompared) {
      removeProduct(product.id);
    } else {
      addProduct(product);
    }
  };

  return (
    <div className="flex flex-col bg-white rounded-lg border border-gray-100 hover:border-[var(--color-eshk-primary)] hover:shadow-md transition-all p-4 relative">
      {/* Best Price Badge */}
      {bestOffer.price === currentOffer.price && (
        <div className="absolute top-4 right-4 z-10 bg-emerald-100 text-[var(--color-eshk-primary)] text-[10px] font-semibold px-2 py-1 rounded-md">
          أفضل سعر
        </div>
      )}

      {/* Product Image */}
      <div className="relative h-48 w-full bg-white mb-4 rounded-md overflow-hidden p-2">
        <Image 
          src={product.image} 
          alt={product.name}
          fill
          className="object-contain mix-blend-multiply"
        />
      </div>
      
      {/* Product Details */}
      <div className="flex flex-col flex-1">
        <div className="text-[11px] text-gray-400 mb-1">{product.category}</div>
        <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 leading-relaxed" title={product.name}>{product.name}</h3>
        
        <div className="mt-auto">
          <div className="flex items-end gap-1 mb-3">
            <span className="text-xl font-bold text-[var(--color-eshk-primary)]">{currentOffer.price}</span>
            <span className="text-xs text-gray-500 mb-1">ج.م</span>
          </div>

          {/* Supplier Selector */}
          <select 
            className="w-full text-xs text-gray-600 border border-gray-200 rounded-md p-2 mb-4 bg-gray-50 focus:outline-none focus:border-[var(--color-eshk-primary)] transition-colors"
            value={selectedOfferIdx}
            onChange={(e) => setSelectedOfferIdx(Number(e.target.value))}
          >
            {product.offers.map((offer, idx) => {
              const comp = COMPANIES.find(c => c.id === offer.companyId);
              return (
                <option key={idx} value={idx}>
                  المورد: {comp?.name}
                </option>
              );
            })}
          </select>

          {/* Actions */}
          <div className="flex gap-2">
            <button 
              onClick={() => addItem(product, currentOffer)}
              disabled={!currentOffer.inStock}
              className="flex-1 bg-[var(--color-eshk-primary)] text-white font-medium py-2 rounded-md flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors disabled:bg-gray-200 disabled:text-gray-400 text-sm"
            >
              <ShoppingCart size={16} />
              <span>إضافة</span>
            </button>
            <button 
              onClick={handleCompareToggle}
              title="مقارنة"
              className={`w-10 flex items-center justify-center rounded-md border transition-colors ${
                isCompared 
                ? "bg-emerald-50 text-[var(--color-eshk-primary)] border-emerald-200" 
                : "bg-white text-gray-400 border-gray-200 hover:border-[var(--color-eshk-primary)] hover:text-[var(--color-eshk-primary)]"
              }`}
            >
              {isCompared ? <Check size={18} /> : <Scale size={18} />}
            </button>
          </div>
          
          {!currentOffer.inStock && (
            <div className="text-[10px] text-red-500 font-medium mt-2 text-center">نفدت الكمية من هذا المورد</div>
          )}
        </div>
      </div>
    </div>
  );
}
