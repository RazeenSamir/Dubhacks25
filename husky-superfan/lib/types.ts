export interface Tailgate {
  id: string;
  name: string;
  description: string;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  date: string;
  time: string;
  hostId: string;
  hostName: string;
  maxGuests: number;
  currentGuests: number;
  price: number;
  imageUrl?: string;
  tags: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Experience {
  id: string;
  name: string;
  description: string;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  date: string;
  time: string;
  organizerId: string;
  organizerName: string;
  maxParticipants: number;
  currentParticipants: number;
  price: number;
  imageUrl?: string;
  category: 'sports' | 'academic' | 'social' | 'cultural' | 'other';
  tags: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Purchase {
  id: string;
  userId: string;
  itemType: 'tailgate' | 'experience';
  itemId: string;
  amount: number;
  status: 'pending' | 'completed' | 'cancelled' | 'refunded';
  paymentMethod: string;
  transactionId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  iconUrl: string;
  category: 'attendance' | 'social' | 'academic' | 'sports' | 'special';
  requirements: {
    type: 'count' | 'event' | 'time' | 'custom';
    value?: number;
    description: string;
  };
  isUnlocked: boolean;
  unlockedAt?: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
}

export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  university: string;
  graduationYear: number;
  major?: string;
  badges: string[]; // Array of badge IDs
  totalPoints: number;
  level: number;
  createdAt: string;
  updatedAt: string;
}
