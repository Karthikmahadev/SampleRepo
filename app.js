import express from 'express';
const app = express();
app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'Running inside Coder workspace!' });
});
export default app;