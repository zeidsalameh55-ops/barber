
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Loader2 } from 'lucide-react';
import { invokeFunction } from '../../lib/supabase';

const AdminLogin: React.FC = () => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    try {
      // Call server-side verification
      const response = await invokeFunction('admin-auth', { pin });
      
      if (response.valid) {
        localStorage.setItem('admin_pin_verified', 'true');
        // In a real app, you'd store the response.token in memory/httpOnly cookie
        navigate('/admin/appointments');
      } else {
        setError(true);
      }
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
      setPin('');
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-dark-900 border border-dark-800 p-8 rounded-lg shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <div className="p-3 bg-dark-800 rounded-full text-gold-500 mb-4">
            <Lock size={24} />
          </div>
          <h1 className="text-2xl font-serif text-white">Admin Access</h1>
          <p className="text-neutral-500 text-sm">Authorized personnel only</p>
        </div>

        <form onSubmit={handleLogin}>
          <input
            type="password"
            value={pin}
            onChange={(e) => { setPin(e.target.value); setError(false); }}
            className="w-full bg-dark-950 border border-dark-700 text-center text-2xl tracking-[1em] text-white p-4 rounded mb-4 focus:border-gold-500 focus:outline-none"
            placeholder="••••"
            autoFocus
            disabled={loading}
          />
          {error && <p className="text-red-500 text-xs text-center mb-4">Incorrect Credentials</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gold-600 text-black font-bold py-3 rounded hover:bg-gold-500 transition-colors flex justify-center items-center gap-2"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : 'Unlock'}
          </button>
        </form>
        <div className="mt-6 text-center">
          <p className="text-neutral-600 text-xs">
            (Demo PIN: 1234)
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
