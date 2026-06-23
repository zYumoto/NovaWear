import { Menu, ShoppingBag } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const navItems = [
  { label: "Novidades", to: "/" },
  { label: "Essentials", to: "/?categoria=Essentials" },
  { label: "Performance", to: "/?categoria=Performance" },
  { label: "Outerwear", to: "/?categoria=Outerwear" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-950 md:hidden"
          type="button"
          aria-label="Abrir menu"
        >
          <Menu size={20} strokeWidth={1.8} />
        </button>

        <Link className="text-sm font-black uppercase tracking-[0.22em] text-neutral-950" to="/">
          Noir
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Categorias">
          {navItems.map((item) => (
            <NavLink
              className="text-sm font-medium text-neutral-600 transition hover:text-neutral-950"
              key={item.label}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950 text-white transition hover:bg-neutral-800"
          type="button"
          aria-label="Carrinho"
        >
          <ShoppingBag size={19} strokeWidth={1.8} />
        </button>
      </div>
    </header>
  );
}
