import { Elysia, t } from "elysia";
import auth from "../../lib/server/routers/auth";
import openapi from "@elysiajs/openapi";

const app = new Elysia({ prefix: "/api" })
  .use(openapi())
  .use(auth)
  .get("/", () => "hi")
  .post("/", ({ body }) => body, {
    body: t.Object({
      name: t.String(),
    }),
  });

const handle = ({ request }: { request: Request }) => app.handle(request);

export const GET = handle;
export const POST = handle;
