import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import Fastify from "fastify";
import { env } from "./config/env.js";
import { checkoutRoutes } from "./routes/checkout.js";
import { collectionRoutes } from "./routes/collections.js";
import { productRoutes } from "./routes/products.js";

export function buildServer() {
  const app = Fastify({
    logger: env.NODE_ENV !== "test"
  });

  app.register(helmet);
  app.register(cors, {
    origin: env.FRONTEND_ORIGIN,
    methods: ["GET", "POST"]
  });
  app.register(rateLimit, {
    max: 100,
    timeWindow: "1 minute"
  });

  app.get("/health", async () => ({ status: "ok" }));
  app.register(productRoutes);
  app.register(collectionRoutes);
  app.register(checkoutRoutes);

  app.setErrorHandler((error, request, reply) => {
    request.log.error(error);
    reply.status(500).send({ message: "Internal server error." });
  });

  return app;
}

const app = buildServer();

try {
  await app.listen({ port: env.PORT, host: env.HOST });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
