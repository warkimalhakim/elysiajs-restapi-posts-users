export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  author: number; // User ID
  created_at: Date;
  updated_at: Date;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  password: string;
  isactive: boolean;
  created_at: Date;
  updated_at: Date;
}