import { ArrowRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ProductGrid } from "../components/ProductGrid";
import { api } from "../services/api";
import type { Collection, Product } from "../types/product";

export function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [buyingProductId, setBuyingProductId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get("categoria");

  useEffect(() => {
    async function loadStorefront() {
      try {
        const [productsData, collectionsData] = await Promise.all([
          api.listProducts(),
          api.listCollections()
        ]);
        setProducts(productsData);
        setCollections(collectionsData);
      } catch {
        setError("Nao foi possivel carregar a vitrine.");
      } finally {
        setIsLoading(false);
      }
    }

    loadStorefront();
  }, []);

  const filteredProducts = useMemo(() => {
    if (!selectedCategory) {
      return products;
    }

    return products.filter((product) => product.categoria === selectedCategory);
  }, [products, selectedCategory]);

  async function handleBuy(productId: string) {
    try {
      setBuyingProductId(productId);
      const checkout = await api.createCheckout(productId);
      window.location.assign(checkout.checkoutUrl);
    } catch {
      setError("Nao foi possivel iniciar a compra.");
      setBuyingProductId(null);
    }
  }

  return (
    <main>
      <section className="relative min-h-[560px] overflow-hidden bg-neutral-950 text-white">
        <img
          className="absolute inset-0 h-full w-full object-cover opacity-70"
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=85"
          alt="Modelo usando roupas premium em uma loja minimalista"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
        <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-end px-4 pb-12 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/70">Nova colecao</p>
            <h1 className="mt-4 text-5xl font-black uppercase leading-[0.92] sm:text-7xl lg:text-8xl">
              Noir Atelier
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              Silhuetas limpas, materiais premium e pecas essenciais para uma rotina urbana.
            </p>
            <a
              className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-white px-6 text-sm font-bold text-neutral-950 transition hover:bg-neutral-200"
              href="#produtos"
            >
              Ver produtos
              <ArrowRight size={18} strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex gap-3 overflow-x-auto pb-2">
          <button
            className={`h-10 shrink-0 rounded-full border px-5 text-sm font-semibold transition ${
              !selectedCategory
                ? "border-neutral-950 bg-neutral-950 text-white"
                : "border-neutral-200 text-neutral-700 hover:border-neutral-950"
            }`}
            type="button"
            onClick={() => setSearchParams({})}
          >
            Todos
          </button>
          {collections.map((collection) => (
            <button
              className={`h-10 shrink-0 rounded-full border px-5 text-sm font-semibold transition ${
                selectedCategory === collection.nome
                  ? "border-neutral-950 bg-neutral-950 text-white"
                  : "border-neutral-200 text-neutral-700 hover:border-neutral-950"
              }`}
              key={collection.id}
              type="button"
              onClick={() => setSearchParams({ categoria: collection.nome })}
            >
              {collection.nome}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8" id="produtos">
        <div className="mb-8 flex flex-col justify-between gap-3 border-t border-neutral-200 pt-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">
              Drop principal
            </p>
            <h2 className="mt-2 text-3xl font-black uppercase text-neutral-950 sm:text-4xl">
              Produtos
            </h2>
          </div>
          <p className="text-sm text-neutral-500">{filteredProducts.length} itens</p>
        </div>

        {error ? <p className="mb-6 text-sm font-medium text-red-600">{error}</p> : null}

        {isLoading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div className="animate-pulse" key={index}>
                <div className="aspect-[4/5] bg-neutral-100" />
                <div className="mt-4 h-4 w-24 bg-neutral-100" />
                <div className="mt-3 h-5 w-44 bg-neutral-100" />
                <div className="mt-4 h-11 bg-neutral-100" />
              </div>
            ))}
          </div>
        ) : (
          <ProductGrid
            products={filteredProducts}
            onBuy={handleBuy}
            buyingProductId={buyingProductId}
          />
        )}
      </section>
    </main>
  );
}
