export type Product = {
  id: string;
  nome: string;
  preco: number;
  categoria: string;
  descricao: string;
  imagem: string;
  linkShopify: string;
};

export type Collection = {
  id: string;
  nome: string;
  descricao: string;
};

export type CheckoutResponse = {
  checkoutUrl: string;
  productId: string;
  quantity: number;
};
