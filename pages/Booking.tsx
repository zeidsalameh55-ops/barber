
import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { fetchTable, invokeFunction } from '../lib/supabase';
import { Barber, Service } from '../types';
import { Calendar, Clock, Check, AlertCircle, Loader2, User, Scissors, ChevronRight, Phone, Sparkles } from 'lucide-react';
import { useLanguage } from '../lib/i18n';

const Booking: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { t, language } = useLanguage();

  // --- Data State ---
  const [barbers, setBarbers] = useState<Barber[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  // --- Selection State ---
  const [selectedServiceId, setSelectedServiceId] = useState(searchParams.get('service') || '');
  const [selectedBarberId, setSelectedBarberId] = useState(searchParams.get('barber') || '');
  
  // Date State: Defaults to today
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState('');

  // Customer State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  // --- Logic State ---
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // --- Fetch Initial Data ---
  useEffect(() => {
    const fetchData = async () => {
      const b = await fetchTable('barbers');
      const s = await fetchTable('services');
      
      if (b) setBarbers(b as Barber[]);
      if (s) setServices((s as Service[]).sort((x, y) => x.price - y.price));
      setLoadingData(false);
    };
    fetchData();
  }, []);

  // --- Generate Upcoming Dates (Next 14 days) ---
  const upcomingDates = useMemo(() => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      dates.push({
        full: d.toISOString().split('T')[0],
        dayName: i === 0 ? t('booking.today') : i === 1 ? t('booking.tomorrow') : new Intl.DateTimeFormat(language, { weekday: 'short' }).format(d),
        dayNumber: d.getDate(),
        month: new Intl.DateTimeFormat(language, { month: 'short' }).format(d)
      });
    }
    return dates;
  }, [t, language]);

  // --- Fetch Slots Logic ---
  useEffect(() => {
    if (selectedDate && selectedBarberId && selectedServiceId) {
      fetchAvailability();
      setSelectedTime(''); // Reset time when date/barber changes
    }
  }, [selectedDate, selectedBarberId, selectedServiceId]);

  const fetchAvailability = async () => {
    setLoadingSlots(true);
    setAvailableSlots([]);
    
    // MOCK LOGIC: In production, this calls invokeFunction('get-slots')
    setTimeout(() => {
      const service = services.find(s => s.id === selectedServiceId);
      const duration = service ? service.duration : 30;
      
      const slots = [];
      let start = 10 * 60; // 10:00 AM
      const end = 19 * 60; // 7:00 PM

      while (start + duration <= end) {
        const h = Math.floor(start / 60);
        const m = start % 60;
        const timeStr = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
        
        // Randomly remove some slots to simulate busyness
        if (Math.random() > 0.3) { 
           slots.push(timeStr);
        }
        start += 30;
      }
      setAvailableSlots(slots);
      setLoadingSlots(false);
    }, 600);
  };

  // --- Submit Handler ---
  const handleSubmit = async () => {
    if (!customerName || !customerPhone || !selectedTime) return;

    setSubmitting(true);
    setErrorMsg('');

    try {
      const startDateTime = new Date(`${selectedDate}T${selectedTime}:00`);
      
      await invokeFunction('book-appointment', {
        customer_name: customerName,
        customer_phone: customerPhone,
        barber_id: selectedBarberId,
        service_id: selectedServiceId,
        isoDate: startDateTime.toISOString()
      });

      setSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Booking failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // --- Derived Data for Summary ---
  const activeService = services.find(s => s.id === selectedServiceId);
  const activeBarber = barbers.find(b => b.id === selectedBarberId);

  const formatTimeSlot = (time: string) => {
    const [h, m] = time.split(':');
    const hour = parseInt(h);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${m} ${ampm}`;
  };

  const groupSlots = (slots: string[]) => {
    const morning = slots.filter(s => parseInt(s.split(':')[0]) < 12);
    const afternoon = slots.filter(s => parseInt(s.split(':')[0]) >= 12 && parseInt(s.split(':')[0]) < 17);
    const evening = slots.filter(s => parseInt(s.split(':')[0]) >= 17);
    return { morning, afternoon, evening };
  };

  const groupedSlots = groupSlots(availableSlots);

  if (success) {
    return (
      <div className="pt-32 min-h-screen bg-dark-950 px-6 flex items-center justify-center">
        <div className="bg-dark-900 border border-gold-600/30 p-10 rounded-sm max-w-md text-center w-full animate-in zoom-in-95 duration-500">
          <div className="w-20 h-20 bg-gold-600 text-black rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(217,119,6,0.3)]">
            <Check size={40} strokeWidth={3} />
          </div>
          <h2 className="font-serif text-3xl text-white mb-2">{t('booking.confirmed')}</h2>
          <p className="text-gold-500 text-sm uppercase tracking-widest font-bold mb-6">{t('booking.seeYou')}</p>
          
          <div className="bg-dark-950 p-6 rounded border border-dark-800 mb-8 text-left space-y-3">
             <div className="flex justify-between">
                <span className="text-neutral-500">{t('booking.service')}</span>
                <span className="text-white font-medium">{activeService?.name}</span>
             </div>
             <div className="flex justify-between">
                <span className="text-neutral-500">{t('booking.barber')}</span>
                <span className="text-white font-medium">{activeBarber?.name}</span>
             </div>
             <div className="flex justify-between border-t border-dark-800 pt-3 mt-2">
                <span className="text-neutral-500">{t('booking.time')}</span>
                <span className="text-gold-500 font-bold">{selectedDate} @ {selectedTime}</span>
             </div>
          </div>

          <button 
            onClick={() => navigate('/')}
            className="w-full py-4 bg-white text-black font-bold uppercase tracking-widest rounded hover:bg-neutral-200 transition-colors"
          >
            {t('booking.done')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-950 pt-20 md:pt-28 pb-32 lg:pb-24">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        
        {/* Header */}
        <div className="mb-8 lg:mb-10 text-center lg:text-left">
           <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white mb-3">{t('booking.title')}</h1>
           <p className="text-neutral-500 flex items-center justify-center lg:justify-start gap-2 text-sm md:text-base">
             <Sparkles size={16} className="text-gold-500"/>
             {t('booking.sub')}
           </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: FORM */}
          <div className="lg:col-span-8 space-y-8 md:space-y-12">
            
            {/* 1. Services */}
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <h3 className="text-gold-500 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-dark-800 flex items-center justify-center text-white border border-dark-700">1</span>
                  {t('booking.step1')}
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {services.map(s => (
                    <div 
                      key={s.id}
                      onClick={() => setSelectedServiceId(s.id)}
                      className={`cursor-pointer p-4 md:p-5 rounded border transition-all duration-300 group relative overflow-hidden active:scale-[0.99] touch-manipulation ${
                        selectedServiceId === s.id 
                        ? 'bg-dark-900 border-gold-600 shadow-[0_0_20px_rgba(217,119,6,0.1)]' 
                        : 'bg-dark-900 border-dark-800 hover:border-neutral-600'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div className={`p-2 rounded-md ${selectedServiceId === s.id ? 'bg-gold-600 text-black' : 'bg-dark-800 text-neutral-400'}`}>
                           <Scissors size={20} />
                        </div>
                        <div className="text-right">
                           <span className={`block text-lg font-bold ${selectedServiceId === s.id ? 'text-gold-500' : 'text-white'}`}>${s.price}</span>
                        </div>
                      </div>
                      <h4 className="text-white font-bold text-lg mb-1">{s.name}</h4>
                      <div className="flex items-center gap-2 text-xs text-neutral-500">
                        <Clock size={12} />
                        <span>{s.duration} {t('services.min')}</span>
                      </div>
                      {selectedServiceId === s.id && (
                        <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-gold-500 shadow-[0_0_10px_#f59e0b]"></div>
                      )}
                    </div>
                  ))}
               </div>
            </section>

            {/* 2. Barbers */}
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
               <h3 className="text-gold-500 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-dark-800 flex items-center justify-center text-white border border-dark-700">2</span>
                  {t('booking.step2')}
               </h3>
               <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x -mx-4 px-4 md:mx-0 md:px-0">
                  {barbers.map(b => (
                    <div 
                      key={b.id}
                      onClick={() => setSelectedBarberId(b.id)}
                      className={`snap-start shrink-0 w-36 md:w-40 p-4 rounded border text-center cursor-pointer transition-all active:scale-[0.98] ${
                        selectedBarberId === b.id
                        ? 'bg-dark-900 border-gold-600'
                        : 'bg-dark-900 border-dark-800 hover:border-neutral-600'
                      }`}
                    >
                      <div className={`w-16 h-16 md:w-20 md:h-20 mx-auto rounded-full overflow-hidden mb-3 border-2 ${selectedBarberId === b.id ? 'border-gold-500' : 'border-dark-700'}`}>
                        <img src={b.image_url || 'https://placehold.co/150'} alt={b.name} className="w-full h-full object-cover" />
                      </div>
                      <h4 className="text-white font-medium text-sm truncate">{b.name}</h4>
                      <span className="text-xs text-neutral-500">{t('booking.barber')}</span>
                    </div>
                  ))}
               </div>
            </section>

            {/* 3. Date & Time */}
            <section className={`animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200 transition-opacity ${!selectedServiceId || !selectedBarberId ? 'opacity-50 pointer-events-none grayscale' : 'opacity-100'}`}>
               <h3 className="text-gold-500 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-dark-800 flex items-center justify-center text-white border border-dark-700">3</span>
                  {t('booking.step3')}
               </h3>
               
               {/* Horizontal Date Strip */}
               <div className="flex gap-3 overflow-x-auto pb-2 mb-6 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 snap-x">
                 {upcomingDates.map((date) => (
                   <button
                     key={date.full}
                     onClick={() => setSelectedDate(date.full)}
                     className={`snap-start shrink-0 w-20 py-3 rounded border flex flex-col items-center justify-center transition-all active:scale-95 ${
                       selectedDate === date.full
                       ? 'bg-white border-white text-black transform scale-105 font-bold shadow-[0_0_15px_rgba(255,255,255,0.2)]'
                       : 'bg-dark-900 border-dark-800 text-neutral-400 hover:border-neutral-600'
                     }`}
                   >
                     <span className="text-[10px] uppercase tracking-wider mb-1">{date.dayName}</span>
                     <span className="text-xl leading-none">{date.dayNumber}</span>
                   </button>
                 ))}
               </div>

               {/* Time Slots */}
               <div className="bg-dark-900 border border-dark-800 p-4 md:p-6 rounded min-h-[200px]">
                  {loadingSlots ? (
                    <div className="flex items-center justify-center h-32 text-gold-500 gap-2">
                      <Loader2 className="animate-spin" /> {t('booking.checking')}
                    </div>
                  ) : availableSlots.length === 0 ? (
                     <div className="text-center py-10">
                        <Clock className="mx-auto text-dark-700 mb-2" size={40}/>
                        <p className="text-neutral-500">{t('booking.noSlots')}</p>
                     </div>
                  ) : (
                    <div className="space-y-6">
                      {groupedSlots.morning.length > 0 && (
                        <div>
                          <p className="text-xs text-neutral-500 mb-3 uppercase tracking-widest font-bold">{t('booking.morning')}</p>
                          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                            {groupedSlots.morning.map(t => (
                              <button key={t} onClick={() => setSelectedTime(t)} className={`py-2 px-1 text-sm rounded border transition-colors active:scale-95 ${selectedTime === t ? 'bg-gold-600 border-gold-600 text-black font-bold' : 'border-dark-700 text-neutral-300 hover:border-gold-600'}`}>{formatTimeSlot(t)}</button>
                            ))}
                          </div>
                        </div>
                      )}
                      {groupedSlots.afternoon.length > 0 && (
                        <div>
                          <p className="text-xs text-neutral-500 mb-3 uppercase tracking-widest font-bold">{t('booking.afternoon')}</p>
                          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                            {groupedSlots.afternoon.map(t => (
                              <button key={t} onClick={() => setSelectedTime(t)} className={`py-2 px-1 text-sm rounded border transition-colors active:scale-95 ${selectedTime === t ? 'bg-gold-600 border-gold-600 text-black font-bold' : 'border-dark-700 text-neutral-300 hover:border-gold-600'}`}>{formatTimeSlot(t)}</button>
                            ))}
                          </div>
                        </div>
                      )}
                      {groupedSlots.evening.length > 0 && (
                        <div>
                          <p className="text-xs text-neutral-500 mb-3 uppercase tracking-widest font-bold">{t('booking.evening')}</p>
                          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                            {groupedSlots.evening.map(t => (
                              <button key={t} onClick={() => setSelectedTime(t)} className={`py-2 px-1 text-sm rounded border transition-colors active:scale-95 ${selectedTime === t ? 'bg-gold-600 border-gold-600 text-black font-bold' : 'border-dark-700 text-neutral-300 hover:border-gold-600'}`}>{formatTimeSlot(t)}</button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
               </div>
            </section>

             {/* 4. Info Form (Only shows when time is selected) */}
             {selectedTime && (
               <section className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-4">
                  <h3 className="text-gold-500 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-dark-800 flex items-center justify-center text-white border border-dark-700">4</span>
                      {t('booking.step4')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-dark-900 p-4 md:p-6 rounded border border-dark-800">
                    <div className="relative group">
                      <User className="absolute left-4 rtl:right-4 rtl:left-auto top-3.5 text-neutral-500 group-focus-within:text-gold-500 transition-colors" size={18} />
                      <input 
                        type="text" 
                        placeholder={t('booking.name')}
                        value={customerName}
                        onChange={e => setCustomerName(e.target.value)}
                        className="w-full bg-dark-950 border border-dark-700 text-white pl-12 rtl:pr-12 rtl:pl-4 pr-4 py-3 rounded focus:border-gold-500 focus:outline-none transition-colors text-base"
                      />
                    </div>
                    <div className="relative group">
                      <Phone className="absolute left-4 rtl:right-4 rtl:left-auto top-3.5 text-neutral-500 group-focus-within:text-gold-500 transition-colors" size={18} />
                      <input 
                        type="tel" 
                        placeholder={t('booking.phone')}
                        value={customerPhone}
                        onChange={e => setCustomerPhone(e.target.value)}
                        className="w-full bg-dark-950 border border-dark-700 text-white pl-12 rtl:pr-12 rtl:pl-4 pr-4 py-3 rounded focus:border-gold-500 focus:outline-none transition-colors text-base"
                      />
                    </div>
                  </div>

                  {/* Mobile Summary Inline (Hidden on Desktop) */}
                  <div className="lg:hidden mt-8 bg-dark-900 border border-dark-800 p-6 rounded">
                    <h4 className="font-serif text-white mb-4 border-b border-dark-800 pb-2">{t('booking.summary')}</h4>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-neutral-500">{t('booking.service')}</span>
                          <span className="text-white">{activeService?.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">{t('booking.barber')}</span>
                          <span className="text-white">{activeBarber?.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">{t('booking.date')}</span>
                          <span className="text-white">{selectedDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">{t('booking.time')}</span>
                          <span className="text-gold-500 font-bold">{selectedTime ? formatTimeSlot(selectedTime) : '-'}</span>
                        </div>
                    </div>
                  </div>
               </section>
             )}
          </div>

          {/* RIGHT COLUMN: STICKY SUMMARY (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="sticky top-32 bg-dark-900 border border-dark-800 rounded-sm p-6 shadow-2xl">
              <h4 className="font-serif text-xl text-white mb-6">{t('booking.summary')}</h4>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center pb-4 border-b border-dark-800">
                  <span className="text-neutral-400 text-sm">{t('booking.service')}</span>
                  <span className="text-white font-medium text-end">{activeService ? activeService.name : '-'}</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-dark-800">
                  <span className="text-neutral-400 text-sm">{t('booking.barber')}</span>
                  <div className="flex items-center gap-2">
                     {activeBarber && <img src={activeBarber.image_url} className="w-6 h-6 rounded-full object-cover" />}
                     <span className="text-white font-medium">{activeBarber ? activeBarber.name : '-'}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-dark-800">
                  <span className="text-neutral-400 text-sm">{t('booking.date')}</span>
                  <span className="text-white font-medium text-end">
                    {selectedDate === new Date().toISOString().split('T')[0] ? 'Today' : selectedDate}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-400 text-sm">{t('booking.time')}</span>
                  <span className={`font-bold ${selectedTime ? 'text-gold-500' : 'text-dark-700'}`}>
                    {selectedTime ? formatTimeSlot(selectedTime) : '--:--'}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6 bg-dark-950 p-4 rounded border border-dark-800">
                <span className="text-neutral-400">{t('booking.total')}</span>
                <span className="text-2xl font-serif text-white">${activeService ? activeService.price : '0'}</span>
              </div>

              {errorMsg && (
                <div className="mb-4 p-3 bg-red-900/20 text-red-400 text-xs rounded border border-red-900/30 flex items-center gap-2">
                  <AlertCircle size={14} /> {errorMsg}
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={!selectedTime || !customerName || submitting}
                className={`w-full py-4 font-bold uppercase tracking-widest rounded transition-all flex items-center justify-center gap-2 ${
                  !selectedTime || !customerName || submitting
                    ? 'bg-dark-800 text-neutral-500 cursor-not-allowed'
                    : 'bg-gold-600 text-black hover:bg-gold-500 shadow-[0_0_20px_rgba(217,119,6,0.4)] hover:shadow-[0_0_30px_rgba(217,119,6,0.6)]'
                }`}
              >
                {submitting ? <Loader2 className="animate-spin" /> : t('booking.confirm')}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* MOBILE STICKY FOOTER ACTION BAR */}
      <div className="fixed bottom-0 left-0 w-full bg-dark-900 border-t border-dark-800 p-4 lg:hidden z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] pb-[env(safe-area-inset-bottom,20px)]">
          <div className="flex items-center justify-between max-w-md mx-auto mb-safe">
              <div className="flex flex-col">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-wider">{t('booking.total')}</span>
                  <span className="text-2xl font-serif text-gold-500 leading-none">${activeService ? activeService.price : '0'}</span>
              </div>
              
              <button 
                onClick={handleSubmit}
                disabled={!selectedTime || !customerName || submitting}
                className={`px-8 py-3 font-bold uppercase tracking-widest rounded transition-all flex items-center gap-2 shadow-lg ${
                  !selectedTime || !customerName || submitting
                    ? 'bg-dark-800 text-neutral-500 cursor-not-allowed'
                    : 'bg-gold-600 text-black hover:bg-gold-500 shadow-gold-600/20'
                }`}
              >
                 {submitting ? <Loader2 className="animate-spin" size={18}/> : t('booking.confirm')}
              </button>
          </div>
      </div>

    </div>
  );
};

export default Booking;
