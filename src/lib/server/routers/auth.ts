import jwt from "@elysiajs/jwt";
import { db, eq, Users } from "astro:db";
import Elysia, { t } from "elysia";
import { hashPassword } from "../../utils/hashing";

const auth = new Elysia({ prefix: "/auth" })
  .use(
    jwt({
      name: "jwt",
      secret:
        "0414f211e374516f8e6bc3e4c8477f3cd8c0aaaf6f9e011fe59133952df6c562",
    })
  )
  .post(
    "/register",
    async ({ body, set }) => {
      try {
        const userExist = await db
          .select()
          .from(Users)
          .where(eq(Users.email, body.email));

        if (userExist[0]) {
          set.status = 400;
          return {
            success: false,
            message: "User with this email already exist",
          };
        }

        await db.insert(Users).values({
          email: body.email,
          name: body.name,
          passwordHash: await hashPassword(body.password),
        });

        set.status = 201;
        return { success: true, message: "User registered successfully :)" };
      } catch (error: any) {
        set.status = 500;
        console.log(error.message);
        return { success: false, message: "Unknown Error" };
      }
    },
    {
      body: t.Object({
        email: t.String({ format: "email" }),
        name: t.RegExp(/^[a-zA-Z][a-zA-Z0-9_]{2,15}$/),
        password: t.RegExp(
          /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/
        ),
      }),
    }
  );

export default auth;
