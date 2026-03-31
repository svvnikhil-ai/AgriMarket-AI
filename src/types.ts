export type UserRole = 'farmer' | 'buyer' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  phone: string;
  location?: {
    lat: number;
    lng: number;
    address: string;
  };
  created_at: string;
}

export interface Product {
  id: string;
  farmer_id: string;
  name: string;
  price: number;
  quantity: string;
  image_url: string;
  category: string;
  description: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  created_at: string;
  farmer?: UserProfile;
}

export interface Order {
  id: string;
  buyer_id: string;
  product_id: string;
  quantity: number;
  total_price: number;
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
  created_at: string;
  product?: Product;
  buyer?: UserProfile;
}

export interface Review {
  id: string;
  buyer_id: string;
  farmer_id: string;
  rating: number;
  comment: string;
  created_at: string;
  buyer?: UserProfile;
}
