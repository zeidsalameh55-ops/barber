
import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'ar';

const translations = {
  en: {
    nav: { home: 'Home', services: 'Services', barbers: 'Barbers', gallery: 'Gallery', book: 'Book Now', staff: 'Staff Access' },
    footer: { 
      aboutTitle: 'Dollar Barbershop',
      about: 'Experience the art of traditional grooming in a modern, luxury setting. We are dedicated to providing the finest cuts and shaves.', 
      contact: 'Contact', 
      hours: 'Hours', 
      rights: 'All rights reserved.',
      portal: 'Staff Portal'
    },
    home: {
      est: 'Established 2019',
      title1: 'Precision Cuts',
      title2: 'Timeless Value',
      sub: 'Elevate your grooming routine with our master barbers. Where classic techniques meet modern luxury.',
      book: 'Book Appointment',
      view: 'View Services',
      introTitle: 'More Than a Haircut',
      introBody: "We believe that grooming is an essential part of a man's character. At Dollar, we don't just cut hair; we cultivate confidence. Relax in our premium leather chairs, enjoy a complimentary beverage, and let our experts take care of the rest.",
      sigServices: 'Signature Services',
      curated: 'Curated for the modern gentleman',
      viewAll: 'All Services',
      quote: "Best barbershop in the city. The attention to detail is unmatched and the atmosphere is pure class.",
      customer: "Jonathan D., Loyal Customer"
    },
    services: { 
      title: 'Our Services', 
      sub: 'Expertly crafted treatments for the modern man.', 
      book: 'Book Now', 
      loading: 'Loading services...', 
      empty: 'No services available at the moment.',
      min: 'min'
    },
    barbers: { 
      title: 'Meet The Team', 
      sub: 'Master craftsmen dedicated to the art of barbering.', 
      book: 'Book Appointment',
      loading: 'Loading barbers...',
      master: 'Master Barber' 
    },
    gallery: { 
      title: 'Gallery', 
      sub: 'A visual journey through our craft and space.', 
      loading: 'Loading gallery...',
      all: 'All',
      interior: 'Interior',
      style: 'Style & Cut',
      before_after: 'Before & After',
      empty: 'No images found in this category.'
    },
    booking: {
      title: 'Book Appointment',
      sub: 'Select your preferences to secure your spot.',
      step1: 'Select Service',
      step2: 'Choose Professional',
      step3: 'Select Date & Time',
      step4: 'Final Details',
      summary: 'Booking Summary',
      total: 'Total',
      confirm: 'Confirm Booking',
      confirmed: 'Confirmed',
      seeYou: "We'll see you soon",
      done: 'Done',
      morning: 'Morning',
      afternoon: 'Afternoon',
      evening: 'Evening',
      name: 'Your Full Name',
      phone: 'Phone Number',
      checking: 'Checking availability...',
      noSlots: 'No slots available for this date.',
      barber: 'Barber',
      service: 'Service',
      date: 'Date',
      time: 'Time',
      today: 'Today',
      tomorrow: 'Tomorrow'
    }
  },
  ar: {
    nav: { home: 'الرئيسية', services: 'خدماتنا', barbers: 'الحلاقين', gallery: 'المعرض', book: 'احجز الآن', staff: 'دخول الموظفين' },
    footer: { 
      aboutTitle: 'صالون دولار',
      about: 'استمتع بفن الحلاقة التقليدية في بيئة عصرية فاخرة. نحن ملتزمون بتقديم أفضل القصات وتشذيب اللحية.', 
      contact: 'تواصل معنا', 
      hours: 'ساعات العمل', 
      rights: 'جميع الحقوق محفوظة.',
      portal: 'بوابة الموظفين'
    },
    home: {
      est: 'تأسس عام 2019',
      title1: 'قصات دقيقة',
      title2: 'قيمة خالدة',
      sub: 'ارتقِ بروتين العناية الشخصية مع أمهر الحلاقين لدينا. حيث تلتقي التقنيات الكلاسيكية بالفخامة العصرية.',
      book: 'احجز موعدك',
      view: 'عرض الخدمات',
      introTitle: 'أكثر من مجرد قصة شعر',
      introBody: 'نؤمن بأن العناية بالمظهر جزء أساسي من شخصية الرجل. في دولار، نحن لا نقص الشعر فحسب؛ بل نصنع الثقة. استرخِ في مقاعدنا الجلدية الفاخرة، واستمتع بمشروب مجاني، ودع خبراءنا يهتمون بالباقي.',
      sigServices: 'خدماتنا المميزة',
      curated: 'مصممة خصيصاً للرجل العصري',
      viewAll: 'كل الخدمات',
      quote: "أفضل صالون حلاقة في المدينة. الاهتمام بالتفاصيل لا مثيل له والجو العام قمة في الرقي.",
      customer: "جوناثان د.، عميل دائم"
    },
    services: { 
      title: 'خدماتنا', 
      sub: 'علاجات مصممة خصيصاً للرجل العصري.', 
      book: 'احجز الآن', 
      loading: 'جاري تحميل الخدمات...', 
      empty: 'لا توجد خدمات متاحة حالياً.',
      min: 'دقيقة'
    },
    barbers: { 
      title: 'فريق العمل', 
      sub: 'حرفيون ماهرون مكرسون لفن الحلاقة.', 
      book: 'احجز موعد', 
      loading: 'جاري تحميل الحلاقين...',
      master: 'حلاق محترف' 
    },
    gallery: { 
      title: 'المعرض', 
      sub: 'رحلة بصرية عبر حرفتنا ومكاننا.', 
      loading: 'جاري تحميل المعرض...',
      all: 'الكل',
      interior: 'الداخلية',
      style: 'قصات',
      before_after: 'قبل وبعد',
      empty: 'لا توجد صور في هذه الفئة.'
    },
    booking: {
      title: 'حجز موعد',
      sub: 'اختر تفضيلاتك لتأمين مكانك.',
      step1: 'اختر الخدمة',
      step2: 'اختر الحلاق',
      step3: 'التاريخ والوقت',
      step4: 'التفاصيل النهائية',
      summary: 'ملخص الحجز',
      total: 'المجموع',
      confirm: 'تأكيد الحجز',
      confirmed: 'تم التأكيد',
      seeYou: 'نراك قريباً',
      done: 'تم',
      morning: 'صباحاً',
      afternoon: 'ظهراً',
      evening: 'مساءً',
      name: 'الاسم الكامل',
      phone: 'رقم الهاتف',
      checking: 'جاري التحقق من التوفر...',
      noSlots: 'لا توجد مواعيد متاحة في هذا التاريخ.',
      barber: 'الحلاق',
      service: 'الخدمة',
      date: 'التاريخ',
      time: 'الوقت',
      today: 'اليوم',
      tomorrow: 'غداً'
    }
  }
};

const LanguageContext = createContext<any>(null);

export const LanguageProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (path: string) => {
    const keys = path.split('.');
    // @ts-ignore
    let current: any = translations[language];
    for (const key of keys) {
      if (current[key] === undefined) return path;
      current = current[key];
    }
    return current;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  };

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    
    // Add font for Arabic
    if (language === 'ar') {
       document.body.classList.add('font-arabic');
    } else {
       document.body.classList.remove('font-arabic');
    }
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
