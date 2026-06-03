import { t } from 'elysia';
import { Post, User } from './types';

export const postSchema = t.Object({
  title: t.String({ minLength: 3, maxLength: 100 }),
  excerpt: t.String({ minLength: 10, maxLength: 200 }),
  body: t.String({ minLength: 20 }),
  author: t.Number()
});

export const userSchema = t.Object({
  name: t.String({ minLength: 2, maxLength: 50 }),
  username: t.String({ minLength: 3, maxLength: 30 }),
  email: t.String({ format: 'email' }),
  password: t.String({ minLength: 6 }),
  isactive: t.Optional(t.Boolean())
});

export const updatePostSchema = t.Object({
  title: t.Optional(t.String({ minLength: 3, maxLength: 100 })),
  excerpt: t.Optional(t.String({ minLength: 10, maxLength: 200 })),
  body: t.Optional(t.String({ minLength: 20 }))
});

export const updateUserSchema = t.Object({
  name: t.Optional(t.String({ minLength: 2, maxLength: 50 })),
  username: t.Optional(t.String({ minLength: 3, maxLength: 30 })),
  email: t.Optional(t.String({ format: 'email' })),
  isactive: t.Optional(t.Boolean())
});

export type CreatePostDTO = typeof postSchema.static;
export type CreateUserDTO = typeof userSchema.static;
export type UpdatePostDTO = typeof updatePostSchema.static;
export type UpdateUserDTO = typeof updateUserSchema.static;