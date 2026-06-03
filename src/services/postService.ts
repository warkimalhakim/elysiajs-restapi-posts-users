import { dummyPosts, dummyUsers } from '../services/dummyData';
import { Post, User } from '../models/types';
import { CreatePostDTO, CreateUserDTO, UpdatePostDTO, UpdateUserDTO } from '../models/schemas';

export class PostService {
  private posts: Post[] = [...dummyPosts];
  private currentId = this.posts.length;

  getAll(): Post[] {
    return this.posts;
  }

  getById(id: number): Post | null {
    return this.posts.find(post => post.id === id) || null;
  }

  create(data: CreatePostDTO): Post {
    const newPost: Post = {
      id: ++this.currentId,
      slug: data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      created_at: new Date(),
      updated_at: new Date(),
      ...data
    };
    this.posts.push(newPost);
    return newPost;
  }

  update(id: number, data: UpdatePostDTO): Post | null {
    const index = this.posts.findIndex(post => post.id === id);
    if (index === -1) return null;

    const updatedPost = {
      ...this.posts[index],
      ...data,
      updated_at: new Date()
    };
    
    if (data.title) {
      updatedPost.slug = data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    }

    this.posts[index] = updatedPost;
    return updatedPost;
  }

  delete(id: number): boolean {
    const index = this.posts.findIndex(post => post.id === id);
    if (index === -1) return false;
    
    this.posts.splice(index, 1);
    return true;
  }

  getByAuthor(authorId: number): Post[] {
    return this.posts.filter(post => post.author === authorId);
  }
}

export class UserService {
  private users: User[] = [...dummyUsers];
  private currentId = this.users.length;

  getAll(): User[] {
    return this.users;
  }

  getById(id: number): User | null {
    return this.users.find(user => user.id === id) || null;
  }

  create(data: CreateUserDTO): User {
    const newUser: User = {
      id: ++this.currentId,
      created_at: new Date(),
      updated_at: new Date(),
      isactive: data.isactive ?? true,
      ...data
    };
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, data: UpdateUserDTO): User | null {
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) return null;

    const updatedUser = {
      ...this.users[index],
      ...data,
      updated_at: new Date()
    };

    this.users[index] = updatedUser;
    return updatedUser;
  }

  delete(id: number): boolean {
    const index = this.users.findIndex(user => user.id === id);
    if (index === -1) return false;
    
    this.users.splice(index, 1);
    return true;
  }

  findByEmail(email: string): User | null {
    return this.users.find(user => user.email === email) || null;
  }

  findByUsername(username: string): User | null {
    return this.users.find(user => user.username === username) || null;
  }
}