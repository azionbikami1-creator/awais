
import { Post, User } from './types';

export const APP_NAME = "LuminaWrite";

export const MOCK_USER: User = {
  name: "Alex Sterling",
  role: "Senior Full-Stack Engineer",
  avatar: "https://picsum.photos/seed/alex/200/200",
  bio: "Exploring the intersection of AI, Distributed Systems, and Human-Centric Design."
};

export const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    title: 'Architecting Scalable Microservices with Rust',
    excerpt: 'Deep dive into memory safety and high-concurrency patterns using Axum and Tokio.',
    content: 'Microservices architecture has evolved... (full content here)',
    author: 'Alex Sterling',
    date: 'Oct 12, 2023',
    readTime: '8 min',
    category: 'Engineering',
    imageUrl: 'https://picsum.photos/seed/rust/800/400',
    status: 'published',
    views: 1240
  },
  {
    id: '2',
    title: 'The Future of Generative UI with Gemini 3',
    excerpt: 'How multimodal models are redefining the way we think about dynamic interface components.',
    content: 'Interface design is no longer static... (full content here)',
    author: 'Alex Sterling',
    date: 'Nov 05, 2023',
    readTime: '12 min',
    category: 'AI/ML',
    imageUrl: 'https://picsum.photos/seed/ai/800/400',
    status: 'published',
    views: 3500
  },
  {
    id: '3',
    title: 'Clean Code Principles in TypeScript',
    excerpt: 'A pragmatic guide to writing maintainable, type-safe code that your team will actually enjoy reading.',
    content: 'Type safety is just the beginning...',
    author: 'Alex Sterling',
    date: 'Dec 01, 2023',
    readTime: '6 min',
    category: 'Clean Code',
    imageUrl: 'https://picsum.photos/seed/ts/800/400',
    status: 'published',
    views: 890
  }
];

export const CATEGORIES = ['Engineering', 'AI/ML', 'Design', 'Product', 'Career', 'Clean Code'];
