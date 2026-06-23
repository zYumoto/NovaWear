import { z } from "zod";

export const productSchema = z.object({
  id: z.string(),
  nome: z.string(),
  preco: z.number().positive(),
  categoria: z.string(),
  descricao: z.string(),
  imagem: z.string().url(),
  linkShopify: z.string().url()
});

export const productParamsSchema = z.object({
  id: z.string().min(1)
});

export const collectionSchema = z.object({
  id: z.string(),
  nome: z.string(),
  descricao: z.string()
});

export type Product = z.infer<typeof productSchema>;
export type Collection = z.infer<typeof collectionSchema>;
