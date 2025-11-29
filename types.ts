
export interface Barber {
  id: string;
  name: string;
  bio: string;
  image_url: string;
  created_at?: string;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number; // minutes
  created_at?: string;
}

export interface Appointment {
  id: string;
  customer_name: string;
  customer_phone: string;
  barber_id: string;
  service_id: string;
  start_time: string; // ISO String
  end_time: string;   // ISO String
  status: 'pending' | 'approved' | 'canceled';
  payment_method: string;
  created_at?: string;
  
  // Helper fields for joined queries
  barbers?: Barber;
  services?: Service;
  
  // Legacy UI compat
  date?: string; 
  time?: string;
}

export interface GalleryItem {
  id: string;
  image_url: string;
  type: 'interior' | 'before_after' | 'style';
  created_at?: string;
}
