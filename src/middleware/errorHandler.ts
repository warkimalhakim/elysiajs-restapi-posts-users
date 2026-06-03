import { Elysia } from 'elysia';

export const errorHandler = (app: Elysia) => {
  app.onError(({ code, error, set }) => {
    console.error(`Error ${code}:`, error);
    
    switch (code) {
      case 'NOT_FOUND':
        set.status = 404;
        return {
          success: false,
          message: 'Resource not found'
        };
      case 'VALIDATION':
        set.status = 400;
        return {
          success: false,
          message: 'Validation error',
          errors: error.all
        };
      case 'INTERNAL_SERVER_ERROR':
        set.status = 500;
        return {
          success: false,
          message: 'Internal server error'
        };
      default:
        set.status = 500;
        return {
          success: false,
          message: 'Something went wrong'
        };
    }
  });

  return app;
};