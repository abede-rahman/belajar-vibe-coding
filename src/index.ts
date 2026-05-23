import { Elysia } from "elysia";
import { db } from "./db";
import { users } from "./db/schema";

const app = new Elysia()
  .decorate("db", db)
  .get("/", () => "Hello from Elysia")
  .get("/health", () => ({ status: "ok" }))
  .get("/users", async ({ db }) => {
    return await db.select().from(users);
  })
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
