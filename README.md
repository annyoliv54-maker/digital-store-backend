
# Digital Store Backend

Projeto acadêmico de desenvolvimento de uma API REST para uma loja virtual, utilizando Node.js, Express e MySQL.

## Objetivo

Desenvolver uma API para gerenciamento de usuários, produtos e categorias, com autenticação, operações CRUD e persistência de dados.

## Tecnologias

- Node.js
- Express
- MySQL
- Sequelize
- JWT
- bcrypt
- Swagger
- Jest e Supertest
- Docker

## Funcionalidades

- Cadastro e autenticação de usuários.
- Autenticação com token JWT.
- Criação, consulta, atualização e exclusão de produtos.
- Gerenciamento de categorias.
- Relacionamento entre produtos e categorias.
- Paginação e filtros.
- Proteção de rotas.
- Criptografia de senhas.
- Tratamento de erros.
- Documentação da API.
- Testes automatizados.

## Como executar

1. Instale as dependências:

   `npm install`

2. Configure o ambiente:

   `cp .env.example .env`

3. Inicie o banco de dados:

   `docker compose up -d`

4. Execute as migrations:

   `npm run migrate`

5. Insira os dados iniciais:

   `npm run seed`

6. Inicie a API:

   `npm run dev`

## Documentação

Com o servidor em execução:

- Swagger: `/docs`
- OpenAPI: `/openapi.json`
- Saúde da API: `/health`

## Testes

Execute:

`npm test`

## Frontend

A interface da loja está na pasta `digital-store-frontend`.

Consulte o README dessa pasta para instruções de execução.

A interface utiliza dados demonstrativos locais e mecanismos de fallback. A integração completa de todos os recursos do frontend com a API ainda precisa ser validada.

## Projeto acadêmico

Desenvolvido para fins acadêmicos, com foco em APIs REST, banco de dados, autenticação, organização de código e testes.