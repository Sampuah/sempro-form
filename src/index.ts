import { Elysia, t } from "elysia";
import { db } from "./db";
import { registrations } from "./db/schema";

const app = new Elysia()

  .get("/", () => {
    return { message: "Server Sempro API Ready" };
  })

  .get("/registrations", async () => {
    return await db.select().from(registrations);
  })

  .post(
    "/registrations",
    async ({ body, set }) => {
      try {
        const [baru] = await db.insert(registrations).values(body).returning();
        set.status = 201;
        return baru;
      } catch (error) {
        set.status = 409;
        return { message: "NIM sudah terdaftar" };
      }
    },
    {
      body: t.Object({
        nim: t.String({ minLength: 9 }),
        nama: t.String({ minLength: 2 }),
        email: t.String({ format: "email" }),
        judulProposal: t.String({ minLength: 50 }),
        pembimbing1: t.String({ minLength: 10 }),
        pembimbing2: t.Optional(t.String({ minLength: 10 })),
      }),
    },
  )
  .listen(3000);
