# Noir Atelier Storefront

Projeto fullstack para uma loja de roupas moderna, minimalista e responsiva.

## Stack

- Frontend: React, TypeScript, Vite, TailwindCSS, React Router e fetch centralizado.
- Backend: Node.js, TypeScript, Fastify, Zod, dotenv, CORS, Helmet e rate limit.

## Estrutura

```txt
frontend/
  src/components
  src/pages
  src/services
  src/types
  src/assets
  src/main.tsx

backend/
  src/routes
  src/services
  src/schemas
  src/config
  src/server.ts
```

## Variaveis de ambiente

Backend:

```bash
cp backend/.env.example backend/.env
```

Frontend:

```bash
cp frontend/.env.example frontend/.env
```

Nenhum token ou segredo deve ir para o frontend. A futura integracao com Shopify Storefront API deve ficar no backend, principalmente em `backend/src/services/checkout-service.ts`.

## Como rodar

Instale as dependencias na raiz:

```bash
npm install
```

Rode frontend e backend juntos:

```bash
npm run dev
```

Ou rode separadamente:

```bash
npm run dev:backend
npm run dev:frontend
```

URLs padrao:

- Frontend: `http://127.0.0.1:5173`
- Backend: `http://127.0.0.1:3333`
- Health check: `http://127.0.0.1:3333/health`

## API inicial

- `GET /api/products`
- `GET /api/products/:id`
- `GET /api/collections`
- `POST /api/checkout`

Exemplo de checkout:

```bash
curl -X POST http://127.0.0.1:3333/api/checkout \
  -H "Content-Type: application/json" \
  -d "{\"productId\":\"oversized-tee-black\",\"quantity\":1}"
```

## Build e validacao

```bash
npm run typecheck
npm run build
```
