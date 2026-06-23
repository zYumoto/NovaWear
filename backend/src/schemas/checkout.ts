import { z } from "zod";

export const checkoutSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive().max(10).default(1)
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
