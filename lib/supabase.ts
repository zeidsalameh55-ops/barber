
import { createClient } from '@supabase/supabase-js';

// --- CONFIGURATION ---
// In production, these come from import.meta.env or process.env
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key';

// MOCK_MODE: 
// If true, the app simulates backend responses for the demo environment.
// If false, it attempts to call real Supabase Edge Functions.
export const MOCK_MODE = true; 

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// --- MOCK DATA STORE ---
export const MOCK_DATA = {
  barbers: [
    { id: '1', name: 'James Carter', bio: 'Master Barber with 10 years of experience specializing in fades and classic cuts.', image_url: 'https://images.unsplash.com/photo-1621605815971-fbc98d6d4e85?q=80&w=2070' },
    { id: '2', name: 'David Chen', bio: 'Expert in traditional straight razor shaves, beard sculpting, and skin care.', image_url: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1881' },
    { id: '3', name: 'Marcus Thorne', bio: 'Specialist in modern texturizing, scissor cuts, and styling trends.', image_url: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=1887' },
  ],
  services: [
    { id: '1', name: 'The Dollar Cut', price: 45, duration: 45 },
    { id: '2', name: 'Skin Fade', price: 50, duration: 60 },
    { id: '3', name: 'Beard Sculpt & Trim', price: 25, duration: 30 },
    { id: '4', name: 'Hot Towel Shave', price: 35, duration: 45 },
    { id: '5', name: 'The Full Service', price: 80, duration: 90 },
  ],
  gallery: [
    { id: '1', type: 'interior', image_url: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074' },
    { id: '2', type: 'style', image_url: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=2070' },
    { id: '3', type: 'style', image_url: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=1887' },
    { id: '4', type: 'interior', image_url: 'https://images.unsplash.com/photo-1503951914875-452162b7f304?q=80&w=2070' },
    { id: '5', type: 'before_after', image_url: 'https://images.unsplash.com/photo-1593696954577-ab3d39317b97?q=80&w=2000' },
  ]
};

// --- DATA FETCHING HELPER ---
/**
 * Fetches data from a table, returning MOCK_DATA if in MOCK_MODE or if the fetch fails.
 */
export const fetchTable = async (table: string) => {
  if (MOCK_MODE) {
    // @ts-ignore
    return MOCK_DATA[table] || [];
  }

  try {
    const { data, error } = await supabase.from(table).select('*');
    if (error) throw error;
    return data || [];
  } catch (error) {
    console.warn(`Fetch failed for ${table}, falling back to mock data.`);
    // @ts-ignore
    return MOCK_DATA[table] || [];
  }
};

// --- EDGE FUNCTION HELPERS ---

/**
 * Invokes a Supabase Edge Function securely.
 * Handles the fallback to mock logic if MOCK_MODE is true.
 */
export const invokeFunction = async (functionName: string, body: any) => {
  if (MOCK_MODE) {
    return handleMockCalls(functionName, body);
  }

  const { data, error } = await supabase.functions.invoke(functionName, {
    body: body,
  });

  if (error) {
    // Ensure we throw a proper Error object to avoid [object Object] logs
    throw new Error(error.message || typeof error === 'string' ? error : 'Unknown API Error');
  }
  return data;
};

/**
 * MOCK BACKEND LOGIC
 * Simulates what the Edge Functions would do.
 */
const handleMockCalls = async (functionName: string, body: any) => {
  console.log(`[Mock Backend] Calling ${functionName} with`, body);
  
  await new Promise(r => setTimeout(r, 800)); // Simulate network latency

  switch (functionName) {
    case 'admin-auth':
      if (body.pin === '1234') return { token: 'mock-admin-token-jwt', valid: true };
      throw new Error('Invalid PIN');

    case 'book-appointment':
      // Simulate conflict check: 50% chance of conflict if minutes are 00
      const date = new Date(body.isoDate);
      if (date.getMinutes() === 0 && Math.random() > 0.9) {
         throw new Error('Time slot no longer available.');
      }
      return { success: true, id: 'mock-id-' + Math.random() };

    default:
      throw new Error('Function not found');
  }
};

// --- STORAGE HELPER ---

export const uploadImage = async (file: File, folder: string = 'uploads'): Promise<string | null> => {
  // Mock upload for demo if credentials aren't real
  if (MOCK_MODE) {
    return new Promise(resolve => {
      setTimeout(() => {
        // Return a placeholder based on context
        resolve(URL.createObjectURL(file)); 
      }, 1000);
    });
  }

  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
    const filePath = `${folder}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('barbershop-assets')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from('barbershop-assets')
      .getPublicUrl(filePath);

    return data.publicUrl;
  } catch (error) {
    console.error('Error uploading image:', error);
    // Fallback for demo even if upload fails
    return URL.createObjectURL(file);
  }
};
