
import React, { useState, useEffect } from 'react';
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
          className={`fixed w-full z-50 transition-all duration-300 border-b ${
            isScrolled || mobileMenuOpen
              ? 'bg-dark-950/95 backdrop-blur-sm border-dark-800 py-3 md:py-4'
              : 'bg-transparent border-transparent py-4 md:py-6'
          }`}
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
                  className={`${
                    link.cta
                      ? 'px-6 py-2 bg-gold-600 text-black font-semibold rounded hover:bg-gold-500 transition-transform hover:scale-105'
                      : 'text-sm uppercase tracking-widest hover:text-gold-500 transition-colors'
                  } ${location.pathname === link.path && !link.cta ? 'text-gold-500' : ''}`}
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
                    className={`block text-center py-4 text-lg ${
                      link.cta
                        ? 'bg-gold-600 text-black font-bold rounded shadow-lg shadow-gold-600/20'
                        : 'text-neutral-300 hover:text-white uppercase tracking-widest border-b border-dark-800 pb-6'
                    }`}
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
      <main className={`flex-grow ${!isAdmin ? 'pt-0' : ''}`}>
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

export default Layout;
