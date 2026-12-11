const express = require('express');
const path = require('path');
const { calculateBMI, getCategory } = require('../utils/bmi');

const router = express.Router();

router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'index.html'));
});

router.post('/calculate-bmi', (req, res) => {
    const body = req.body || {};
    const weight = Number(body.weight);
    const height = Number(body.height);

    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        return res.status(400).json({ error: 'Weight and height must be positive numbers.' });
    }

    const bmi = Number(calculateBMI(weight, height).toFixed(1));
    const category = getCategory(bmi);

    res.json({ bmi, category });
});

module.exports = router;
