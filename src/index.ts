import { Elysia } from "elysia";
import { db } from "./db";
import { todos } from "./db/schema";
import { usersRoutes } from "./routes/users-route";

const app = new Elysia()
  .use(usersRoutes)
  .get("/", () => ({ status: "ok" }))
  .get("/todos", async () => db.select().from(todos))
  .listen(process.env.PORT ?? 3000);

console.log(`Server jalan di http://localhost:${app.server?.port}`);
