const express = require('express');
const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Скейт Класс API работает' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Сервер на http://localhost:${PORT}`));
