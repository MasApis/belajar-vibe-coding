import { Elysia, t } from "elysia";
import { createUser, loginUser } from "../services/users-service";

export const usersRoutes = new Elysia({ prefix: "/api/users" })
  .post(
    "/",
    async ({ body, set }) => {
      const result = await createUser(body);

      if (!result.ok) {
        set.status = 400;
        return { error: result.error };
      }

      return { data: "OK" };
    },
    {
      body: t.Object({
        name: t.String({ minLength: 1, maxLength: 255 }),
        email: t.String({ minLength: 1, maxLength: 255 }),
        password: t.String({ minLength: 1 }),
      }),
    },
  )
  .post(
    "/login",
    async ({ body, set }) => {
      const result = await loginUser(body);

      if (!result.ok) {
        set.status = 401;
        return { error: result.error };
      }

      return { data: result.token };
    },
    {
      body: t.Object({
        email: t.String({ minLength: 1, maxLength: 255 }),
        password: t.String({ minLength: 1 }),
      }),
    },
  );
