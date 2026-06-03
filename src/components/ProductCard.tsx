"use client";

import Image from "next/image";
import { ShoppingCart, Scale, Check } from "lucide-react";
import { Product, COMPANIES } from "../data/dummy";
import { useCartStore } from "../store/useCartStore";
import { useCompareStore } from "../store/useCompareStore";
import { useState } from "react";
import { motion } from "framer-motion";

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
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden flex flex-col"
    >
      <div className="relative h-48 w-full bg-gray-100 group">
        <Image 
          src={product.image} 
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-[var(--color-eshk-yellow)] text-xs font-bold px-2 py-1 rounded-md text-white">
          أفضل سعر: {bestOffer.price} ج.م
        </div>
      </div>
      
      <div className="p-4 flex-1 flex flex-col">
        <div className="text-xs text-[var(--color-eshk-teal)] font-medium mb-1">{product.category}</div>
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
        
        <div className="mt-auto">
          <label className="text-xs text-gray-500 mb-1 block">اختر العرض المستورد:</label>
          <select 
            className="w-full text-sm border-gray-200 rounded-md bg-gray-50 py-1 px-2 mb-4 focus:ring-[var(--color-eshk-teal)] focus:border-[var(--color-eshk-teal)]"
            value={selectedOfferIdx}
            onChange={(e) => setSelectedOfferIdx(Number(e.target.value))}
          >
            {product.offers.map((offer, idx) => {
              const comp = COMPANIES.find(c => c.id === offer.companyId);
              return (
                <option key={idx} value={idx}>
                  {comp?.name} - {offer.price} ج.م
                </option>
              );
            })}
          </select>

          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-2xl font-bold text-[var(--color-eshk-orange)]">{currentOffer.price}</span>
              <span className="text-xs text-gray-500 mr-1">ج.م</span>
            </div>
            {currentOffer.inStock ? (
              <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">متوفر</span>
            ) : (
              <span className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded-full">نفذت الكمية</span>
            )}
          </div>

          <div className="flex space-x-reverse space-x-2">
            <button 
              onClick={() => addItem(product, currentOffer)}
              disabled={!currentOffer.inStock}
              className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 font-medium transition-colors ${
                currentOffer.inStock 
                ? "bg-[var(--color-eshk-orange)] text-white hover:bg-orange-600" 
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              <ShoppingCart size={18} />
              <span>أضف للسلة</span>
            </button>
            <button 
              onClick={handleCompareToggle}
              className={`p-2 rounded-lg border flex items-center justify-center transition-colors ${
                isCompared 
                ? "bg-[var(--color-eshk-teal)] border-[var(--color-eshk-teal)] text-white" 
                : "bg-white border-gray-200 text-gray-500 hover:border-[var(--color-eshk-teal)] hover:text-[var(--color-eshk-teal)]"
              }`}
            >
              {isCompared ? <Check size={20} /> : <Scale size={20} />}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
