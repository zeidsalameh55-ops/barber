
import React from 'react';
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

export default Home;
