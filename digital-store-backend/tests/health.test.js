const request = require('supertest');
const app = require('../src/app');

describe('API smoke tests', () => {
  test('GET /health returns service status', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ status: 'ok', service: 'Digital Store API', version: '1.0.0' });
  });
  test('GET /openapi.json exposes OpenAPI specification', async () => {
    const response = await request(app).get('/openapi.json');
    expect(response.status).toBe(200);
    expect(response.body.openapi).toBe('3.0.3');
    expect(response.body.info.title).toBe('Digital Store API');
  });
  test('unknown route returns JSON 404', async () => {
    const response = await request(app).get('/not-a-route');
    expect(response.status).toBe(404);
    expect(response.body.error).toBe('Endpoint não encontrado.');
  });
});
