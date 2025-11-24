module.exports = (req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0, must-revalidate");
  res.status(200).json({ ok: true });
};
