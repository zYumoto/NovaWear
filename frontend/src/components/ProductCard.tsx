import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../types/product";

type ProductCardProps = {
  product: Product;
  onBuy: (productId: string) => void;
  isBuying?: boolean;
};

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

export function ProductCard({ product, onBuy, isBuying = false }: ProductCardProps) {
  return (
    <article className="group">
      <Link className="block overflow-hidden bg-neutral-100" to={`/produtos/${product.id}`}>
        <img
          className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
          src={product.imagem}
          alt={product.nome}
          loading="lazy"
        />
      </Link>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
            {product.categoria}
          </p>
          <Link
            className="mt-1 block text-lg font-semibold text-neutral-950 transition hover:text-neutral-600"
            to={`/produtos/${product.id}`}
          >
            {product.nome}
          </Link>
          <p className="mt-1 text-sm text-neutral-600">{currencyFormatter.format(product.preco)}</p>
        </div>

        <Link
          className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-950 transition hover:border-neutral-950"
          to={`/produtos/${product.id}`}
          aria-label={`Ver ${product.nome}`}
        >
          <ArrowUpRight size={18} strokeWidth={1.8} />
        </Link>
      </div>

      <button
        className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 bg-neutral-950 px-4 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-400"
        type="button"
        onClick={() => onBuy(product.id)}
        disabled={isBuying}
      >
        <ShoppingBag size={17} strokeWidth={1.8} />
        {isBuying ? "Processando" : "Comprar"}
      </button>
    </article>
  );
}
