import type { CheckoutInput } from "../schemas/checkout.js";
import { productService } from "./product-service.js";

export const checkoutService = {
  createCheckout(input: CheckoutInput) {
    const product = productService.getProductById(input.productId);

    if (!product) {
      return null;
    }

    // Future Shopify Storefront API calls should be made here, never in the frontend.
    return {
      checkoutUrl: product.linkShopify,
      productId: product.id,
      quantity: input.quantity
    };
  }
};
