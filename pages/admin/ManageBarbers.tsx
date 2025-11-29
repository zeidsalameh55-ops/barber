
import React, { useEffect, useState } from 'react';
import { supabase, uploadImage, fetchTable } from '../../lib/supabase';
import { Barber } from '../../types';
import { Trash2, Plus, Loader2 } from 'lucide-react';

const ManageBarbers: React.FC = () => {
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  
  // Form State
  const [newName, setNewName] = useState('');
  const [newBio, setNewBio] = useState('');
  const [newImageFile, setNewImageFile] = useState<File | null>(null);

  const fetchBarbers = async () => {
    const data = await fetchTable('barbers');
    setBarbers(data as Barber[]);
    setLoading(false);
  };

  useEffect(() => {
    fetchBarbers();
  }, []);

  const handleAddBarber = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;

    setUploading(true);
    let imageUrl = '';

    if (newImageFile) {
      const url = await uploadImage(newImageFile, 'barbers');
      if (url) imageUrl = url;
    }

    await supabase.from('barbers').insert({
      name: newName,
      bio: newBio,
      image_url: imageUrl || 'https://placehold.co/400x600?text=No+Image'
    });

    setNewName('');
    setNewBio('');
    setNewImageFile(null);
    setUploading(false);
    fetchBarbers();
  };

  const handleDelete = async (id: string) => {
    if(confirm('Are you sure? This will remove the barber from booking options.')) {
      await supabase.from('barbers').delete().eq('id', id);
      fetchBarbers();
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* List Section */}
      <div className="lg:col-span-2">
        <h2 className="text-2xl text-white font-bold mb-6">Current Staff</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {barbers.map(barber => (
            <div key={barber.id} className="bg-dark-900 border border-dark-800 p-4 rounded flex gap-4 items-start">
              <img 
                src={barber.image_url || 'https://placehold.co/100'} 
                className="w-16 h-16 object-cover rounded bg-dark-800"
                alt={barber.name}
              />
              <div className="flex-1">
                <h3 className="text-white font-bold">{barber.name}</h3>
                <p className="text-neutral-500 text-xs line-clamp-2">{barber.bio}</p>
              </div>
              <button 
                onClick={() => handleDelete(barber.id)}
                className="text-red-500 hover:bg-red-900/20 p-2 rounded transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          {loading && <p className="text-neutral-500">Loading...</p>}
        </div>
      </div>

      {/* Add Form */}
      <div className="bg-dark-900 border border-dark-800 p-6 rounded h-fit sticky top-6">
        <h3 className="text-xl text-gold-500 font-serif mb-6">Add New Barber</h3>
        <form onSubmit={handleAddBarber} className="space-y-4">
          <div>
            <label className="block text-xs text-neutral-400 mb-1">Name</label>
            <input 
              type="text" 
              value={newName} 
              onChange={e => setNewName(e.target.value)}
              className="w-full bg-dark-950 border border-dark-700 text-white p-2 rounded"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-neutral-400 mb-1">Bio</label>
            <textarea 
              value={newBio} 
              onChange={e => setNewBio(e.target.value)}
              className="w-full bg-dark-950 border border-dark-700 text-white p-2 rounded h-24"
            />
          </div>
          <div>
            <label className="block text-xs text-neutral-400 mb-1">Photo</label>
            <input 
              type="file" 
              accept="image/*"
              onChange={e => setNewImageFile(e.target.files?.[0] || null)}
              className="w-full text-sm text-neutral-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-gold-600 file:text-black hover:file:bg-gold-500"
            />
          </div>
          <button 
            type="submit" 
            disabled={uploading}
            className="w-full bg-white text-black font-bold py-2 rounded hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
          >
            {uploading ? <Loader2 className="animate-spin" size={18} /> : <Plus size={18} />}
            Add Barber
          </button>
        </form>
      </div>
    </div>
  );
};

export default ManageBarbers;
