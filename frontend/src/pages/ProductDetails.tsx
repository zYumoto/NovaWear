import { ArrowLeft, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../services/api";
import type { Product } from "../types/product";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL"
});

export function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isBuying, setIsBuying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProduct() {
      if (!id) {
        return;
      }

      try {
        const productData = await api.getProduct(id);
        setProduct(productData);
      } catch {
        setError("Produto nao encontrado.");
      } finally {
        setIsLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  async function handleBuy() {
    if (!product) {
      return;
    }

    try {
      setIsBuying(true);
      const checkout = await api.createCheckout(product.id);
      window.location.assign(checkout.checkoutUrl);
    } catch {
      setError("Nao foi possivel iniciar a compra.");
      setIsBuying(false);
    }
  }

  if (isLoading) {
    return (
      <main className="mx-auto grid min-h-[70vh] max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="aspect-[4/5] animate-pulse bg-neutral-100" />
        <div className="space-y-5 pt-6">
          <div className="h-4 w-24 animate-pulse bg-neutral-100" />
          <div className="h-12 w-4/5 animate-pulse bg-neutral-100" />
          <div className="h-5 w-32 animate-pulse bg-neutral-100" />
          <div className="h-32 w-full animate-pulse bg-neutral-100" />
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-4 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-neutral-500">404</p>
        <h1 className="mt-3 text-4xl font-black uppercase text-neutral-950">Produto indisponivel</h1>
        <p className="mt-4 text-neutral-600">{error}</p>
        <Link
          className="mx-auto mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-neutral-950 px-5 text-sm font-bold text-white"
          to="/"
        >
          <ArrowLeft size={17} strokeWidth={1.8} />
          Voltar
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto grid max-w-7xl gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-14">
      <div className="overflow-hidden bg-neutral-100">
        <img className="aspect-[4/5] w-full object-cover" src={product.imagem} alt={product.nome} />
      </div>

      <section className="flex flex-col justify-center">
        <Link className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-neutral-500" to="/">
          <ArrowLeft size={17} strokeWidth={1.8} />
          Voltar para loja
        </Link>

        <p className="text-xs font-bold uppercase tracking-[0.24em] text-neutral-500">
          {product.categoria}
        </p>
        <h1 className="mt-3 text-4xl font-black uppercase leading-none text-neutral-950 sm:text-6xl">
          {product.nome}
        </h1>
        <p className="mt-5 text-2xl font-semibold text-neutral-950">
          {currencyFormatter.format(product.preco)}
        </p>
        <p className="mt-6 max-w-xl text-base leading-8 text-neutral-600">{product.descricao}</p>

        {error ? <p className="mt-5 text-sm font-medium text-red-600">{error}</p> : null}

        <button
          className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 text-sm font-bold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-400 sm:w-auto"
          type="button"
          onClick={handleBuy}
          disabled={isBuying}
        >
          <ShoppingBag size={18} strokeWidth={1.8} />
          {isBuying ? "Processando" : "Comprar agora"}
        </button>
      </section>
    </main>
  );
}
