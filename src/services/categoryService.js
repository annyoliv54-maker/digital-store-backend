const { Op } = require('sequelize');
const { Category } = require('../models');
const allowedFields = ['id', 'name', 'slug', 'use_in_menu', 'createdAt', 'updatedAt'];
const bad = (message) => Object.assign(new Error(message), { status: 400 });
exports.list = async (query = {}) => {
  const rawLimit = Number(query.limit ?? 12);
  if (!Number.isFinite(rawLimit) || rawLimit === 0 || rawLimit < -1) throw bad('limit deve ser -1 ou um inteiro positivo.');
  const limit = rawLimit === -1 ? -1 : Math.min(Math.floor(rawLimit), 100);
  const pageRaw = Number(query.page ?? 1); if (!Number.isFinite(pageRaw) || pageRaw < 1) throw bad('page deve ser um inteiro maior ou igual a 1.'); const page = Math.floor(pageRaw);
  const where = {};
  if (query.use_in_menu !== undefined) {
    if (!['true', 'false'].includes(String(query.use_in_menu))) throw bad('use_in_menu deve ser true ou false.');
    where.use_in_menu = query.use_in_menu === 'true';
  }
  let attributes;
  if (query.fields) {
    attributes = query.fields.split(',').map(s => s.trim()).filter(Boolean);
    if (!attributes.length || attributes.some(f => !allowedFields.includes(f))) throw bad('fields contém campo inválido.');
  }
  const result = await Category.findAndCountAll({ where, attributes, limit: limit === -1 ? undefined : limit, offset: limit === -1 ? undefined : (page - 1) * limit, order: [['id', 'ASC']] });
  return { data: result.rows, total: result.count, limit, page };
};
exports.get = async id => { const item = await Category.findByPk(id); if (!item) throw Object.assign(new Error('Categoria não encontrada.'), { status: 404 }); return item; };
exports.getBySlug = async slug => { const item = await Category.findOne({ where: { slug } }); if (!item) throw Object.assign(new Error('Categoria não encontrada.'), { status: 404 }); return item; };
exports.create = async data => { if (!data.name?.trim() || !data.slug?.trim()) throw bad('name e slug são obrigatórios.'); return Category.create({ name: data.name.trim(), slug: data.slug.trim(), use_in_menu: data.use_in_menu ?? false }); };
exports.update = async (id, data) => { const item = await exports.get(id); if (!data.name?.trim() || !data.slug?.trim()) throw bad('name e slug são obrigatórios.'); await item.update({ name: data.name.trim(), slug: data.slug.trim(), use_in_menu: data.use_in_menu ?? false }); };
exports.remove = async id => { const item = await exports.get(id); await item.destroy(); };
