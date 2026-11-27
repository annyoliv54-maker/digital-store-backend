# Roteiro para apresentar o Back-end

## 1. Introdução
Este projeto é uma API REST para uma loja virtual, desenvolvida com Node.js e Express. Ela fornece endpoints para usuários, categorias e produtos, permitindo que uma aplicação front-end consulte e gerencie o catálogo.

## 2. Tecnologias
Utilizamos Express para criar as rotas HTTP, Sequelize para conectar a aplicação ao MySQL e mapear as tabelas, migrations para versionar o banco, JWT para autenticação, bcrypt para proteger senhas e Swagger para documentar e testar a API.

## 3. Organização
A estrutura é dividida por responsabilidades: routes define URLs e métodos; controllers traduz requisições e respostas; services concentra regras e operações; models representam entidades e associações; middleware cuida da autenticação e dos erros.

## 4. Banco de dados
O banco contém usuários, categorias, produtos, imagens, opções de produto e uma tabela associativa para o relacionamento muitos-para-muitos entre produtos e categorias. A migration permite recriar a estrutura de forma versionada.

## 5. Segurança
O cadastro guarda a senha com hash bcrypt, nunca em texto puro. O login emite JWT com validade. As operações de escrita do catálogo exigem token; as ações de alteração e exclusão do perfil são limitadas ao usuário autenticado.

## 6. Testes e documentação
Os testes smoke verificam o endpoint de saúde, o documento OpenAPI e o retorno 404. Swagger permite visualizar e testar as rotas. O workflow de CI executa verificação de sintaxe e testes a cada push ou pull request.

## 7. Encerramento
O projeto aplica conceitos de API REST, CRUD, arquitetura em camadas, banco relacional, autenticação, migrations e documentação. Como evolução, podem ser adicionados testes de integração de todos os endpoints, autorização por perfis administrativos, armazenamento externo de imagens e integração com o front-end.

> Antes de apresentar, execute localmente os comandos de instalação, migration, servidor e testes e mostre a documentação Swagger em funcionamento.
