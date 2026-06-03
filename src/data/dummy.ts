export const COUNTRIES = [
  { code: "EG", name: "مصر" },
  { code: "SA", name: "السعودية" },
  { code: "AE", name: "الإمارات" },
  { code: "JO", name: "الأردن" },
  { code: "KW", name: "الكويت" },
];

export const COMPANIES = [
  { id: "c1", name: "الشركة الدولية", rating: 4.5 },
  { id: "c2", name: "بيت العز", rating: 4.8 },
  { id: "c3", name: "الوكيل الحديث", rating: 4.2 },
  { id: "c4", name: "رنين للمنزليات", rating: 4.6 },
];

export interface ProductFeature {
  name: string;
  value: string;
}

export interface CompanyOffer {
  companyId: string;
  price: number;
  inStock: boolean;
  warranty: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  features: ProductFeature[];
  offers: CompanyOffer[];
}

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "طقم حلل جرانيت 10 قطع التركي",
    category: "المطبخ",
    image: "https://images.unsplash.com/photo-1584990347449-a6ebaa31d9b4?w=500&q=80",
    description: "طقم حلل جرانيت تركي أصلي متعدد المقاسات، مقاوم للالتصاق ومناسب لجميع أنواع البوتاجازات.",
    features: [
      { name: "الخامة", value: "جرانيت" },
      { name: "المنشأ", value: "تركيا" },
      { name: "عدد القطع", value: "10 قطع" },
      { name: "مانع للالتصاق", value: "نعم" },
    ],
    offers: [
      { companyId: "c1", price: 4500, inStock: true, warranty: "سنة" },
      { companyId: "c2", price: 4350, inStock: true, warranty: "سنتين" },
      { companyId: "c4", price: 4600, inStock: false, warranty: "سنة" },
    ],
  },
  {
    id: "p2",
    name: "خلاط كهربائي بقوة 1000 واط",
    category: "الأجهزة الكهربائية",
    image: "https://images.unsplash.com/photo-1578643463396-0997cb5328c1?w=500&q=80",
    description: "خلاط قوي بسرعات متعددة مع مطحنة للبهارات، زجاج مقاوم للحرارة.",
    features: [
      { name: "القوة", value: "1000 واط" },
      { name: "سعة الدورق", value: "1.5 لتر" },
      { name: "خامة الدورق", value: "زجاج" },
      { name: "الضمان", value: "متوفر" },
    ],
    offers: [
      { companyId: "c1", price: 1200, inStock: true, warranty: "سنتين" },
      { companyId: "c3", price: 1150, inStock: true, warranty: "سنة" },
      { companyId: "c4", price: 1250, inStock: true, warranty: "سنتين" },
    ],
  },
  {
    id: "p3",
    name: "طقم عشاء بورسلين 24 قطعة",
    category: "أدوات السفرة",
    image: "https://images.unsplash.com/photo-1603514498559-00566ff05126?w=500&q=80",
    description: "طقم عشاء راقي بتصميم عصري يناسب غسالة الأطباق والمايكروويف.",
    features: [
      { name: "الخامة", value: "بورسلين" },
      { name: "عدد القطع", value: "24 قطعة" },
      { name: "آمن للمايكروويف", value: "نعم" },
      { name: "التصميم", value: "عصري مورد" },
    ],
    offers: [
      { companyId: "c2", price: 3200, inStock: true, warranty: "بدون" },
      { companyId: "c3", price: 3400, inStock: true, warranty: "بدون" },
    ],
  },
  {
    id: "p4",
    name: "مكواة بخار لاسلكية 2400 واط",
    category: "الأجهزة الكهربائية",
    image: "https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?w=500&q=80",
    description: "مكواة بخار قوية لاسلكية لسهولة الكي دون عوائق، بخار عمودي.",
    features: [
      { name: "القوة", value: "2400 واط" },
      { name: "لاسلكية", value: "نعم" },
      { name: "بخار عمودي", value: "نعم" },
      { name: "خاصية التنظيف الذاتي", value: "متوفرة" },
    ],
    offers: [
      { companyId: "c1", price: 1800, inStock: true, warranty: "سنة" },
      { companyId: "c4", price: 1750, inStock: true, warranty: "سنتين" },
    ],
  },
  {
    id: "p5",
    name: "طقم كاسات كريستال بوهيمي",
    category: "أدوات السفرة",
    image: "https://images.unsplash.com/photo-1574343105741-9d9fc94e21a2?w=500&q=80",
    description: "طقم كاسات للمشروبات بتصميم كلاسيكي محفور، يضيف فخامة للضيافة.",
    features: [
      { name: "الخامة", value: "كريستال" },
      { name: "عدد القطع", value: "6 قطع" },
      { name: "المنشأ", value: "التشيك" },
    ],
    offers: [
      { companyId: "c2", price: 850, inStock: true, warranty: "بدون" },
      { companyId: "c3", price: 800, inStock: false, warranty: "بدون" },
      { companyId: "c4", price: 900, inStock: true, warranty: "بدون" },
    ],
  }
];
