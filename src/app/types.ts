export interface User {
  _id: string;
  name: string;
  email: string;
  rating?: number;
  profileimg?: string;
  coverimg?: string;
  bio?: string;
  token?: string; // For convenience in auth context
}

export interface Location {
  name: string;
  latitude?: number;
  longitude?: number;
}

export interface Item {
  _id: string;
  title: string;
  description: string;
  type: 'lost' | 'found';
  category: string;
  location: Location;
  images: string[];
  views: number;
  isResolved: boolean;
  isVerified: boolean;
  createdAt: string;
  reportedBy?: User;
  contactMethod?: string;
}

export interface PaginatedItems {
  success: boolean;
  items: Item[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}
