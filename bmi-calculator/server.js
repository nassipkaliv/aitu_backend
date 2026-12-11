const express = require('express');
const path = require('path');
const bmiRoutes = require('./routes/bmiRoutes');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json()); // разбирает JSON из тела запроса в req.body
app.use(express.static(path.join(__dirname, 'public'))); // отдаёт style.css и script.js

// Маршруты
app.use('/', bmiRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
