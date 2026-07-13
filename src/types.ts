export interface Product {
  id: string;
  title: string;
  category: 'video' | 'digital' | 'asset' | 'live';
  categoryLabel: string;
  tagLabel: string;
  price: number;
  rating: number;
  reviewsCount: number;
  creatorName: string;
  creatorId: string;
  imageUrl: string;
  description: string;
  duration?: string;
  isFeatured?: boolean;
  chapters?: string[];
  longDescription?: string;
  activeSales?: number;
  lessonsCount?: number;
}

export interface Creator {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  bio: string;
  quote: string;
  followersCount: string;
  coursesCount: number;
  itemsPreviewUrls: string[];
}

export interface Review {
  id: string;
  userName: string;
  userInitials: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Order {
  id: string;
  buyerName: string;
  buyerInitials: string;
  contentTitle: string;
  date: string;
  amount: number;
}

export interface Feedback {
  id: string;
  username: string;
  comment: string;
  rating: number;
  replies?: string[];
}

export type ViewState = 'landing' | 'marketplace' | 'detail' | 'creator-studio';
