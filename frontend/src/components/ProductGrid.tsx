import type { Product } from "../types/product";
import { ProductCard } from "./ProductCard";

type ProductGridProps = {
  products: Product[];
  onBuy: (productId: string) => void;
  buyingProductId?: string | null;
};

export function ProductGrid({ products, onBuy, buyingProductId }: ProductGridProps) {
  return (
    <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onBuy={onBuy}
          isBuying={buyingProductId === product.id}
        />
      ))}
    </div>
  );
}
