import { Elysia } from "elysia";
import { apiRoutes } from "./routes";
import { errorHandler } from "./middleware/errorHandler";
import { corsMiddleware } from "./middleware/cors";
import swagger from "@elysiajs/swagger";

const app = new Elysia()
  .use(corsMiddleware)
  .use(errorHandler)
  .use(
    swagger({
      documentation: {
        info: {
          title: "Posts & Users API",
          version: "1.0.0",
          description: "REST API for managing posts and users",
        },
        tags: [
          { name: "Users", description: "User management endpoints" },
          { name: "Posts", description: "Post management endpoints" },
        ],
      },
    }),
  )
  .use(apiRoutes)
  .get("/", () => {
    return {
      message: "Posts & Users API",
      version: "1.0.0",
      endpoints: {
        users: "/api/users",
        posts: "/api/posts",
      },
    };
  });

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
  console.log(`📚 API Documentation: http://localhost:${port}/swagger`);
});

export type App = typeof app;
