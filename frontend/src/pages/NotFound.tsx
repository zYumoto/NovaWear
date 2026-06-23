import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-4 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-neutral-500">404</p>
      <h1 className="mt-3 text-4xl font-black uppercase text-neutral-950">Pagina nao encontrada</h1>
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
