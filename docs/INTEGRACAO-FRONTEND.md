# Integração futura com Front-end

A API é independente do front-end. Um cliente React pode consumir endpoints usando fetch/axios e a URL base `http://localhost:3333/v1`.

- Catálogo: `GET /product/search`
- Produto por ID: `GET /product/:id`
- Produto por slug: `GET /product/slug/:slug`
- Categorias: `GET /category/search`
- Login: `POST /user/token`

Para endpoints protegidos, enviar `Authorization: Bearer <token>`.
