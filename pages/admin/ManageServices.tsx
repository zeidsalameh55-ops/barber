
import React, { useEffect, useState } from 'react';
import { supabase, fetchTable } from '../../lib/supabase';
import { Service } from '../../types';
import { Trash2, Plus } from 'lucide-react';

const ManageServices: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [formData, setFormData] = useState({ name: '', price: '', duration: '' });

  const fetchServices = async () => {
    const data = await fetchTable('services');
    setServices((data as Service[]).sort((a, b) => a.price - b.price));
  };

  useEffect(() => { fetchServices(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    await supabase.from('services').insert({
      name: formData.name,
      price: parseFloat(formData.price),
      duration: parseInt(formData.duration) || 30
    });
    
    setFormData({ name: '', price: '', duration: '' });
    fetchServices();
  };

  const handleDelete = async (id: string) => {
    if(confirm('Remove this service?')) {
      await supabase.from('services').delete().eq('id', id);
      fetchServices();
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <h2 className="text-2xl text-white font-bold mb-6">Service Menu</h2>
        <div className="space-y-2">
          {services.map(s => (
            <div key={s.id} className="bg-dark-900 border border-dark-800 p-4 rounded flex items-center justify-between group">
              <div>
                <h3 className="text-white font-bold text-lg">{s.name}</h3>
                <p className="text-neutral-500 text-sm">{s.duration} mins</p>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-gold-500 font-bold text-xl">${s.price}</span>
                <button onClick={() => handleDelete(s.id)} className="text-neutral-600 hover:text-red-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-dark-900 border border-dark-800 p-6 rounded h-fit">
        <h3 className="text-xl text-gold-500 font-serif mb-6">Add Service</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-neutral-400 mb-1">Service Name</label>
            <input 
              className="w-full bg-dark-950 border border-dark-700 text-white p-2 rounded"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-neutral-400 mb-1">Price ($)</label>
              <input 
                type="number"
                className="w-full bg-dark-950 border border-dark-700 text-white p-2 rounded"
                value={formData.price}
                onChange={e => setFormData({...formData, price: e.target.value})}
                required
              />
            </div>
            <div>
              <label className="block text-xs text-neutral-400 mb-1">Duration (min)</label>
              <input 
                type="number"
                className="w-full bg-dark-950 border border-dark-700 text-white p-2 rounded"
                value={formData.duration}
                onChange={e => setFormData({...formData, duration: e.target.value})}
                required
              />
            </div>
          </div>
          <button type="submit" className="w-full bg-gold-600 text-black font-bold py-2 rounded mt-4 flex items-center justify-center gap-2">
            <Plus size={18} /> Add
          </button>
        </form>
      </div>
    </div>
  );
};

export default ManageServices;
