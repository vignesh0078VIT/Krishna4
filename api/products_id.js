const fs = require('fs-extra');
const path = require('path');
const DATA_DIR = path.join(process.cwd(), 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0, must-revalidate");
  try {
    if (req.method !== 'DELETE') {
      res.setHeader('Allow', 'DELETE');
      return res.status(405).end('Method Not Allowed');
    }
    const id = req.query.id || (req.url && req.url.split('/').pop());
    const products = await fs.readJson(PRODUCTS_FILE).catch(() => []);
    const filtered = products.filter(p => String(p.id) !== String(id));
    if (filtered.length === products.length) return res.status(404).json({ error: 'product not found' });
    await fs.writeJson(PRODUCTS_FILE, filtered, { spaces: 2 });
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server error' });
  }
};
