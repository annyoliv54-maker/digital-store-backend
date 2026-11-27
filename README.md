
# Digital Store — Back-end

API REST para uma loja virtual, desenvolvida com Node.js, Express e MySQL. O projeto tem como objetivo gerenciar usuários, produtos e categorias, oferecendo uma estrutura de back-end organizada e segura.

## Objetivo
Desenvolver uma API para operações de uma loja virtual, incluindo autenticação, gerenciamento de produtos e categorias, organização de dados e documentação dos endpoints.

## Tecnologias utilizadas
- Node.js
- Express
- MySQL
- Sequelize ORM
- JWT (autenticação)
- bcryptjs (criptografia de senhas)
- Swagger (documentação da API)
- Jest e Supertest (testes)

## Funcionalidades
- Cadastro e autenticação de usuários.
- Autenticação com token JWT.
- Consulta, criação, atualização e exclusão de produtos.
- Gerenciamento de categorias.
- Relacionamento entre produtos e categorias.
- Paginação e filtros.
- Tratamento padronizado de erros.
- Documentação da API.

## Estrutura do projeto
- `src/controllers` — controle das requisições.
- `src/services` — regras de negócio.
- `src/models` — modelos e entidades do banco de dados.
- `src/routes` — rotas da API.
- `src/middleware` — middlewares.
- `src/migrations` — estrutura e alterações do banco.
- `src/seeders` — dados iniciais.
- `src/docs` — documentação Swagger.
- `tests` — testes automatizados.

## Como executar
1. Baixe ou clone o repositório.
2. Instale as dependências com `npm install`.
3. Configure as variáveis de ambiente conforme `.env.example`.
4. Inicie o banco de dados MySQL.
5. Execute as migrations.
6. Inicie o servidor com `npm run dev`.

## Documentação
A documentação interativa Swagger estará disponível em `/docs` quando o servidor estiver executando.

## Projeto acadêmico
Desenvolvido para fins acadêmicos, com foco em desenvolvimento back-end, APIs REST, banco de dados, autenticação e boas práticas de organização de código.
