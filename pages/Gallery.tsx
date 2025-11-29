
import React, { useEffect, useState } from 'react';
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
      // Pagination could be added here with .range(0, 10)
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

        {/* Filters */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              aria-label={`Filter by ${cat}`}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-full transition-all ${
                filter === cat 
                  ? 'bg-gold-600 text-black' 
                  : 'bg-dark-900 text-neutral-500 hover:bg-dark-800 hover:text-white'
              }`}
            >
              {t(`gallery.${cat}`)}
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
                   alt={`Gallery image ${item.type}`} 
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

export default Gallery;
