const { Op } = require('sequelize');
const { sequelize, Product, Category, ProductImage, ProductOption } = require('../models');
const includes = [{ model: ProductImage, as: 'images', attributes: ['id', 'path', 'enabled'] }, { model: ProductOption, as: 'options' }, { model: Category, as: 'categories', attributes: ['id'], through: { attributes: [] } }];
const fail = (message, status = 400) => Object.assign(new Error(message), { status });
const shape = product => { const p = product.toJSON(); p.category_ids = (p.categories || []).map(c => c.id); delete p.categories; p.images = (p.images || []).map(i => ({ id: i.id, content: i.path, enabled: i.enabled })); p.options = (p.options || []).map(o => ({ ...o, values: typeof o.values === 'string' ? o.values.split(',').filter(Boolean) : o.values })); return p; };
const normalizeOption = o => ({ product_id: o.product_id, title: o.title, shape: ['square', 'circle'].includes(o.shape) ? o.shape : 'square', radius: Math.max(0, parseInt(o.radius, 10) || 0), type: ['text', 'color'].includes(o.type) ? o.type : 'text', values: Array.isArray(o.values) ? o.values.join(',') : String(o.values || '') });
const normalizeProduct = d => ({ enabled: d.enabled ?? false, name: d.name?.trim(), slug: d.slug?.trim(), use_in_menu: d.use_in_menu ?? false, stock: d.stock ?? 0, description: d.description ?? null, price: d.price, price_with_discount: d.price_with_discount ?? 0 });
const validateProduct = d => { if (!d.name?.trim() || !d.slug?.trim() || d.price === undefined || d.price === null || !Number.isFinite(Number(d.price)) || Number(d.price) < 0) throw fail('name, slug e price válido são obrigatórios.'); if (d.stock !== undefined && (!Number.isInteger(Number(d.stock)) || Number(d.stock) < 0)) throw fail('stock deve ser um inteiro maior ou igual a zero.'); if (d.price_with_discount !== undefined && (!Number.isFinite(Number(d.price_with_discount)) || Number(d.price_with_discount) < 0)) throw fail('price_with_discount deve ser um valor positivo.'); if (d.category_ids && (!Array.isArray(d.category_ids) || d.category_ids.some(id => !Number.isInteger(Number(id)) || Number(id) < 1))) throw fail('category_ids deve ser uma lista de IDs válidos.'); };
exports.list = async q => {
  const rawLimit = Number(q.limit ?? 12); if (!Number.isFinite(rawLimit) || rawLimit === 0 || rawLimit < -1) throw fail('limit deve ser -1 ou um inteiro positivo.');
  const limit = rawLimit === -1 ? -1 : Math.min(Math.floor(rawLimit), 100); const pageRaw = Number(q.page ?? 1); if (!Number.isFinite(pageRaw) || pageRaw < 1) throw fail('page deve ser um inteiro maior ou igual a 1.'); const page = Math.floor(pageRaw); const where = {};
  if (q.match) where[Op.or] = [{ name: { [Op.like]: `%${q.match}%` } }, { description: { [Op.like]: `%${q.match}%` } }];
  if (q.enabled !== undefined) { if (!['true','false'].includes(String(q.enabled))) throw fail('enabled deve ser true ou false.'); where.enabled = q.enabled === 'true'; }
  if (q['price-range']) { const parts = q['price-range'].split('-').map(Number); if (parts.length !== 2 || parts.some(n => !Number.isFinite(n)) || parts[0] < 0 || parts[0] > parts[1]) throw fail('price-range deve seguir o formato min-max.'); where.price = { [Op.between]: parts }; }
  const categoryIds = q.category_ids ? q.category_ids.split(',').map(Number) : [];
  if (categoryIds.length && categoryIds.some(id => !Number.isInteger(id) || id < 1)) throw fail('category_ids contém IDs inválidos.');
  const include = includes.map(i => ({ ...i })); if (categoryIds.length) include[2] = { ...include[2], where: { id: { [Op.in]: categoryIds } }, required: true };
  const options = { where, include, distinct: true, order: [['id','ASC']] }; if (limit !== -1) { options.limit = limit; options.offset = (page - 1) * limit; }
  const result = await Product.findAndCountAll(options); return { data: result.rows.map(shape), total: result.count, limit, page };
};
exports.get = async id => { const p = await Product.findByPk(id, { include: includes }); if (!p) throw fail('Produto não encontrado.', 404); return shape(p); };
exports.getBySlug = async slug => { const p = await Product.findOne({ where: { slug }, include: includes }); if (!p) throw fail('Produto não encontrado.', 404); return shape(p); };
exports.create = async data => {
  validateProduct(data); const transaction = await sequelize.transaction();
  try { const product = await Product.create(normalizeProduct(data), { transaction }); if (data.category_ids?.length) await product.setCategories(data.category_ids, { transaction });
    if (data.images?.length) await ProductImage.bulkCreate(data.images.filter(i => i.content || i.path).map(i => ({ product_id: product.id, path: i.content || i.path, enabled: i.enabled ?? true })), { transaction });
    if (data.options?.length) await ProductOption.bulkCreate(data.options.filter(o => o.title && o.values).map(o => normalizeOption({ ...o, product_id: product.id })), { transaction });
    await transaction.commit(); return exports.get(product.id);
  } catch (e) { await transaction.rollback(); throw e; }
};
exports.update = async (id, data) => {
  validateProduct(data); const transaction = await sequelize.transaction();
  try { const product = await Product.findByPk(id, { transaction }); if (!product) throw fail('Produto não encontrado.', 404); await product.update(normalizeProduct(data), { transaction }); if (data.category_ids) await product.setCategories(data.category_ids, { transaction });
    if (data.images) for (const img of data.images) { if (img.deleted && img.id) await ProductImage.destroy({ where: { id: img.id, product_id: id }, transaction }); else if (img.id) await ProductImage.update({ path: img.content || img.path, enabled: img.enabled ?? true }, { where: { id: img.id, product_id: id }, transaction }); else if (img.content || img.path) await ProductImage.create({ product_id: id, path: img.content || img.path, enabled: img.enabled ?? true }, { transaction }); }
    if (data.options) for (const opt of data.options) { if (opt.deleted && opt.id) await ProductOption.destroy({ where: { id: opt.id, product_id: id }, transaction }); else if (opt.id) await ProductOption.update(normalizeOption(opt), { where: { id: opt.id, product_id: id }, transaction }); else if (opt.title && opt.values) await ProductOption.create(normalizeOption({ ...opt, product_id: id }), { transaction }); }
    await transaction.commit();
  } catch (e) { await transaction.rollback(); throw e; }
};
exports.remove = async id => { const p = await Product.findByPk(id); if (!p) throw fail('Produto não encontrado.', 404); await p.destroy(); };
