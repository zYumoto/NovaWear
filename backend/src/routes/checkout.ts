import type { FastifyInstance } from "fastify";
import { checkoutSchema } from "../schemas/checkout.js";
import { checkoutService } from "../services/checkout-service.js";

export async function checkoutRoutes(app: FastifyInstance) {
  app.post("/api/checkout", async (request, reply) => {
    const parsedBody = checkoutSchema.safeParse(request.body);

    if (!parsedBody.success) {
      return reply.status(400).send({
        message: "Invalid checkout payload.",
        issues: parsedBody.error.flatten().fieldErrors
      });
    }

    const checkout = checkoutService.createCheckout(parsedBody.data);

    if (!checkout) {
      return reply.status(404).send({ message: "Product not found." });
    }

    return checkout;
  });
}
