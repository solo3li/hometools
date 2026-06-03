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
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group flex flex-col bg-white"
    >
      <div className="relative h-72 w-full bg-[#f4f4f4] overflow-hidden rounded-xl mb-4">
        <Image 
          src={product.image} 
          alt={product.name}
          fill
          className="object-cover mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-110"
        />
        
        {/* Hover Actions */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/50 to-transparent flex gap-2">
          <button 
            onClick={() => addItem(product, currentOffer)}
            disabled={!currentOffer.inStock}
            className="flex-1 bg-white/90 backdrop-blur text-[var(--color-eshk-primary)] font-medium py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-white transition-colors text-sm"
          >
            <ShoppingCart size={16} />
            <span>إضافة</span>
          </button>
          <button 
            onClick={handleCompareToggle}
            className={`w-12 h-11 flex items-center justify-center rounded-lg backdrop-blur transition-colors ${
              isCompared 
              ? "bg-[var(--color-eshk-accent)] text-white" 
              : "bg-white/90 text-[var(--color-eshk-primary)] hover:bg-white"
            }`}
          >
            {isCompared ? <Check size={18} /> : <Scale size={18} />}
          </button>
        </div>

        {/* Best Price Tag */}
        {bestOffer.price === currentOffer.price && (
          <div className="absolute top-4 right-4 bg-[var(--color-eshk-accent)] text-white text-[10px] uppercase tracking-wider font-semibold px-3 py-1.5 rounded-full shadow-sm">
            أفضل سعر
          </div>
        )}
      </div>
      
      <div className="flex flex-col flex-1">
        <div className="text-[11px] uppercase tracking-[0.1em] text-gray-400 mb-2">{product.category}</div>
        <h3 className="text-base font-medium text-[var(--color-eshk-primary)] mb-3 line-clamp-2 leading-relaxed">{product.name}</h3>
        
        <div className="mt-auto">
          <select 
            className="w-full text-xs text-gray-500 border-b border-gray-200 bg-transparent py-2 mb-3 focus:outline-none focus:border-[var(--color-eshk-primary)] transition-colors appearance-none cursor-pointer"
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

          <div className="flex items-end justify-between">
            <div className="flex items-start gap-1">
              <span className="text-xl font-light text-[var(--color-eshk-primary)]">{currentOffer.price}</span>
              <span className="text-[10px] text-gray-500 mt-1 uppercase">ج.م</span>
            </div>
            {currentOffer.inStock ? (
              <span className="text-[10px] text-green-600 bg-green-50 px-2 py-1 rounded">متوفر</span>
            ) : (
              <span className="text-[10px] text-red-600 bg-red-50 px-2 py-1 rounded">نفذ</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
