
import React, { useEffect, useState } from 'react';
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
                    to={`/booking?barber=${barber.id}`}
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

export default Barbers;
