const express = require('express');
const path = require('path');
const { generatePassword } = require('./generator');

const app = express();

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/password', (req, res) => {
  try {
    const length = req.query.length ? Math.max(1, parseInt(req.query.length, 10)) : undefined;
    const opts = {
      length,
      numbers: req.query.numbers !== 'false',
      symbols: req.query.symbols !== 'false',
      lowercase: req.query.lowercase !== 'false',
      uppercase: req.query.uppercase !== 'false',
    };
    Object.keys(opts).forEach(k => opts[k] === undefined && delete opts[k]);

    const password = generatePassword(opts);
    res.json({ password });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
