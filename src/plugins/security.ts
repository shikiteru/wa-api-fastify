import fp from "fastify-plugin";
import helmet from "@fastify/helmet";
import cors from "@fastify/cors";

export default fp(async (app) => {
  await app.register(helmet);
  await app.register(cors, {
    origin: true,
    credentials: true,
  });
});
