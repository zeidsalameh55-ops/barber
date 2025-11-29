
import React, { useEffect, useState } from 'react';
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
      // Sort by price in JS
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
                  <span className="font-serif text-3xl text-white">${service.price}</span>
                  <Link 
                    to={`/booking?service=${service.id}`}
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

export default Services;
