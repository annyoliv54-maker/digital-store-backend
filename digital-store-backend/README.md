# Digital Store Backend — Projeto Back-end

API REST de catálogo para e-commerce, desenvolvida para o projeto acadêmico de Back-end da Digital College.

## Stack

- **Node.js 20+** e **Express 4** — servidor e endpoints REST
- **MySQL 8.4** — persistência relacional
- **Sequelize 6 / Sequelize CLI** — ORM, modelos e migrations
- **JWT** — autenticação para rotas de escrita
- **bcryptjs** — hash de senhas
- **Swagger / OpenAPI 3** — documentação interativa
- **Jest + Supertest** — testes de API
- **Docker Compose** — ambiente local simplificado para banco

## O que a API oferece

- Cadastro e login de usuários; senhas armazenadas com hash
- Token JWT com expiração
- Consulta, atualização e exclusão do próprio perfil (operações privadas)
- CRUD de categorias e produtos
- Busca por ID e slug
- Filtros, paginação e seleção de campos em categorias
- Busca e filtros de produtos por texto, categoria, preço e status
- Associação de produtos a categorias (N:N)
- Imagens e opções/variantes de produtos
- Middleware de erros e rota 404 JSON
- Migration para criação das tabelas
- Seed de dados de exemplo sem duplicar registros
- Swagger UI e endpoint OpenAPI JSON
- Testes smoke para status, OpenAPI e 404

## Requisitos locais

Instale **Node.js 20+** e Docker Desktop (ou MySQL 8.4 local). No Windows, os comandos abaixo podem ser executados pelo PowerShell.

## Instalação — caminho recomendado com Docker

1. Extraia o projeto e abra um terminal dentro da pasta `digital-store-backend`.
2. Instale dependências:
   ```bash
   npm install
   ```
3. Crie o arquivo `.env` copiando `.env.example` (PowerShell):
   ```powershell
   Copy-Item .env.example .env
   ```
4. Inicie o MySQL:
   ```bash
   docker compose up -d
   ```
5. Confira/ajuste as variáveis no `.env`. Para o Docker Compose fornecido, use:
   - `DB_HOST=127.0.0.1`
   - `DB_PORT=3306`
   - `DB_NAME=digital_store`
   - `DB_USER=root`
   - `DB_PASSWORD=local_dev_password`
   - **Troque `JWT_SECRET` por um segredo aleatório de 32 caracteres ou mais.**
6. Crie as tabelas:
   ```bash
   npm run migrate
   ```
7. (Opcional) Adicione dados de demonstração:
   ```bash
   npm run seed
   ```
8. Rode a API em desenvolvimento:
   ```bash
   npm run dev
   ```
   Ou modo normal:
   ```bash
   npm start
   ```

## URLs locais

- API base: `http://localhost:3333/v1`
- Status/health: `http://localhost:3333/health`
- Swagger UI: `http://localhost:3333/docs`
- OpenAPI JSON: `http://localhost:3333/openapi.json`

## Autenticação

1. Cadastre um usuário em `POST /v1/user`.
2. Faça login em `POST /v1/user/token` e copie o campo `token`.
3. Nas rotas privadas, envie o cabeçalho:
   ```http
   Authorization: Bearer SEU_TOKEN
   ```
   As rotas de atualização/exclusão do usuário permitem somente ações no próprio perfil.

## Endpoints

### Usuários
| Método | Endpoint | Acesso |
|---|---|---|
| POST | `/user` | Público — cadastro |
| POST | `/user/token` | Público — login |
| GET | `/user/:id` | Público — consulta |
| PUT | `/user/:id` | JWT — próprio perfil |
| DELETE | `/user/:id` | JWT — próprio perfil |

### Categorias
| Método | Endpoint | Acesso |
|---|---|---|
| GET | `/category/search` | Público — lista, paginação e filtros |
| GET | `/category/:id` | Público |
| GET | `/category/slug/:slug` | Público |
| POST | `/category` | JWT |
| PUT | `/category/:id` | JWT |
| DELETE | `/category/:id` | JWT |

### Produtos
| Método | Endpoint | Acesso |
|---|---|---|
| GET | `/product/search` | Público — busca e filtros |
| GET | `/product/:id` | Público |
| GET | `/product/slug/:slug` | Público |
| POST | `/product` | JWT |
| PUT | `/product/:id` | JWT |
| DELETE | `/product/:id` | JWT |

## Exemplos de payload

**Cadastro** (`POST /v1/user`):
```json
{
  "firstname": "Ana",
  "surname": "Silva",
  "email": "ana@example.com",
  "password": "SenhaSegura123",
  "confirmPassword": "SenhaSegura123"
}
```

**Login** (`POST /v1/user/token`):
```json
{ "email": "ana@example.com", "password": "SenhaSegura123" }
```

**Categoria** (`POST /v1/category`):
```json
{ "name": "Calçados", "slug": "calcados", "use_in_menu": true }
```

**Produto** (`POST /v1/product`):
```json
{
  "enabled": true,
  "name": "Tênis Casual",
  "slug": "tenis-casual",
  "use_in_menu": true,
  "stock": 25,
  "description": "Tênis para uso diário",
  "price": 199.90,
  "price_with_discount": 159.90,
  "category_ids": [1],
  "images": [{ "content": "https://example.com/tenis.png", "enabled": true }],
  "options": [{ "title": "Tamanho", "shape": "square", "radius": 0, "type": "text", "values": ["36", "37", "38"] }]
}
```

## Filtros e paginação

- `limit`: número de itens por página (padrão 12; máximo 100; `-1` sem limite)
- `page`: página (padrão 1)
- Categorias: `use_in_menu=true|false`, `fields=id,name,slug`
- Produtos: `match=texto`, `category_ids=1,2`, `price-range=50-500`, `enabled=true|false`

Exemplo: `GET /v1/product/search?match=tenis&category_ids=1&price-range=100-300&limit=12&page=1`

## Respostas HTTP

- `200 OK` — consulta/login realizado
- `201 Created` — recurso criado
- `204 No Content` — atualização/exclusão concluída
- `400 Bad Request` — validação ou dados inválidos
- `401 Unauthorized` — token ausente/inválido ou credenciais incorretas
- `403 Forbidden` — tentativa de alterar outro perfil
- `404 Not Found` — endpoint/recurso inexistente
- `500 Internal Server Error` — erro interno; mensagem genérica não expõe detalhes técnicos

## Testes e verificação

```bash
npm run check
npm test
```

Os testes smoke não exigem conexão com banco e cobrem health, documento OpenAPI e rota inexistente. Testes completos de CRUD devem ser executados com MySQL disponível antes de considerar o ambiente validado.

## Scripts

| Script | Descrição |
|---|---|
| `npm run dev` | Servidor com Nodemon |
| `npm start` | Servidor padrão |
| `npm run check` | Verificação de sintaxe dos principais módulos |
| `npm test` | Testes Jest |
| `npm run migrate` | Executar migrations |
| `npm run migrate:undo` | Reverter última migration |
| `npm run seed` | Inserir dados de demonstração |

## Arquitetura

`routes` → `controllers` → `services` → `models` → MySQL. Middlewares ficam responsáveis por autenticação, rotas não encontradas e erros. Consulte `docs/CHECKLIST-REQUISITOS.md` e `docs/INTEGRACAO-FRONTEND.md`.

## Segurança e limitações

- Não versionar `.env` ou tokens/credenciais.
- O segredo JWT de exemplo é apenas placeholder; substitua-o localmente.
- As imagens aceitam URL ou conteúdo informado; não há armazenamento cloud integrado.
- Projeto de demonstração acadêmica, não preparado para operação comercial sem hardening, rate-limit, monitoramento e revisão de segurança.

## Integrantes

Preencher antes da entrega:
- Integrante 1: nome completo
- Integrante 2: nome completo (se houver)
- Integrante 3: nome completo (se houver)

## Licença / finalidade

Projeto acadêmico para fins de estudo e avaliação.
