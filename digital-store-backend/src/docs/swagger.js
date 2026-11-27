const pathId = [{ in: 'path', name: 'id', required: true, schema: { type: 'integer' } }];
const pathSlug = [{ in: 'path', name: 'slug', required: true, schema: { type: 'string' } }];
const auth = [{ bearerAuth: [] }];
module.exports = {
  openapi: '3.0.3',
  info: { title: 'Digital Store API', version: '1.0.0', description: 'API REST de catálogo de loja virtual. Escritas protegidas por JWT.' },
  servers: [{ url: 'http://localhost:3333/v1' }],
  components: {
    securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } },
    schemas: {
      UserInput: { type: 'object', required: ['firstname','surname','email','password','confirmPassword'], properties: { firstname: { type: 'string' }, surname: { type: 'string' }, email: { type: 'string', format: 'email' }, password: { type: 'string', minLength: 8 }, confirmPassword: { type: 'string' } } },
      Category: { type: 'object', required: ['name','slug'], properties: { id: { type: 'integer' }, name: { type: 'string' }, slug: { type: 'string' }, use_in_menu: { type: 'boolean' } } },
      ProductInput: { type: 'object', required: ['name','slug','price'], properties: { name: { type: 'string' }, slug: { type: 'string' }, enabled: { type: 'boolean' }, use_in_menu: { type: 'boolean' }, stock: { type: 'integer', minimum: 0 }, description: { type: 'string' }, price: { type: 'number', minimum: 0 }, price_with_discount: { type: 'number', minimum: 0 }, category_ids: { type: 'array', items: { type: 'integer' } }, images: { type: 'array', items: { type: 'object' } }, options: { type: 'array', items: { type: 'object' } } } }
    }
  },
  paths: {
    '/user': { post: { tags: ['Users'], summary: 'Cadastrar usuário', requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/UserInput' } } } }, responses: { '201': { description: 'Criado' }, '400': { description: 'Dados inválidos' } } } },
    '/user/token': { post: { tags: ['Users'], summary: 'Login e emissão de token', responses: { '200': { description: 'Token JWT emitido' }, '401': { description: 'Credenciais inválidas' } } } },
    '/user/{id}': {
      get: { tags: ['Users'], summary: 'Consultar usuário', parameters: pathId, responses: { '200': { description: 'Usuário' }, '404': { description: 'Não encontrado' } } },
      put: { tags: ['Users'], summary: 'Atualizar próprio perfil', parameters: pathId, security: auth, responses: { '204': { description: 'Atualizado' }, '403': { description: 'Acesso negado' } } },
      delete: { tags: ['Users'], summary: 'Excluir próprio perfil', parameters: pathId, security: auth, responses: { '204': { description: 'Excluído' }, '403': { description: 'Acesso negado' } } }
    },
    '/category/search': { get: { tags: ['Categories'], summary: 'Listar categorias', responses: { '200': { description: 'Lista paginada' } } } },
    '/category/slug/{slug}': { get: { tags: ['Categories'], summary: 'Consultar categoria por slug', parameters: pathSlug, responses: { '200': { description: 'Categoria' }, '404': { description: 'Não encontrada' } } } },
    '/category/{id}': {
      get: { tags: ['Categories'], summary: 'Consultar categoria por ID', parameters: pathId, responses: { '200': { description: 'Categoria' }, '404': { description: 'Não encontrada' } } },
      put: { tags: ['Categories'], summary: 'Atualizar categoria', parameters: pathId, security: auth, responses: { '204': { description: 'Atualizada' } } },
      delete: { tags: ['Categories'], summary: 'Excluir categoria', parameters: pathId, security: auth, responses: { '204': { description: 'Excluída' } } }
    },
    '/category': { post: { tags: ['Categories'], summary: 'Criar categoria', security: auth, requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/Category' } } } }, responses: { '201': { description: 'Criada' } } } },
    '/product/search': { get: { tags: ['Products'], summary: 'Pesquisar produtos', responses: { '200': { description: 'Lista paginada e filtrada' } } } },
    '/product/slug/{slug}': { get: { tags: ['Products'], summary: 'Consultar produto por slug', parameters: pathSlug, responses: { '200': { description: 'Produto' }, '404': { description: 'Não encontrado' } } } },
    '/product/{id}': {
      get: { tags: ['Products'], summary: 'Consultar produto por ID', parameters: pathId, responses: { '200': { description: 'Produto' }, '404': { description: 'Não encontrado' } } },
      put: { tags: ['Products'], summary: 'Atualizar produto', parameters: pathId, security: auth, requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ProductInput' } } } }, responses: { '204': { description: 'Atualizado' } } },
      delete: { tags: ['Products'], summary: 'Excluir produto', parameters: pathId, security: auth, responses: { '204': { description: 'Excluído' } } }
    },
    '/product': { post: { tags: ['Products'], summary: 'Criar produto', security: auth, requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/ProductInput' } } } }, responses: { '201': { description: 'Criado' } } } }
  }
};
