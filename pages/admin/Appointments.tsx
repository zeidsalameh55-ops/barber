
import React, { useEffect, useState } from 'react';
import { supabase, MOCK_MODE } from '../../lib/supabase';
import { Appointment } from '../../types';
import { Check, X, Clock } from 'lucide-react';

const Appointments: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    setLoading(true);
    
    if (MOCK_MODE) {
      // Return fake data for demo
      setTimeout(() => {
        setAppointments([
          {
            id: '1',
            customer_name: 'John Doe',
            customer_phone: '555-0192',
            start_time: '2024-03-20T10:00:00',
            end_time: '2024-03-20T10:45:00',
            status: 'pending',
            payment_method: 'card',
            date: '2024-03-20',
            time: '10:00',
            barber_id: '1',
            service_id: '1',
            // @ts-ignore joined fields
            barbers: { name: 'James Carter' },
            services: { name: 'The Dollar Cut', price: 45 }
          },
          {
            id: '2',
            customer_name: 'Mike Smith',
            customer_phone: '555-9988',
            start_time: '2024-03-21T14:00:00',
            end_time: '2024-03-21T15:00:00',
            status: 'approved',
            payment_method: 'card',
            date: '2024-03-21',
            time: '14:00',
            barber_id: '2',
            service_id: '2',
            // @ts-ignore joined fields
            barbers: { name: 'David Chen' },
            services: { name: 'Skin Fade', price: 50 }
          }
        ] as any);
        setLoading(false);
      }, 500);
      return;
    }

    // Join with barbers and services for display names
    const { data, error } = await supabase
      .from('appointments')
      .select(`
        *,
        barbers (name),
        services (name, price)
      `)
      .order('date', { ascending: false })
      .order('time', { ascending: true });

    if (error) console.error(error);
    else setAppointments(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    if (MOCK_MODE) {
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: status as any } : a));
      return;
    }
    await supabase.from('appointments').update({ status }).eq('id', id);
    fetchAppointments();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl text-white font-bold">Appointments</h2>
        <button onClick={fetchAppointments} className="text-gold-500 text-sm hover:text-gold-400">Refresh</button>
      </div>

      <div className="bg-dark-900 rounded-lg border border-dark-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-dark-800 text-neutral-400 text-xs uppercase">
              <tr>
                <th className="p-4">Date & Time</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Service</th>
                <th className="p-4">Barber</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-800">
              {loading ? (
                <tr><td colSpan={6} className="p-8 text-center text-neutral-500">Loading data...</td></tr>
              ) : appointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-dark-800/50 transition-colors">
                  <td className="p-4 text-white whitespace-nowrap">
                    <div className="font-medium">{apt.date}</div>
                    <div className="text-sm text-neutral-500">{apt.time}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-white font-medium">{apt.customer_name}</div>
                    <div className="text-xs text-neutral-500">{apt.customer_phone}</div>
                  </td>
                  <td className="p-4 text-neutral-300">
                    {/* @ts-ignore joined data */}
                    {apt.services?.name} <span className="text-gold-500 text-xs">(${apt.services?.price})</span>
                  </td>
                  <td className="p-4 text-neutral-300">
                    {/* @ts-ignore joined data */}
                    {apt.barbers?.name}
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                      apt.status === 'approved' ? 'bg-green-900/30 text-green-500' :
                      apt.status === 'canceled' ? 'bg-red-900/30 text-red-500' :
                      'bg-yellow-900/30 text-yellow-500'
                    }`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      {apt.status === 'pending' && (
                        <>
                          <button 
                            onClick={() => updateStatus(apt.id, 'approved')}
                            className="p-1 bg-green-600/20 text-green-500 rounded hover:bg-green-600 hover:text-white transition-colors"
                            title="Approve"
                          >
                            <Check size={16} />
                          </button>
                          <button 
                            onClick={() => updateStatus(apt.id, 'canceled')}
                            className="p-1 bg-red-600/20 text-red-500 rounded hover:bg-red-600 hover:text-white transition-colors"
                            title="Cancel"
                          >
                            <X size={16} />
                          </button>
                        </>
                      )}
                      {apt.status === 'approved' && (
                         <button 
                            onClick={() => updateStatus(apt.id, 'canceled')}
                            className="text-red-500 text-xs hover:underline"
                         >
                            Cancel
                         </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && appointments.length === 0 && (
                 <tr><td colSpan={6} className="p-8 text-center text-neutral-500">No appointments found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Appointments;
