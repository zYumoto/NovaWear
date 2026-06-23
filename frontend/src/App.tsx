import { Route, Routes } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { ProductDetails } from "./pages/ProductDetails";

export function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-950 antialiased">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/produtos/:id" element={<ProductDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}
