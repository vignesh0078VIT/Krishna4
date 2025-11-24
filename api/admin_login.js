const fs = require('fs-extra');
const path = require('path');
const DATA_DIR = path.join(process.cwd(), 'data');
const ADMINS_FILE = path.join(DATA_DIR, 'admins.json');

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0, must-revalidate");
  try {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).end('Method Not Allowed');
    }
    const { username, password } = req.body;
    const admins = await fs.readJson(ADMINS_FILE).catch(() => []);
    const found = admins.find(a => a.username === username && a.password === password);
    if (!found) return res.status(401).json({ error: 'invalid credentials' });
    return res.status(200).json({ success: true, token: 'demo-token-123' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server error' });
  }
};
