const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:3333').replace(/\/$/, '');

export const demoProducts = [
  { id: 'demo-1', name: 'Tênis Street', slug: 'tenis-street', description: 'Um clássico urbano com conforto para acompanhar sua rotina. Design versátil, acabamento premium e atitude em cada passo.', price: 249.9, price_with_discount: 199.9, stock: 20, enabled: true, category_ids: [1], images: [{ content: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85' }] },
  { id: 'demo-2', name: 'Camiseta Essential', slug: 'camiseta-essential', description: 'Essencial no seu guarda-roupa: toque macio, caimento confortável e estilo minimalista para qualquer ocasião.', price: 79.9, price_with_discount: 69.9, stock: 50, enabled: true, category_ids: [2], images: [{ content: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85' }] },
  { id: 'demo-3', name: 'Mochila Everyday', slug: 'mochila-everyday', description: 'Praticidade e estilo para levar seus itens essenciais. Um companheiro funcional para trabalho, estudo e viagens.', price: 189.9, price_with_discount: 159.9, stock: 15, enabled: true, category_ids: [3], images: [{ content: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85' }] },
  { id: 'demo-4', name: 'Óculos Urban', slug: 'oculos-urban', description: 'Visual marcante com linhas contemporâneas. O detalhe que transforma uma produção simples em uma escolha cheia de personalidade.', price: 119.9, price_with_discount: 99.9, stock: 30, enabled: true, category_ids: [3], images: [{ content: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85' }] },
  { id: 'demo-5', name: 'Jaqueta Motion', slug: 'jaqueta-motion', description: 'Uma camada extra com design moderno e conforto. Feita para acompanhar dias corridos e momentos espontâneos.', price: 299.9, price_with_discount: 269.9, stock: 10, enabled: true, category_ids: [2], images: [{ content: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85' }] },
  { id: 'demo-6', name: 'Tênis Classic', slug: 'tenis-classic', description: 'Silhueta atemporal que combina com tudo. Conforto e autenticidade para criar seu próprio caminho.', price: 219.9, price_with_discount: 189.9, stock: 18, enabled: true, category_ids: [1], images: [{ content: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85' }] }
];
export const demoCategories = [{ id: 1, name: 'Tênis', slug: 'tenis' }, { id: 2, name: 'Camisetas', slug: 'camisetas' }, { id: 3, name: 'Acessórios', slug: 'acessorios' }];
export const money = (value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value || 0));
export const currentPrice = (product) => Number(product?.price_with_discount) > 0 ? product.price_with_discount : product?.price;
export const productImage = (product) => product?.images?.[0]?.content || product?.images?.[0]?.path || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80';
export async function getProducts() {
  try {
    const response = await fetch(`${API_BASE}/v1/product/search`);
    if (!response.ok) throw new Error('API unavailable');
    const json = await response.json();
    const items = Array.isArray(json) ? json : (json.data || json.products || []);
    return items.length ? items : demoProducts;
  } catch { return demoProducts; }
}
export async function getCategories() {
  try {
    const response = await fetch(`${API_BASE}/v1/category/search`);
    if (!response.ok) throw new Error('API unavailable');
    const json = await response.json();
    const items = Array.isArray(json) ? json : (json.data || json.categories || []);
    return items.length ? items : demoCategories;
  } catch { return demoCategories; }
}
export async function getProductBySlug(slug) {
  try {
    const response = await fetch(`${API_BASE}/v1/product/slug/${encodeURIComponent(slug)}`);
    if (response.ok) return await response.json();
  } catch {}
  return demoProducts.find((p) => p.slug === slug) || null;
}
