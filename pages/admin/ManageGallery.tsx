
import React, { useEffect, useState } from 'react';
import { supabase, uploadImage, fetchTable } from '../../lib/supabase';
import { GalleryItem } from '../../types';
import { Trash2, Upload, Loader2 } from 'lucide-react';

const ManageGallery: React.FC = () => {
  const [images, setImages] = useState<GalleryItem[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [type, setType] = useState('interior');
  const [uploading, setUploading] = useState(false);

  const fetchImages = async () => {
    const data = await fetchTable('gallery');
    setImages(data as GalleryItem[]);
  };

  useEffect(() => { fetchImages(); }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    
    setUploading(true);
    const url = await uploadImage(file, 'gallery');
    
    if (url) {
      await supabase.from('gallery').insert({
        image_url: url,
        type: type
      });
      setFile(null);
      fetchImages();
    }
    setUploading(false);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this image?')) {
      await supabase.from('gallery').delete().eq('id', id);
      fetchImages();
    }
  };

  return (
    <div>
      <div className="bg-dark-900 border border-dark-800 p-6 rounded mb-8">
        <h2 className="text-xl text-white font-bold mb-4">Upload New Image</h2>
        <form onSubmit={handleUpload} className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-xs text-neutral-400 mb-2">Image File</label>
            <input 
              type="file" 
              accept="image/*"
              onChange={e => setFile(e.target.files?.[0] || null)}
              className="w-full text-sm text-neutral-400 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-dark-800 file:text-white hover:file:bg-dark-700"
            />
          </div>
          <div className="w-full md:w-48">
            <label className="block text-xs text-neutral-400 mb-2">Category</label>
            <select 
              value={type}
              onChange={e => setType(e.target.value)}
              className="w-full bg-dark-950 border border-dark-700 text-white p-2 rounded h-[42px]"
            >
              <option value="interior">Interior</option>
              <option value="style">Style/Cut</option>
              <option value="before_after">Before & After</option>
            </select>
          </div>
          <button 
            type="submit" 
            disabled={uploading || !file}
            className="w-full md:w-auto px-6 py-2 bg-gold-600 text-black font-bold rounded h-[42px] flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {uploading ? <Loader2 className="animate-spin" size={18} /> : <Upload size={18} />}
            Upload
          </button>
        </form>
      </div>

      <h3 className="text-white font-bold mb-4">Gallery Library</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {images.map(img => (
          <div key={img.id} className="relative group aspect-square bg-dark-900">
            <img src={img.image_url} className="w-full h-full object-cover" alt="" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
              <span className="text-white text-xs uppercase tracking-widest mb-2">{img.type}</span>
              <button 
                onClick={() => handleDelete(img.id)}
                className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageGallery;
