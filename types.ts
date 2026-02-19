
export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  imageUrl: string;
  status: 'draft' | 'published';
  views: number;
}

export interface User {
  name: string;
  role: string;
  avatar: string;
  bio: string;
}

export interface AnalyticsData {
  name: string;
  views: number;
  engagements: number;
}
