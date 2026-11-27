require('dotenv').config();
const { sequelize, Category, Product } = require('../models');
(async () => {
  try {
    await sequelize.authenticate();
    const categories = [
      { name: 'Tênis', slug: 'tenis', use_in_menu: true },
      { name: 'Camisetas', slug: 'camisetas', use_in_menu: true },
      { name: 'Acessórios', slug: 'acessorios', use_in_menu: true }
    ];
    for (const c of categories) await Category.findOrCreate({ where: { slug: c.slug }, defaults: c });
    const [tenis] = await Category.findOrCreate({ where: { slug: 'tenis' }, defaults: categories[0] });
    const [camisetas] = await Category.findOrCreate({ where: { slug: 'camisetas' }, defaults: categories[1] });
    const samples = [
      { name:'Tênis Street', slug:'tenis-street', description:'Tênis casual para uso diário.', price:249.90, price_with_discount:199.90, stock:20, enabled:true, use_in_menu:true, category_ids:[tenis.id] },
      { name:'Camiseta Essential', slug:'camiseta-essential', description:'Camiseta confortável de algodão.', price:79.90, price_with_discount:69.90, stock:50, enabled:true, use_in_menu:true, category_ids:[camisetas.id] }
    ];
    for (const item of samples) {
      const [product, created] = await Product.findOrCreate({ where:{slug:item.slug}, defaults:{...item} });
      if (created) await product.setCategories(item.category_ids);
    }
    console.log('Seed concluída: categorias e produtos de demonstração inseridos (sem duplicar).');
  } catch (err) { console.error('Falha na seed:', err.message); process.exitCode = 1; }
  finally { await sequelize.close(); }
})();
