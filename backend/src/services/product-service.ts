import type { Collection, Product } from "../schemas/product.js";

const products: Product[] = [
  {
    id: "oversized-tee-black",
    nome: "Camiseta Oversized Core",
    preco: 189.9,
    categoria: "Essentials",
    descricao:
      "Camiseta oversized em algodao premium, com caimento estruturado e acabamento minimalista para uso diario.",
    imagem:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=85",
    linkShopify: "https://example.myshopify.com/products/oversized-tee-black"
  },
  {
    id: "tech-jacket-graphite",
    nome: "Jaqueta Tech Graphite",
    preco: 529.9,
    categoria: "Outerwear",
    descricao:
      "Jaqueta leve com toque tecnico, bolsos discretos e silhueta limpa para dias de transicao.",
    imagem:
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1200&q=85",
    linkShopify: "https://example.myshopify.com/products/tech-jacket-graphite"
  },
  {
    id: "tailored-pants-stone",
    nome: "Calca Tailored Stone",
    preco: 349.9,
    categoria: "Bottoms",
    descricao:
      "Calca de alfaiataria relaxada com cintura confortavel, pregas sutis e visual contemporaneo.",
    imagem:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1200&q=85",
    linkShopify: "https://example.myshopify.com/products/tailored-pants-stone"
  },
  {
    id: "training-set-white",
    nome: "Conjunto Training White",
    preco: 429.9,
    categoria: "Performance",
    descricao:
      "Conjunto respiravel com textura macia, pensado para movimento, camadas e uma rotina ativa.",
    imagem:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85",
    linkShopify: "https://example.myshopify.com/products/training-set-white"
  },
  {
    id: "minimal-hoodie-cream",
    nome: "Moletom Minimal Cream",
    preco: 399.9,
    categoria: "Essentials",
    descricao:
      "Moletom de fleece encorpado, capuz amplo e acabamento sem logos aparentes.",
    imagem:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=85",
    linkShopify: "https://example.myshopify.com/products/minimal-hoodie-cream"
  },
  {
    id: "runner-shorts-ink",
    nome: "Short Runner Ink",
    preco: 219.9,
    categoria: "Performance",
    descricao:
      "Short leve com cintura ajustavel, forro interno e bolso traseiro discreto.",
    imagem:
      "https://images.unsplash.com/photo-1506629905607-d405b7a30db9?auto=format&fit=crop&w=1200&q=85",
    linkShopify: "https://example.myshopify.com/products/runner-shorts-ink"
  }
];

const collections: Collection[] = [
  {
    id: "essentials",
    nome: "Essentials",
    descricao: "Pecas centrais de guarda-roupa com acabamento premium."
  },
  {
    id: "outerwear",
    nome: "Outerwear",
    descricao: "Camadas tecnicas e casacos de linhas limpas."
  },
  {
    id: "performance",
    nome: "Performance",
    descricao: "Roupas leves para movimento, treino e rotina urbana."
  }
];

export const productService = {
  listProducts() {
    return products;
  },
  getProductById(id: string) {
    return products.find((product) => product.id === id);
  },
  listCollections() {
    return collections;
  }
};
