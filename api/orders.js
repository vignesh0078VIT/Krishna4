const fs = require('fs-extra');
const path = require('path');
const DATA_DIR = path.join(process.cwd(), 'data');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0, must-revalidate");
  try {
    await fs.ensureDir(DATA_DIR);
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).end('Method Not Allowed');
    }
    const order = req.body;
    if (!order || !order.items) return res.status(400).json({ error: 'invalid order payload' });
    const orders = await fs.readJson(ORDERS_FILE).catch(() => []);
    order.id = orders.length ? orders[orders.length-1].id + 1 : 1;
    order.createdAt = new Date().toISOString();
    orders.push(order);
    await fs.writeJson(ORDERS_FILE, orders, { spaces: 2 });
    return res.status(200).json({ success: true, orderId: order.id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server error' });
  }
};
