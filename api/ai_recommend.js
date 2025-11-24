module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0, must-revalidate");
  try {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).end('Method Not Allowed');
    }
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: 'prompt required' });
    const fakeResponse = { prompt, recommendation: `AI suggestion for: ${prompt} (stub)` };
    return res.status(200).json({ success: true, data: fakeResponse });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server error' });
  }
};
