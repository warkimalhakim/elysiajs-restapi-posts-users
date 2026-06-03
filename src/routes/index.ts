import { Elysia } from 'elysia';
import { userController } from '../controllers/userController';
import { postController } from '../controllers/postController';

export const apiRoutes = new Elysia({ prefix: '/api' })
  .use(userController)
  .use(postController);