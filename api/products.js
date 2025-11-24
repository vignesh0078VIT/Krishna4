const fs = require('fs-extra');
const path = require('path');
const DATA_DIR = path.join(process.cwd(), 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0, must-revalidate");
  try {
    await fs.ensureDir(DATA_DIR);
    if (req.method === 'GET') {
      const products = await fs.readJson(PRODUCTS_FILE).catch(() => []);
      return res.status(200).json(products);
    }
    if (req.method === 'POST') {
      const product = req.body;
      if (!product || !product.id) return res.status(400).json({ error: 'invalid product payload' });
      const products = await fs.readJson(PRODUCTS_FILE).catch(() => []);
      const exists = products.find(p => String(p.id) === String(product.id));
      if (exists) return res.status(400).json({ error: 'product id exists' });
      products.unshift(product);
      await fs.writeJson(PRODUCTS_FILE, products, { spaces: 2 });
      return res.status(200).json({ success: true, product });
    }
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).end('Method Not Allowed');
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server error' });
  }
};
