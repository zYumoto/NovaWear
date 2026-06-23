import type { FastifyInstance } from "fastify";
import { productService } from "../services/product-service.js";

export async function collectionRoutes(app: FastifyInstance) {
  app.get("/api/collections", async () => {
    return productService.listCollections();
  });
}
