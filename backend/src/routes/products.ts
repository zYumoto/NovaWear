import type { FastifyInstance } from "fastify";
import { productParamsSchema } from "../schemas/product.js";
import { productService } from "../services/product-service.js";

export async function productRoutes(app: FastifyInstance) {
  app.get("/api/products", async () => {
    return productService.listProducts();
  });

  app.get("/api/products/:id", async (request, reply) => {
    const parsedParams = productParamsSchema.safeParse(request.params);

    if (!parsedParams.success) {
      return reply.status(400).send({ message: "Invalid product id." });
    }

    const product = productService.getProductById(parsedParams.data.id);

    if (!product) {
      return reply.status(404).send({ message: "Product not found." });
    }

    return product;
  });
}
