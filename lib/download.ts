
import JSZip from 'jszip';

// Helper to simplify the file listing below
const FILES: Record<string, string> = {
  'package.json': `{
  "name": "dollar-barbershop",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.39.7",
    "jszip": "^3.10.1",
    "lucide-react": "^0.344.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.22.3"
  },
  "devDependencies": {
    "@types/react": "^18.2.64",
    "@types/react-dom": "^18.2.21",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.18",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "typescript": "^5.2.2",
    "vite": "^5.1.4"
  }
}`,
  'tsconfig.json': `{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}`,
  'tsconfig.node.json': `{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}`,
  'vite.config.ts': `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
})`,
  'tailwind.config.js': `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        dark: {
          950: '#0a0a0a', // Deep black
          900: '#171717', // Charcoal
          800: '#262626', // Dark grey
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}`,
  'postcss.config.js': `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`,
  'index.html': `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <meta name="description" content="Dollar Barbershop: Premium luxury barbershop.">
    <title>Dollar Barbershop | Premium Grooming</title>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
  </head>
  <body class="bg-neutral-950 text-neutral-200">
    <div id="root"></div>
    <script type="module" src="/src/index.tsx"></script>
  </body>
</html>`,
  'README.md': `# Dollar Barbershop Platform

A premium barbershop management system with customer booking and an admin dashboard.

## Setup

1. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

2. **Environment Variables**
   Create a \`.env\` file in the root directory:
   \`\`\`
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   \`\`\`

3. **Run Development Server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Build for Production**
   \`\`\`bash
   npm run build
   \`\`\`
`,
  'src/index.tsx': `import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const root = createRoot(document.getElementById('root')!);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,
  'src/index.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background-color: #0a0a0a;
  color: #e5e5e5;
  overflow-x: hidden;
  -webkit-tap-highlight-color: transparent;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
::-webkit-scrollbar-track {
  background: #171717;
}
::-webkit-scrollbar-thumb {
  background: #262626;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #d97706;
}

/* Utility to hide scrollbar but keep functionality */
.scrollbar-hide::-webkit-scrollbar {
    display: none;
}
.scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
}

/* Prevent iOS zoom on inputs */
input, select, textarea {
  font-size: 16px !important;
}

/* Arabic Font Support if needed */
.font-arabic {
  font-family: 'Inter', sans-serif; /* Or a specific Arabic font */
}`,
  'src/App.tsx': `import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Barbers from './pages/Barbers';
import Gallery from './pages/Gallery';
import Booking from './pages/Booking';
import AdminLogin from './pages/admin/AdminLogin';
import Dashboard from './pages/admin/Dashboard';
import Appointments from './pages/admin/Appointments';
import ManageBarbers from './pages/admin/ManageBarbers';
import ManageServices from './pages/admin/ManageServices';
import ManageGallery from './pages/admin/ManageGallery';
import { LanguageProvider } from './lib/i18n';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Layout><Home /></Layout>} />
          <Route path="/services" element={<Layout><Services /></Layout>} />
          <Route path="/barbers" element={<Layout><Barbers /></Layout>} />
          <Route path="/gallery" element={<Layout><Gallery /></Layout>} />
          <Route path="/booking" element={<Layout><Booking /></Layout>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/*" element={<Dashboard />}>
            <Route path="appointments" element={<Appointments />} />
            <Route path="barbers" element={<ManageBarbers />} />
            <Route path="services" element={<ManageServices />} />
            <Route path="gallery" element={<ManageGallery />} />
          </Route>
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;`,
  'src/types.ts': `export interface Barber {
  id: string;
  name: string;
  bio: string;
  image_url: string;
  created_at?: string;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number; // minutes
  created_at?: string;
}

export interface Appointment {
  id: string;
  customer_name: string;
  customer_phone: string;
  barber_id: string;
  service_id: string;
  start_time: string; // ISO String
  end_time: string;   // ISO String
  status: 'pending' | 'approved' | 'canceled';
  payment_method: string;
  created_at?: string;
  
  // Helper fields for joined queries
  barbers?: Barber;
  services?: Service;
  
  // Legacy UI compat
  date?: string; 
  time?: string;
}

export interface GalleryItem {
  id: string;
  image_url: string;
  type: 'interior' | 'before_after' | 'style';
  created_at?: string;
}`,
  'src/lib/supabase.ts': `import { createClient } from '@supabase/supabase-js';

// --- CONFIGURATION ---
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

// MOCK_MODE: 
// If true, the app simulates backend responses.
export const MOCK_MODE = true; 

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// --- MOCK DATA STORE ---
export const MOCK_DATA = {
  barbers: [
    { id: '1', name: 'James Carter', bio: 'Master Barber with 10 years of experience specializing in fades and classic cuts.', image_url: 'https://images.unsplash.com/photo-1621605815971-fbc98d6d4e85?q=80&w=2070' },
    { id: '2', name: 'David Chen', bio: 'Expert in traditional straight razor shaves, beard sculpting, and skin care.', image_url: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1881' },
    { id: '3', name: 'Marcus Thorne', bio: 'Specialist in modern texturizing, scissor cuts, and styling trends.', image_url: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=1887' },
  ],
  services: [
    { id: '1', name: 'The Dollar Cut', price: 45, duration: 45 },
    { id: '2', name: 'Skin Fade', price: 50, duration: 60 },
    { id: '3', name: 'Beard Sculpt & Trim', price: 25, duration: 30 },
    { id: '4', name: 'Hot Towel Shave', price: 35, duration: 45 },
    { id: '5', name: 'The Full Service', price: 80, duration: 90 },
  ],
  gallery: [
    { id: '1', type: 'interior', image_url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074' },
    { id: '2', type: 'style', image_url: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=2070' },
    { id: '3', type: 'style', image_url: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=1887' },
    { id: '4', type: 'interior', image_url: 'https://images.unsplash.com/photo-1503951914875-452162b7f304?q=80&w=2070' },
    { id: '5', type: 'before_after', image_url: 'https://images.unsplash.com/photo-1593696954577-ab3d39317b97?q=80&w=2000' },
  ]
};

export const fetchTable = async (table: string) => {
  if (MOCK_MODE) {
    // @ts-ignore
    return MOCK_DATA[table] || [];
  }

  try {
    const { data, error } = await supabase.from(table).select('*');
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.warn(\`Fetch failed for \${table}, falling back to mock data.\`);
    // @ts-ignore
    return MOCK_DATA[table] || [];
  }
};

export const invokeFunction = async (functionName: string, body: any) => {
  if (MOCK_MODE) {
    return handleMockCalls(functionName, body);
  }

  const { data, error } = await supabase.functions.invoke(functionName, {
    body: body,
  });

  if (error) {
    throw new Error(error.message || typeof error === 'string' ? error : 'Unknown API Error');
  }
  return data;
};

const handleMockCalls = async (functionName: string, body: any) => {
  console.log(\`[Mock Backend] Calling \${functionName} with\`, body);
  await new Promise(r => setTimeout(r, 800)); 

  switch (functionName) {
    case 'admin-auth':
      if (body.pin === '1234') return { token: 'mock-admin-token-jwt', valid: true };
      throw new Error('Invalid PIN');

    case 'book-appointment':
      // Simulate conflict check: 50% chance of conflict if minutes are 00
      const date = new Date(body.isoDate);
      if (date.getMinutes() === 0 && Math.random() > 0.9) {
         throw new Error('Time slot no longer available.');
      }
      return { success: true, id: 'mock-id-' + Math.random() };

    default:
      throw new Error('Function not found');
  }
};

export const uploadImage = async (file: File, folder: string = 'uploads'): Promise<string | null> => {
  if (MOCK_MODE) {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(URL.createObjectURL(file)); 
      }, 1000);
    });
  }

  try {
    const fileExt = file.name.split('.').pop();
    const fileName = \`\${Math.random().toString(36).substring(2)}.\${fileExt}\`;
    const filePath = \`\${folder}/\${fileName}\`;

    const { error: uploadError } = await supabase.storage
      .from('barbershop-assets')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from('barbershop-assets')
      .getPublicUrl(filePath);

    return data.publicUrl;
  } catch (error) {
    console.error('Error uploading image:', error);
    return URL.createObjectURL(file);
  }
};`,
  'src/lib/i18n.tsx': `import React, { createContext, useContext, useState, useEffect } from 'react';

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

export const useLanguage = () => useContext(LanguageContext);`,
  'src/components/Layout.tsx': `import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, DollarSign, Lock, Globe } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { t, toggleLanguage, language } = useLanguage();

  const isAdmin = location.pathname.startsWith('/admin');
  const isBooking = location.pathname === '/booking';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.services'), path: '/services' },
    { name: t('nav.barbers'), path: '/barbers' },
    { name: t('nav.gallery'), path: '/gallery' },
    { name: t('nav.book'), path: '/booking', cta: true },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-dark-950 text-neutral-200 font-sans selection:bg-gold-600 selection:text-white">
      {/* Navigation */}
      {!isAdmin && (
        <nav
          className={\`fixed w-full z-50 transition-all duration-300 border-b \${
            isScrolled || mobileMenuOpen
              ? 'bg-dark-950/95 backdrop-blur-sm border-dark-800 py-3 md:py-4'
              : 'bg-transparent border-transparent py-4 md:py-6'
          }\`}
        >
          <div className="container mx-auto px-6 flex justify-between items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-gold-600 rounded-sm group-hover:bg-gold-500 transition-colors">
                <DollarSign className="h-6 w-6 text-black" />
              </div>
              <span className="font-serif text-xl md:text-2xl font-bold tracking-wider text-white">
                DOLLAR
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={\`\${
                    link.cta
                      ? 'px-6 py-2 bg-gold-600 text-black font-semibold rounded hover:bg-gold-500 transition-transform hover:scale-105'
                      : 'text-sm uppercase tracking-widest hover:text-gold-500 transition-colors'
                  } \${location.pathname === link.path && !link.cta ? 'text-gold-500' : ''}\`}
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Language Toggle (Desktop) */}
              <button 
                onClick={toggleLanguage}
                className="flex items-center gap-1 text-sm font-medium text-neutral-400 hover:text-white transition-colors border border-dark-800 px-3 py-1 rounded bg-dark-900"
              >
                <Globe size={14} />
                <span>{language === 'en' ? 'AR' : 'EN'}</span>
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex items-center gap-4 md:hidden">
              <button 
                  onClick={toggleLanguage}
                  className="text-sm font-bold text-gold-500"
              >
                  {language === 'en' ? 'AR' : 'EN'}
              </button>
              <button
                className="text-white p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>

          {/* Mobile Nav Overlay */}
          {mobileMenuOpen && (
            <div className="md:hidden fixed inset-0 top-[70px] w-full bg-dark-950/95 backdrop-blur-lg border-t border-dark-800 flex flex-col animate-in slide-in-from-right-10 duration-200 overflow-y-auto p-6 pb-32">
              <div className="flex flex-col gap-6 mt-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={\`block text-center py-4 text-lg \${
                      link.cta
                        ? 'bg-gold-600 text-black font-bold rounded shadow-lg shadow-gold-600/20'
                        : 'text-neutral-300 hover:text-white uppercase tracking-widest border-b border-dark-800 pb-6'
                    }\`}
                  >
                    {link.name}
                  </Link>
                ))}
                
                <Link 
                  to="/admin" 
                  className="mt-4 flex items-center justify-center gap-2 text-center text-neutral-500 text-sm uppercase tracking-widest hover:text-white transition-colors py-4 border border-dashed border-dark-800 rounded"
                >
                  <Lock size={14} /> {t('nav.staff')}
                </Link>
              </div>
            </div>
          )}
        </nav>
      )}

      {/* Main Content */}
      <main className={\`flex-grow \${!isAdmin ? 'pt-0' : ''}\`}>
        {children}
      </main>

      {/* Footer */}
      {!isAdmin && !isBooking && (
        <footer className="bg-dark-900 border-t border-dark-800 py-12">
          <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-serif text-xl text-white mb-4">{t('footer.aboutTitle')}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">
                {t('footer.about')}
              </p>
            </div>
            <div>
              <h3 className="font-serif text-xl text-white mb-4">{t('footer.contact')}</h3>
              <p className="text-neutral-500 text-sm mb-2">123 Main St, Cityville</p>
              <p className="text-neutral-500 text-sm mb-2">(555) 123-4567</p>
              <p className="text-neutral-500 text-sm">info@dollarbarber.com</p>
            </div>
            <div className={language === 'ar' ? 'md:text-left' : 'md:text-right'}>
              <h3 className="font-serif text-xl text-white mb-4">{t('footer.hours')}</h3>
              <p className="text-neutral-500 text-sm mb-1">Mon - Fri: 9am - 8pm</p>
              <p className="text-neutral-500 text-sm mb-1">Saturday: 10am - 6pm</p>
              <p className="text-neutral-500 text-sm">Sunday: Closed</p>
            </div>
          </div>
          <div className="container mx-auto px-6 mt-12 pt-8 border-t border-dark-800 text-center text-neutral-600 text-xs">
            <p>&copy; {new Date().getFullYear()} Dollar Barbershop. {t('footer.rights')}</p>
            <Link 
              to="/admin" 
              className="mt-6 inline-flex items-center gap-2 text-neutral-500 hover:text-gold-500 transition-colors px-4 py-2 rounded border border-dark-800 hover:border-gold-600/30 bg-dark-950"
            >
              <Lock size={10} /> {t('footer.portal')}
            </Link>
          </div>
        </footer>
      )}
    </div>
  );
};

export default Layout;`,
  'src/components/AdminLayout.tsx': `import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Calendar, Users, Scissors, Image, LogOut, FolderDown, Home } from 'lucide-react';
import { downloadProject } from '../lib/download';

const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('admin_pin_verified');
    navigate('/admin');
  };

  const menuItems = [
    { name: 'Appointments', path: '/admin/appointments', icon: Calendar },
    { name: 'Barbers', path: '/admin/barbers', icon: Users },
    { name: 'Services', path: '/admin/services', icon: Scissors },
    { name: 'Gallery', path: '/admin/gallery', icon: Image },
  ];

  return (
    <div className="min-h-screen flex bg-dark-950 text-neutral-200">
      {/* Sidebar */}
      <aside className="w-64 bg-dark-900 border-r border-dark-800 flex flex-col fixed h-full z-10 hidden md:flex">
        <div className="p-6 border-b border-dark-800">
          <h2 className="font-serif text-xl font-bold text-gold-500">Admin Portal</h2>
          <p className="text-xs text-neutral-500 mt-1">Dollar Management</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={\`flex items-center gap-3 px-4 py-3 rounded-md transition-colors \${
                  isActive 
                    ? 'bg-gold-600/10 text-gold-500 border border-gold-600/20' 
                    : 'text-neutral-400 hover:bg-dark-800 hover:text-white'
                }\`}
              >
                <Icon size={18} />
                <span className="font-medium">{item.name}</span>
              </Link>
            );
          })}

          <div className="pt-4 mt-4 border-t border-dark-800">
            <button
              onClick={downloadProject}
              className="flex items-center gap-3 px-4 py-3 w-full text-left text-neutral-400 hover:bg-dark-800 hover:text-white rounded-md transition-colors"
            >
              <FolderDown size={18} />
              <span className="font-medium">Download Code</span>
            </button>
          </div>
        </nav>

        <div className="p-4 border-t border-dark-800">
          <Link 
            to="/" 
            className="flex items-center gap-3 px-4 py-3 w-full text-left text-neutral-400 hover:bg-dark-800 hover:text-white rounded-md transition-colors mb-2"
          >
            <Home size={18} />
            <span>Back to Website</span>
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-left text-red-400 hover:bg-red-900/10 rounded-md transition-colors"
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full bg-dark-900 border-b border-dark-800 z-20 flex items-center justify-between p-4">
         <div className="flex items-center gap-3">
           <Link to="/" className="text-neutral-400 hover:text-white p-1">
              <Home size={20} />
           </Link>
           <span className="font-serif font-bold text-gold-500">Admin</span>
         </div>
         <button onClick={handleLogout} className="text-xs text-red-400">Logout</button>
      </div>

      {/* Content Area */}
      <main className="flex-1 md:ml-64 p-6 md:p-10 mt-12 md:mt-0 overflow-y-auto mb-16 md:mb-0">
        {children}
      </main>
      
      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 w-full bg-dark-900 border-t border-dark-800 flex justify-around p-2 z-20">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
             <Link
                key={item.path}
                to={item.path}
                className={\`p-2 rounded-full \${isActive ? 'text-gold-500 bg-dark-800' : 'text-neutral-500'}\`}
             >
               <Icon size={20} />
             </Link>
          )
        })}
        <button onClick={downloadProject} className="p-2 rounded-full text-neutral-500">
          <FolderDown size={20} />
        </button>
      </nav>
    </div>
  );
};

export default AdminLayout;`,
  'src/components/LazyImage.tsx': `import React, { useState, useEffect, useRef } from 'react';

interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  placeholder?: string;
}

const LazyImage: React.FC<LazyImageProps> = ({ src, placeholder, className, alt, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      });
    });

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={imgRef} 
      className={\`relative overflow-hidden bg-dark-800 \${className}\`}
      {...props}
    >
      {isInView && (
        <img
          src={src}
          alt={alt}
          className={\`w-full h-full object-cover transition-opacity duration-700 ease-in-out \${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }\`}
          onLoad={() => setIsLoaded(true)}
        />
      )}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-dark-800 animate-pulse">
          <span className="text-dark-700">Loading...</span>
        </div>
      )}
    </div>
  );
};

export default LazyImage;`,
  'src/pages/Home.tsx': `import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

const Home: React.FC = () => {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden py-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" 
            alt="Barbershop Interior" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <p className="text-gold-500 tracking-[0.3em] uppercase text-xs md:text-sm font-bold mb-4">{t('home.est')}</p>
          <h1 className="font-serif text-4xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            {t('home.title1')} <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-700">{t('home.title2')}</span>
          </h1>
          <p className="text-neutral-300 text-base md:text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            {t('home.sub')}
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <Link 
              to="/booking" 
              className="w-full md:w-auto px-8 py-4 bg-gold-600 text-black font-bold rounded hover:bg-gold-500 transition-all hover:scale-105 min-w-[200px]"
            >
              {t('home.book')}
            </Link>
            <Link 
              to="/services" 
              className="w-full md:w-auto px-8 py-4 border border-white/20 text-white font-medium rounded hover:bg-white/10 transition-all min-w-[200px] backdrop-blur-sm"
            >
              {t('home.view')}
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-24 bg-dark-950">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">{t('home.introTitle')}</h2>
          <div className="w-24 h-1 bg-gold-600 mx-auto mb-8"></div>
          <p className="text-neutral-400 max-w-2xl mx-auto leading-relaxed text-lg">
            {t('home.introBody')}
          </p>
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="py-16 md:py-24 bg-dark-900 border-y border-dark-800">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-8 md:mb-12">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl text-white">{t('home.sigServices')}</h2>
              <p className="text-neutral-500 mt-2 text-sm md:text-base">{t('home.curated')}</p>
            </div>
            <Link to="/services" className="hidden md:flex items-center text-gold-500 hover:text-gold-400 gap-2 text-sm font-bold uppercase tracking-widest">
              {t('home.viewAll')} <ArrowIcon size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: 'The Dollar Cut', price: '$45', desc: 'Precision haircut, hot towel finish, and styling consultation.' },
              { title: 'Traditional Shave', price: '$35', desc: 'Straight razor shave with hot lather and essential oils.' },
              { title: 'Beard Sculpting', price: '$25', desc: 'Detailed beard trimming and shaping with razor line-up.' },
            ].map((s, i) => (
              <div key={i} className="bg-dark-950 p-6 md:p-8 border border-dark-800 hover:border-gold-600/50 transition-colors group">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-serif text-xl text-white group-hover:text-gold-500 transition-colors">{s.title}</h3>
                  <span className="text-gold-500 font-bold">{s.price}</span>
                </div>
                <p className="text-neutral-500 text-sm mb-6">{s.desc}</p>
                <Link to="/booking" className="text-xs font-bold uppercase tracking-widest text-neutral-300 group-hover:text-white border-b border-transparent group-hover:border-white pb-1 transition-all">
                  {t('home.book')}
                </Link>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
             <Link to="/services" className="text-gold-500 text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2">
               {t('home.viewAll')} <ArrowIcon size={14}/>
             </Link>
          </div>
        </div>
      </section>

      {/* Testimonials / Vibe */}
      <section className="py-16 md:py-24 relative overflow-hidden">
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
         <div className="container mx-auto px-6 relative z-10 text-center">
            <div className="flex justify-center gap-1 text-gold-500 mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
            <blockquote className="font-serif text-xl md:text-4xl text-white max-w-4xl mx-auto leading-normal mb-8">
              "{t('home.quote')}"
            </blockquote>
            <cite className="text-neutral-500 not-italic font-medium">— {t('home.customer')}</cite>
         </div>
      </section>
    </div>
  );
};

export default Home;`,
  'src/pages/Services.tsx': `import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchTable } from '../lib/supabase';
import { Service } from '../types';
import { Scissors, Clock, DollarSign } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

const Services: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    const fetchServices = async () => {
      const data = await fetchTable('services');
      setServices((data as Service[]).sort((a, b) => a.price - b.price));
      setLoading(false);
    };
    fetchServices();
  }, []);

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-dark-950">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl text-white mb-4">{t('services.title')}</h1>
          <p className="text-neutral-400">{t('services.sub')}</p>
        </div>

        {loading ? (
          <div className="flex justify-center text-gold-500 py-20">{t('services.loading')}</div>
        ) : (
          <div className="grid gap-6">
            {services.map((service) => (
              <div 
                key={service.id} 
                className="group flex flex-col md:flex-row items-center justify-between bg-dark-900 border border-dark-800 p-6 md:p-8 rounded-sm hover:border-gold-600/30 transition-all"
              >
                <div className="flex items-start gap-6 mb-4 md:mb-0 w-full md:w-auto">
                  <div className="p-4 bg-dark-950 rounded-full text-gold-500 border border-dark-800">
                    <Scissors size={24} />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl text-white group-hover:text-gold-500 transition-colors">
                      {service.name}
                    </h3>
                    <div className="flex items-center gap-4 mt-2 text-neutral-500 text-sm">
                      <span className="flex items-center gap-1"><Clock size={14} /> {service.duration} {t('services.min')}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between w-full md:w-auto gap-8 border-t md:border-t-0 border-dark-800 pt-4 md:pt-0">
                  <span className="font-serif text-3xl text-white">\${service.price}</span>
                  <Link 
                    to={\`/booking?service=\${service.id}\`}
                    className="px-6 py-2 bg-white text-black font-bold text-sm uppercase tracking-wider rounded hover:bg-gold-500 transition-colors"
                  >
                    {t('services.book')}
                  </Link>
                </div>
              </div>
            ))}

            {services.length === 0 && (
              <p className="text-center text-neutral-500">{t('services.empty')}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;`,
  'src/pages/Barbers.tsx': `import React, { useEffect, useState } from 'react';
import { fetchTable } from '../lib/supabase';
import { Barber } from '../types';
import { Link } from 'react-router-dom';
import { useLanguage } from '../lib/i18n';

const Barbers: React.FC = () => {
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    const fetchBarbers = async () => {
      const data = await fetchTable('barbers');
      setBarbers(data as Barber[]);
      setLoading(false);
    };
    fetchBarbers();
  }, []);

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-dark-950">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl text-white mb-4">{t('barbers.title')}</h1>
          <p className="text-neutral-400">{t('barbers.sub')}</p>
        </div>

        {loading ? (
          <div className="flex justify-center text-gold-500 py-20">{t('barbers.loading')}</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {barbers.map((barber) => (
              <div key={barber.id} className="group bg-dark-900 border border-dark-800 overflow-hidden">
                <div className="h-80 overflow-hidden relative">
                  <img 
                    src={barber.image_url || 'https://images.unsplash.com/photo-1621605815971-fbc98d6d4e85?q=80&w=2070&auto=format&fit=crop'} 
                    alt={barber.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent opacity-80"></div>
                  <div className="absolute bottom-0 left-0 w-full p-6">
                    <h3 className="font-serif text-2xl text-white mb-1">{barber.name}</h3>
                    <p className="text-gold-500 text-xs font-bold uppercase tracking-widest">{t('barbers.master')}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-neutral-400 text-sm leading-relaxed mb-6 min-h-[60px]">
                    {barber.bio || "Specializing in classic cuts and hot towel shaves."}
                  </p>
                  <Link 
                    to={\`/booking?barber=\${barber.id}\`}
                    className="block w-full py-3 text-center border border-dark-700 text-neutral-300 hover:bg-gold-600 hover:text-black hover:border-gold-600 transition-all uppercase text-xs font-bold tracking-widest"
                  >
                    {t('barbers.book')}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Barbers;`,
  'src/pages/Gallery.tsx': `import React, { useEffect, useState } from 'react';
import { fetchTable } from '../lib/supabase';
import { GalleryItem } from '../types';
import LazyImage from '../components/LazyImage';
import { useLanguage } from '../lib/i18n';

const Gallery: React.FC = () => {
  const [images, setImages] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');
  const { t } = useLanguage();

  useEffect(() => {
    const fetchImages = async () => {
      const data = await fetchTable('gallery');
      setImages(data as GalleryItem[]);
      setLoading(false);
    };
    fetchImages();
  }, []);

  const filteredImages = filter === 'all' 
    ? images 
    : images.filter(img => img.type === filter);

  const categories = ['all', 'interior', 'style', 'before_after'];

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-dark-950">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl text-white mb-4">{t('gallery.title')}</h1>
          <p className="text-neutral-400">{t('gallery.sub')}</p>
        </div>

        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              aria-label={\`Filter by \${cat}\`}
              className={\`px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-full transition-all \${
                filter === cat 
                  ? 'bg-gold-600 text-black' 
                  : 'bg-dark-900 text-neutral-500 hover:bg-dark-800 hover:text-white'
              }\`}
            >
              {t(\`gallery.\${cat}\`)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center text-gold-500 animate-pulse">{t('gallery.loading')}</div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
             {filteredImages.map((item) => (
               <div key={item.id} className="break-inside-avoid relative group overflow-hidden rounded-sm border border-dark-800 bg-dark-900">
                 <LazyImage 
                   src={item.image_url} 
                   alt={\`Gallery image \${item.type}\`} 
                   className="w-full h-auto hover:opacity-80 transition-opacity duration-500 min-h-[200px]"
                 />
                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 pointer-events-none">
                   <span className="text-white font-serif italic text-lg capitalize">{item.type.replace('_', ' & ')}</span>
                 </div>
               </div>
             ))}
             {filteredImages.length === 0 && (
               <p className="col-span-full text-center text-neutral-500 py-10">{t('gallery.empty')}</p>
             )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;`,
  'src/pages/Booking.tsx': `import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { fetchTable, invokeFunction } from '../lib/supabase';
import { Barber, Service } from '../types';
import { Calendar, Clock, Check, AlertCircle, Loader2, User, Scissors, ChevronRight, Phone, Sparkles } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

const Booking: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  // --- Data State ---
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  // --- Selection State ---
  const [selectedServiceId, setSelectedServiceId] = useState(searchParams.get('service') || '');
  const [selectedBarberId, setSelectedBarberId] = useState(searchParams.get('barber') || '');
  
  // Date State: Defaults to today
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState('');

  // Customer State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  // --- Logic State ---
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // --- Fetch Initial Data ---
  useEffect(() => {
    const fetchData = async () => {
      const b = await fetchTable('barbers');
      const s = await fetchTable('services');
      
      if (b) setBarbers(b as Barber[]);
      if (s) setServices((s as Service[]).sort((x, y) => x.price - y.price));
      setLoadingData(false);
    };
    fetchData();
  }, []);

  // --- Generate Upcoming Dates (Next 14 days) ---
  const upcomingDates = useMemo(() => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      dates.push({
        full: d.toISOString().split('T')[0],
        dayName: i === 0 ? t('booking.today') : i === 1 ? t('booking.tomorrow') : new Intl.DateTimeFormat(language, { weekday: 'short' }).format(d),
        dayNumber: d.getDate(),
        month: new Intl.DateTimeFormat(language, { month: 'short' }).format(d)
      });
    }
    return dates;
  }, [t, language]);

  // --- Fetch Slots Logic ---
  useEffect(() => {
    if (selectedDate && selectedBarberId && selectedServiceId) {
      fetchAvailability();
      setSelectedTime(''); // Reset time when date/barber changes
    }
  }, [selectedDate, selectedBarberId, selectedServiceId]);

  const fetchAvailability = async () => {
    setLoadingSlots(true);
    setAvailableSlots([]);
    
    // MOCK LOGIC: In production, this calls invokeFunction('get-slots')
    setTimeout(() => {
      const service = services.find(s => s.id === selectedServiceId);
      const duration = service ? service.duration : 30;
      
      const slots = [];
      let start = 10 * 60; // 10:00 AM
      const end = 19 * 60; // 7:00 PM

      while (start + duration <= end) {
        const h = Math.floor(start / 60);
        const m = start % 60;
        const timeStr = \`\${h.toString().padStart(2, '0')}:\${m.toString().padStart(2, '0')}\`;
        
        // Randomly remove some slots to simulate busyness
        if (Math.random() > 0.3) { 
           slots.push(timeStr);
        }
        start += 30;
      }
      setAvailableSlots(slots);
      setLoadingSlots(false);
    }, 600);
  };

  // --- Submit Handler ---
  const handleSubmit = async () => {
    if (!customerName || !customerPhone || !selectedTime) return;

    setSubmitting(true);
    setErrorMsg('');

    try {
      const startDateTime = new Date(\`\${selectedDate}T\${selectedTime}:00\`);
      
      await invokeFunction('book-appointment', {
        customer_name: customerName,
        customer_phone: customerPhone,
        barber_id: selectedBarberId,
        service_id: selectedServiceId,
        isoDate: startDateTime.toISOString()
      });

      setSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Booking failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // --- Derived Data for Summary ---
  const activeService = services.find(s => s.id === selectedServiceId);
  const activeBarber = barbers.find(b => b.id === selectedBarberId);

  const formatTimeSlot = (time: string) => {
    const [h, m] = time.split(':');
    const hour = parseInt(h);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return \`\${hour12}:\${m} \${ampm}\`;
  };

  const groupSlots = (slots: string[]) => {
    const morning = slots.filter(s => parseInt(s.split(':')[0]) < 12);
    const afternoon = slots.filter(s => parseInt(s.split(':')[0]) >= 12 && parseInt(s.split(':')[0]) < 17);
    const evening = slots.filter(s => parseInt(s.split(':')[0]) >= 17);
    return { morning, afternoon, evening };
  };

  const groupedSlots = groupSlots(availableSlots);

  if (success) {
    return (
      <div className="pt-32 min-h-screen bg-dark-950 px-6 flex items-center justify-center">
        <div className="bg-dark-900 border border-gold-600/30 p-10 rounded-sm max-w-md text-center w-full animate-in zoom-in-95 duration-500">
          <div className="w-20 h-20 bg-gold-600 text-black rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(217,119,6,0.3)]">
            <Check size={40} strokeWidth={3} />
          </div>
          <h2 className="font-serif text-3xl text-white mb-2">{t('booking.confirmed')}</h2>
          <p className="text-gold-500 text-sm uppercase tracking-widest font-bold mb-6">{t('booking.seeYou')}</p>
          
          <div className="bg-dark-950 p-6 rounded border border-dark-800 mb-8 text-left space-y-3">
             <div className="flex justify-between">
                <span className="text-neutral-500">{t('booking.service')}</span>
                <span className="text-white font-medium">{activeService?.name}</span>
             </div>
             <div className="flex justify-between">
                <span className="text-neutral-500">{t('booking.barber')}</span>
                <span className="text-white font-medium">{activeBarber?.name}</span>
             </div>
             <div className="flex justify-between border-t border-dark-800 pt-3 mt-2">
                <span className="text-neutral-500">{t('booking.time')}</span>
                <span className="text-gold-500 font-bold">{selectedDate} @ {selectedTime}</span>
             </div>
          </div>

          <button 
            onClick={() => navigate('/')}
            className="w-full py-4 bg-white text-black font-bold uppercase tracking-widest rounded hover:bg-neutral-200 transition-colors"
          >
            {t('booking.done')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-950 pt-20 md:pt-28 pb-32 lg:pb-24">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        {/* Header */}
        <div className="mb-8 lg:mb-10 text-center lg:text-left">
           <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white mb-3">{t('booking.title')}</h1>
           <p className="text-neutral-500 flex items-center justify-center lg:justify-start gap-2 text-sm md:text-base">
             <Sparkles size={16} className="text-gold-500"/>
             {t('booking.sub')}
           </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: FORM */}
          <div className="lg:col-span-8 space-y-8 md:space-y-12">
            
            {/* 1. Services */}
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <h3 className="text-gold-500 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-dark-800 flex items-center justify-center text-white border border-dark-700">1</span>
                  {t('booking.step1')}
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {services.map(s => (
                    <div 
                      key={s.id}
                      onClick={() => setSelectedServiceId(s.id)}
                      className={\`cursor-pointer p-4 md:p-5 rounded border transition-all duration-300 group relative overflow-hidden active:scale-[0.99] touch-manipulation \${
                        selectedServiceId === s.id 
                        ? 'bg-dark-900 border-gold-600 shadow-[0_0_20px_rgba(217,119,6,0.1)]' 
                        : 'bg-dark-900 border-dark-800 hover:border-neutral-600'
                      }\`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className={\`p-2 rounded-md \${selectedServiceId === s.id ? 'bg-gold-600 text-black' : 'bg-dark-800 text-neutral-400'}\`}>
                           <Scissors size={20} />
                        </div>
                        <div className="text-right">
                           <span className={\`block text-lg font-bold \${selectedServiceId === s.id ? 'text-gold-500' : 'text-white'}\`}>\${s.price}</span>
                        </div>
                      </div>
                      <h4 className="text-white font-bold text-lg mb-1">{s.name}</h4>
                      <div className="flex items-center gap-2 text-xs text-neutral-500">
                        <Clock size={12} />
                        <span>{s.duration} {t('services.min')}</span>
                      </div>
                      {selectedServiceId === s.id && (
                        <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-gold-500 shadow-[0_0_10px_#f59e0b]"></div>
                      )}
                    </div>
                  ))}
               </div>
            </section>

            {/* 2. Barbers */}
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
               <h3 className="text-gold-500 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-dark-800 flex items-center justify-center text-white border border-dark-700">2</span>
                  {t('booking.step2')}
               </h3>
               <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x -mx-4 px-4 md:mx-0 md:px-0">
                  {barbers.map(b => (
                    <div 
                      key={b.id}
                      onClick={() => setSelectedBarberId(b.id)}
                      className={\`snap-start shrink-0 w-36 md:w-40 p-4 rounded border text-center cursor-pointer transition-all active:scale-[0.98] \${
                        selectedBarberId === b.id
                        ? 'bg-dark-900 border-gold-600'
                        : 'bg-dark-900 border-dark-800 hover:border-neutral-600'
                      }\`}
                    >
                      <div className={\`w-16 h-16 md:w-20 md:h-20 mx-auto rounded-full overflow-hidden mb-3 border-2 \${selectedBarberId === b.id ? 'border-gold-500' : 'border-dark-700'}\`}>
                        <img src={b.image_url || 'https://placehold.co/150'} alt={b.name} className="w-full h-full object-cover" />
                      </div>
                      <h4 className="text-white font-medium text-sm truncate">{b.name}</h4>
                      <span className="text-xs text-neutral-500">{t('booking.barber')}</span>
                    </div>
                  ))}
               </div>
            </section>

            {/* 3. Date & Time */}
            <section className={\`animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200 transition-opacity \${!selectedServiceId || !selectedBarberId ? 'opacity-50 pointer-events-none grayscale' : 'opacity-100'}\`}>
               <h3 className="text-gold-500 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-dark-800 flex items-center justify-center text-white border border-dark-700">3</span>
                  {t('booking.step3')}
               </h3>
               
               {/* Horizontal Date Strip */}
               <div className="flex gap-3 overflow-x-auto pb-2 mb-6 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 snap-x">
                 {upcomingDates.map((date) => (
                   <button
                     key={date.full}
                     onClick={() => setSelectedDate(date.full)}
                     className={\`snap-start shrink-0 w-20 py-3 rounded border flex flex-col items-center justify-center transition-all active:scale-95 \${
                       selectedDate === date.full
                       ? 'bg-white border-white text-black transform scale-105 font-bold shadow-[0_0_15px_rgba(255,255,255,0.2)]'
                       : 'bg-dark-900 border-dark-800 text-neutral-400 hover:border-neutral-600'
                     }\`}
                   >
                     <span className="text-[10px] uppercase tracking-wider mb-1">{date.dayName}</span>
                     <span className="text-xl leading-none">{date.dayNumber}</span>
                   </button>
                 ))}
               </div>

               {/* Time Slots */}
               <div className="bg-dark-900 border border-dark-800 p-4 md:p-6 rounded min-h-[200px]">
                  {loadingSlots ? (
                    <div className="flex items-center justify-center h-32 text-gold-500 gap-2">
                      <Loader2 className="animate-spin" /> {t('booking.checking')}
                    </div>
                  ) : availableSlots.length === 0 ? (
                     <div className="text-center py-10">
                        <Clock className="mx-auto text-dark-700 mb-2" size={40}/>
                        <p className="text-neutral-500">{t('booking.noSlots')}</p>
                     </div>
                  ) : (
                    <div className="space-y-6">
                      {groupedSlots.morning.length > 0 && (
                        <div>
                          <p className="text-xs text-neutral-500 mb-3 uppercase tracking-widest font-bold">{t('booking.morning')}</p>
                          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                            {groupedSlots.morning.map(t => (
                              <button key={t} onClick={() => setSelectedTime(t)} className={\`py-2 px-1 text-sm rounded border transition-colors active:scale-95 \${selectedTime === t ? 'bg-gold-600 border-gold-600 text-black font-bold' : 'border-dark-700 text-neutral-300 hover:border-gold-600'}\`}>{formatTimeSlot(t)}</button>
                            ))}
                          </div>
                        </div>
                      )}
                      {groupedSlots.afternoon.length > 0 && (
                        <div>
                          <p className="text-xs text-neutral-500 mb-3 uppercase tracking-widest font-bold">{t('booking.afternoon')}</p>
                          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                            {groupedSlots.afternoon.map(t => (
                              <button key={t} onClick={() => setSelectedTime(t)} className={\`py-2 px-1 text-sm rounded border transition-colors active:scale-95 \${selectedTime === t ? 'bg-gold-600 border-gold-600 text-black font-bold' : 'border-dark-700 text-neutral-300 hover:border-gold-600'}\`}>{formatTimeSlot(t)}</button>
                            ))}
                          </div>
                        </div>
                      )}
                      {groupedSlots.evening.length > 0 && (
                        <div>
                          <p className="text-xs text-neutral-500 mb-3 uppercase tracking-widest font-bold">{t('booking.evening')}</p>
                          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                            {groupedSlots.evening.map(t => (
                              <button key={t} onClick={() => setSelectedTime(t)} className={\`py-2 px-1 text-sm rounded border transition-colors active:scale-95 \${selectedTime === t ? 'bg-gold-600 border-gold-600 text-black font-bold' : 'border-dark-700 text-neutral-300 hover:border-gold-600'}\`}>{formatTimeSlot(t)}</button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
               </div>
            </section>

             {/* 4. Info Form (Only shows when time is selected) */}
             {selectedTime && (
               <section className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-4">
                  <h3 className="text-gold-500 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-dark-800 flex items-center justify-center text-white border border-dark-700">4</span>
                      {t('booking.step4')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-dark-900 p-4 md:p-6 rounded border border-dark-800">
                    <div className="relative group">
                      <User className="absolute left-4 rtl:right-4 rtl:left-auto top-3.5 text-neutral-500 group-focus-within:text-gold-500 transition-colors" size={18} />
                      <input 
                        type="text" 
                        placeholder={t('booking.name')}
                        value={customerName}
                        onChange={e => setCustomerName(e.target.value)}
                        className="w-full bg-dark-950 border border-dark-700 text-white pl-12 rtl:pr-12 rtl:pl-4 pr-4 py-3 rounded focus:border-gold-500 focus:outline-none transition-colors text-base"
                      />
                    </div>
                    <div className="relative group">
                      <Phone className="absolute left-4 rtl:right-4 rtl:left-auto top-3.5 text-neutral-500 group-focus-within:text-gold-500 transition-colors" size={18} />
                      <input 
                        type="tel" 
                        placeholder={t('booking.phone')}
                        value={customerPhone}
                        onChange={e => setCustomerPhone(e.target.value)}
                        className="w-full bg-dark-950 border border-dark-700 text-white pl-12 rtl:pr-12 rtl:pl-4 pr-4 py-3 rounded focus:border-gold-500 focus:outline-none transition-colors text-base"
                      />
                    </div>
                  </div>

                  {/* Mobile Summary Inline (Hidden on Desktop) */}
                  <div className="lg:hidden mt-8 bg-dark-900 border border-dark-800 p-6 rounded">
                    <h4 className="font-serif text-white mb-4 border-b border-dark-800 pb-2">{t('booking.summary')}</h4>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-neutral-500">{t('booking.service')}</span>
                          <span className="text-white">{activeService?.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">{t('booking.barber')}</span>
                          <span className="text-white">{activeBarber?.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">{t('booking.date')}</span>
                          <span className="text-white">{selectedDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">{t('booking.time')}</span>
                          <span className="text-gold-500 font-bold">{selectedTime ? formatTimeSlot(selectedTime) : '-'}</span>
                        </div>
                    </div>
                  </div>
               </section>
             )}
          </div>

          {/* RIGHT COLUMN: STICKY SUMMARY (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="sticky top-32 bg-dark-900 border border-dark-800 rounded-sm p-6 shadow-2xl">
              <h4 className="font-serif text-xl text-white mb-6">{t('booking.summary')}</h4>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center pb-4 border-b border-dark-800">
                  <span className="text-neutral-400 text-sm">{t('booking.service')}</span>
                  <span className="text-white font-medium text-end">{activeService ? activeService.name : '-'}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-dark-800">
                  <span className="text-neutral-400 text-sm">{t('booking.barber')}</span>
                  <div className="flex items-center gap-2">
                     {activeBarber && <img src={activeBarber.image_url} className="w-6 h-6 rounded-full object-cover" />}
                     <span className="text-white font-medium">{activeBarber ? activeBarber.name : '-'}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-dark-800">
                  <span className="text-neutral-400 text-sm">{t('booking.date')}</span>
                  <span className="text-white font-medium text-end">
                    {selectedDate === new Date().toISOString().split('T')[0] ? 'Today' : selectedDate}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-400 text-sm">{t('booking.time')}</span>
                  <span className={\`font-bold \${selectedTime ? 'text-gold-500' : 'text-dark-700'}\`}>
                    {selectedTime ? formatTimeSlot(selectedTime) : '--:--'}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6 bg-dark-950 p-4 rounded border border-dark-800">
                <span className="text-neutral-400">{t('booking.total')}</span>
                <span className="text-2xl font-serif text-white">\${activeService ? activeService.price : '0'}</span>
              </div>

              {errorMsg && (
                <div className="mb-4 p-3 bg-red-900/20 text-red-400 text-xs rounded border border-red-900/30 flex items-center gap-2">
                  <AlertCircle size={14} /> {errorMsg}
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={!selectedTime || !customerName || submitting}
                className={\`w-full py-4 font-bold uppercase tracking-widest rounded transition-all flex items-center justify-center gap-2 \${
                  !selectedTime || !customerName || submitting
                    ? 'bg-dark-800 text-neutral-500 cursor-not-allowed'
                    : 'bg-gold-600 text-black hover:bg-gold-500 shadow-[0_0_20px_rgba(217,119,6,0.4)] hover:shadow-[0_0_30px_rgba(217,119,6,0.6)]'
                }\`}
              >
                {submitting ? <Loader2 className="animate-spin" /> : t('booking.confirm')}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* MOBILE STICKY FOOTER ACTION BAR */}
      <div className="fixed bottom-0 left-0 w-full bg-dark-900 border-t border-dark-800 p-4 lg:hidden z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] pb-[env(safe-area-inset-bottom,20px)]">
          <div className="flex items-center justify-between max-w-md mx-auto mb-safe">
              <div className="flex flex-col">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-wider">{t('booking.total')}</span>
                  <span className="text-2xl font-serif text-gold-500 leading-none">\${activeService ? activeService.price : '0'}</span>
              </div>
              
              <button 
                onClick={handleSubmit}
                disabled={!selectedTime || !customerName || submitting}
                className={\`px-8 py-3 font-bold uppercase tracking-widest rounded transition-all flex items-center gap-2 shadow-lg \${
                  !selectedTime || !customerName || submitting
                    ? 'bg-dark-800 text-neutral-500 cursor-not-allowed'
                    : 'bg-gold-600 text-black hover:bg-gold-500 shadow-gold-600/20'
                }\`}
              >
                 {submitting ? <Loader2 className="animate-spin" size={18}/> : t('booking.confirm')}
              </button>
          </div>
      </div>

    </div>
  );
};

export default Booking;`,
};

export const downloadProject = async () => {
  const zip = new JSZip();
  
  // Add all defined files to the zip
  Object.entries(FILES).forEach(([path, content]) => {
    zip.file(path, content);
  });
  
  // Generate zip blob
  const blob = await zip.generateAsync({ type: 'blob' });
  
  // Trigger download
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'dollar-barbershop-complete.zip';
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
};
