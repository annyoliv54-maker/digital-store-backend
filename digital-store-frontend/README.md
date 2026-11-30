# Digital Store - Frontend

Interface web da loja virtual Digital Store.

## Tecnologias

- React
- Vite
- JavaScript
- CSS
- Lucide React

## Instalação

Entre na pasta:

`cd digital-store-frontend`

Instale as dependências:

`npm install`

## Executar

`npm run dev -- --host 0.0.0.0`

## Gerar versão de produção

`npm run build`

## Configuração da API

O endereço do backend pode ser configurado pela variável `VITE_API_URL`.

Exemplo:

`VITE_API_URL=http://localhost:3333`

Ajuste o endereço conforme o ambiente em que a API estiver executando.

## Funcionalidades

- Interface visual de loja virtual.
- Exibição de produtos demonstrativos.
- Layout responsivo.
- Componentes reutilizáveis.

## Integração

A interface utiliza dados demonstrativos locais e mecanismos de fallback. A integração completa de autenticação, produtos, carrinho e compra com o backend ainda precisa ser validada.

## Backend

O backend está na pasta principal do repositório. Consulte o README principal para instruções de instalação e documentação da API.