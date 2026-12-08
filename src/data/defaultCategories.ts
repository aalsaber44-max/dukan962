import type { Category } from '../types/furniture';

export const defaultCategories: Category[] = [
  {
    id: 'tables', name: 'طاولات', image: 'https://i.postimg.cc/nLGkrKg6/Designer-(3).png',
    bannerImage: 'https://i.postimg.cc/nLGkrKg6/Designer-(3).png', mobileBannerImage: 'https://i.postimg.cc/nLGkrKg6/Designer-(3).png',
    title: 'طاولات عصرية تجمع بين الأناقة والعملية',
    description: 'اكتشف تشكيلتنا المميزة من الطاولات المصممة لتناسب كافة زوايا منزلك. تصاميم فاخرة، خامات متينة، وأسعار منافسة مع خدمة المعاينة عند الاستلام والتوصيل لكل المحافظات',
    buttonText: 'استكشف طاولات العرض الآن', badgeText: 'يوجد معاينة عند وصول الطلب', isActive: true, order: 1,
  },
  {
    id: 'shoes', name: 'أحذية', image: 'https://i.postimg.cc/Ls3T5kwz/Designer-(1).png',
    bannerImage: 'https://i.postimg.cc/Ls3T5kwz/Designer-(1).png', mobileBannerImage: 'https://i.postimg.cc/Ls3T5kwz/Designer-(1).png',
    title: 'أحدث صيحات الأحذية',
    description: 'خامات عالية الجودة وتصاميم عصرية تناسب كل الأذواق. راحة وتميز في كل خطوة.',
    buttonText: 'استكشف الأحذية الآن', badgeText: 'خامات أصلية', isActive: true, order: 2,
  },
  {
    id: 'perfumes', name: 'عطور', image: 'https://i.postimg.cc/R0LRh1yY/Designer.png',
    bannerImage: 'https://i.postimg.cc/R0LRh1yY/Designer.png', mobileBannerImage: 'https://i.postimg.cc/R0LRh1yY/Designer.png',
    title: 'عطور تدوم طويلاً',
    description: 'عطور فاخرة بتركيزات عالية تناسب جميع المناسبات. عبق يبقى معك طوال اليوم.',
    buttonText: 'استكشف العطور الآن', badgeText: 'عطور فاخرة', isActive: true, order: 3,
  },
  {
    id: 'ramadan', name: 'زينة رمضان', image: 'https://i.postimg.cc/vmtzT7CF/Designer-(2).png',
    bannerImage: 'https://i.postimg.cc/vmtzT7CF/Designer-(2).png', mobileBannerImage: 'https://i.postimg.cc/vmtzT7CF/Designer-(2).png',
    title: 'زينة رمضان.. أضف البهجة لبيتك',
    description: 'فوانيس وزينة رمضانية مميزة لاستقبال الشهر الفضيل بأجواء روحانية ومبهجة.',
    buttonText: 'استكشف زينة رمضان', badgeText: 'أجواء رمضانية', isActive: true, order: 4,
  },
];
