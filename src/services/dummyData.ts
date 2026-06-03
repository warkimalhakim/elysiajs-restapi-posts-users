import { User } from '../models/types';
import { Post } from '../models/types';

export const dummyUsers: User[] = [
  {
    id: 1,
    name: "John Doe",
    username: "johndoe",
    email: "john@example.com",
    password: "password123",
    isactive: true,
    created_at: new Date('2024-01-15'),
    updated_at: new Date('2024-01-15')
  },
  {
    id: 2,
    name: "Jane Smith",
    username: "janesmith",
    email: "jane@example.com",
    password: "securepass",
    isactive: true,
    created_at: new Date('2024-01-16'),
    updated_at: new Date('2024-01-16')
  },
  {
    id: 3,
    name: "Bob Johnson",
    username: "bobj",
    email: "bob@example.com",
    password: "bobpass",
    isactive: false,
    created_at: new Date('2024-01-17'),
    updated_at: new Date('2024-01-17')
  },
  {
    id: 4,
    name: "Alice Brown",
    username: "aliceb",
    email: "alice@example.com",
    password: "alicepass",
    isactive: true,
    created_at: new Date('2024-01-18'),
    updated_at: new Date('2024-01-18')
  },
  {
    id: 5,
    name: "Charlie Wilson",
    username: "charliew",
    email: "charlie@example.com",
    password: "charliepass",
    isactive: true,
    created_at: new Date('2024-01-19'),
    updated_at: new Date('2024-01-19')
  },
  {
    id: 6,
    name: "David Lee",
    username: "davidl",
    email: "david@example.com",
    password: "davidpass",
    isactive: true,
    created_at: new Date('2024-01-20'),
    updated_at: new Date('2024-01-20')
  },
  {
    id: 7,
    name: "Eva Garcia",
    username: "evag",
    email: "eva@example.com",
    password: "evapass",
    isactive: false,
    created_at: new Date('2024-01-21'),
    updated_at: new Date('2024-01-21')
  },
  {
    id: 8,
    name: "Frank Miller",
    username: "frankm",
    email: "frank@example.com",
    password: "frankpass",
    isactive: true,
    created_at: new Date('2024-01-22'),
    updated_at: new Date('2024-01-22')
  },
  {
    id: 9,
    name: "Grace Taylor",
    username: "gracet",
    email: "grace@example.com",
    password: "gracepass",
    isactive: true,
    created_at: new Date('2024-01-23'),
    updated_at: new Date('2024-01-23')
  },
  {
    id: 10,
    name: "Henry Davis",
    username: "henryd",
    email: "henry@example.com",
    password: "henrypass",
    isactive: true,
    created_at: new Date('2024-01-24'),
    updated_at: new Date('2024-01-24')
  }
];

export const dummyPosts: Post[] = [
  {
    id: 1,
    title: "Getting Started with TypeScript",
    slug: "getting-started-with-typescript",
    excerpt: "Learn the basics of TypeScript and how to set up your first project",
    body: "TypeScript is a superset of JavaScript that adds static typing...",
    author: 1,
    created_at: new Date('2024-02-01'),
    updated_at: new Date('2024-02-01')
  },
  {
    id: 2,
    title: "ElysiaJS REST API Tutorial",
    slug: "elysiajs-rest-api-tutorial",
    excerpt: "Build fast and type-safe REST APIs with ElysiaJS",
    body: "ElysiaJS is a fast, friendly, and type-safe web framework for Bun...",
    author: 2,
    created_at: new Date('2024-02-02'),
    updated_at: new Date('2024-02-02')
  },
  {
    id: 3,
    title: "Modern JavaScript Features",
    slug: "modern-javascript-features",
    excerpt: "Explore the latest JavaScript features you should know",
    body: "JavaScript continues to evolve with new features every year...",
    author: 3,
    created_at: new Date('2024-02-03'),
    updated_at: new Date('2024-02-03')
  },
  {
    id: 4,
    title: "Database Design Best Practices",
    slug: "database-design-best-practices",
    excerpt: "Learn how to design efficient and scalable databases",
    body: "Good database design is crucial for application performance...",
    author: 4,
    created_at: new Date('2024-02-04'),
    updated_at: new Date('2024-02-04')
  },
  {
    id: 5,
    title: "Authentication Strategies",
    slug: "authentication-strategies",
    excerpt: "Compare different authentication methods for web apps",
    body: "Authentication is a critical component of web applications...",
    author: 5,
    created_at: new Date('2024-02-05'),
    updated_at: new Date('2024-02-05')
  },
  {
    id: 6,
    title: "API Documentation with Swagger",
    slug: "api-documentation-with-swagger",
    excerpt: "Generate beautiful API documentation automatically",
    body: "Good documentation is essential for API adoption...",
    author: 6,
    created_at: new Date('2024-02-06'),
    updated_at: new Date('2024-02-06')
  },
  {
    id: 7,
    title: "Testing Strategies for APIs",
    slug: "testing-strategies-for-apis",
    excerpt: "Learn how to test your REST APIs effectively",
    body: "Testing ensures your API works correctly and reliably...",
    author: 7,
    created_at: new Date('2024-02-07'),
    updated_at: new Date('2024-02-07')
  },
  {
    id: 8,
    title: "Performance Optimization Tips",
    slug: "performance-optimization-tips",
    excerpt: "Improve your application's performance with these tips",
    body: "Performance optimization is key for user satisfaction...",
    author: 8,
    created_at: new Date('2024-02-08'),
    updated_at: new Date('2024-02-08')
  },
  {
    id: 9,
    title: "Security Best Practices",
    slug: "security-best-practices",
    excerpt: "Protect your applications from common security threats",
    body: "Security should be a priority from day one...",
    author: 9,
    created_at: new Date('2024-02-09'),
    updated_at: new Date('2024-02-09')
  },
  {
    id: 10,
    title: "Deployment Strategies",
    slug: "deployment-strategies",
    excerpt: "Explore different ways to deploy your applications",
    body: "Choosing the right deployment strategy is important...",
    author: 10,
    created_at: new Date('2024-02-10'),
    updated_at: new Date('2024-02-10')
  }
];