import { Elysia } from 'elysia';
import { postSchema, updatePostSchema } from '../models/schemas';
import { PostService } from '../services/postService';

const postService = new PostService();

export const postController = new Elysia({ prefix: '/posts' })
  .get('/', () => {
    return {
      success: true,
      data: postService.getAll()
    };
  })
  .get('/:id', ({ params }) => {
    const post = postService.getById(parseInt(params.id));
    if (!post) {
      return {
        success: false,
        message: 'Post not found'
      };
    }
    return {
      success: true,
      data: post
    };
  })
  .post('/', ({ body }) => {
    try {
      const newPost = postService.create(body);
      return {
        success: true,
        data: newPost,
        message: 'Post created successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to create post'
      };
    }
  }, {
    body: postSchema
  })
  .put('/:id', ({ params, body }) => {
    const updatedPost = postService.update(parseInt(params.id), body);
    if (!updatedPost) {
      return {
        success: false,
        message: 'Post not found'
      };
    }
    return {
      success: true,
      data: updatedPost,
      message: 'Post updated successfully'
    };
  }, {
    body: updatePostSchema
  })
  .delete('/:id', ({ params }) => {
    const deleted = postService.delete(parseInt(params.id));
    if (!deleted) {
      return {
        success: false,
        message: 'Post not found'
      };
    }
    return {
      success: true,
      message: 'Post deleted successfully'
    };
  })
  .get('/author/:authorId', ({ params }) => {
    const posts = postService.getByAuthor(parseInt(params.authorId));
    return {
      success: true,
      data: posts
    };
  });