import { Elysia } from 'elysia';
import { userSchema, updateUserSchema } from '../models/schemas';
import { UserService } from '../services/postService';

const userService = new UserService();

export const userController = new Elysia({ prefix: '/users' })
  .get('/', () => {
    return {
      success: true,
      data: userService.getAll()
    };
  })
  .get('/:id', ({ params }) => {
    const user = userService.getById(parseInt(params.id));
    if (!user) {
      return {
        success: false,
        message: 'User not found'
      };
    }
    return {
      success: true,
      data: user
    };
  })
  .post('/', ({ body }) => {
    try {
      const existingEmail = userService.findByEmail(body.email);
      if (existingEmail) {
        return {
          success: false,
          message: 'Email already exists'
        };
      }

      const existingUsername = userService.findByUsername(body.username);
      if (existingUsername) {
        return {
          success: false,
          message: 'Username already exists'
        };
      }

      const newUser = userService.create(body);
      return {
        success: true,
        data: newUser,
        message: 'User created successfully'
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to create user'
      };
    }
  }, {
    body: userSchema
  })
  .put('/:id', ({ params, body }) => {
    const user = userService.getById(parseInt(params.id));
    if (!user) {
      return {
        success: false,
        message: 'User not found'
      };
    }

    if (body.email && body.email !== user.email) {
      const existingEmail = userService.findByEmail(body.email);
      if (existingEmail) {
        return {
          success: false,
          message: 'Email already exists'
        };
      }
    }

    if (body.username && body.username !== user.username) {
      const existingUsername = userService.findByUsername(body.username);
      if (existingUsername) {
        return {
          success: false,
          message: 'Username already exists'
        };
      }
    }

    const updatedUser = userService.update(parseInt(params.id), body);
    return {
      success: true,
      data: updatedUser,
      message: 'User updated successfully'
    };
  }, {
    body: updateUserSchema
  })
  .delete('/:id', ({ params }) => {
    const deleted = userService.delete(parseInt(params.id));
    if (!deleted) {
      return {
        success: false,
        message: 'User not found'
      };
    }
    return {
      success: true,
      message: 'User deleted successfully'
    };
  })
  .get('/active', () => {
    const users = userService.getAll().filter(user => user.isactive);
    return {
      success: true,
      data: users
    };
  });