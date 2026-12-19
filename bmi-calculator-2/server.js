const express = require('express');
const path = require('node:path');
const bmiRoutes = require('./routes/bmiRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', bmiRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found.' });
});

app.use((err, req, res, next) => {
    const status = err.status || 500;

    if (status === 500) {
        console.error(err);
        return res.status(500).json({ error: 'Internal server error.' });
    }

    res.status(status).json({ error: 'Invalid request body.' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
