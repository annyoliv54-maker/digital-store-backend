# Digital Store — Front-end

Projeto acadêmico de loja virtual desenvolvido em React com Vite.

## Funcionalidades implementadas
- Home com banner, categorias, vitrine de produtos e benefícios.
- Catálogo com filtro por categoria, busca e ordenação por preço.
- Página de detalhes do produto, seleção de quantidade e favoritos.
- Carrinho com ajuste de quantidades, subtotal e indicação de frete grátis.
- Navegação responsiva para celular, tablet e desktop.
- Produtos de demonstração (dados locais).

## Tecnologias
React, Vite, React Router e Lucide Icons.

## Como executar no GitHub Codespaces
1. Abra o terminal na pasta `digital-store-frontend`.
2. Instale as dependências: `npm install`
3. Inicie o servidor: `npm run dev -- --host 0.0.0.0`
4. Quando o Codespaces avisar que a porta **5173** está disponível, clique em **Abrir no navegador**.

## Executar localmente
Pré-requisito: Node.js (versão LTS) e npm.
```bash
npm install
npm run dev
```
Abra o endereço local indicado pelo Vite (normalmente http://localhost:5173).

## Scripts
- `npm run dev` — servidor de desenvolvimento.
- `npm run build` — cria a versão de produção em `dist/`.
- `npm run preview` — pré-visualiza o build.

## Integração com API
O front-end está usando dados de demonstração locais. A integração com a API backend, autenticação real, checkout/pagamento e envio de pedidos ainda não estão conectados. Não inserir chaves ou senhas reais no código público.

## Entrega acadêmica
- Repositório GitHub público contendo o código.
- README com instruções de instalação e execução.
- Recomenda-se publicar o front-end (ex.: Vercel ou Netlify) após validar `npm run build`.

## Equipe
Projeto individual — preencher/confirmar o nome completo do estudante na entrega.
