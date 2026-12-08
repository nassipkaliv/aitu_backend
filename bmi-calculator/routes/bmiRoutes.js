const express = require('express');
const { calculateBMI, getCategory } = require('../utils/bmi');

const router = express.Router();

router.get('/', (req, res) => {
    res.render('index', { result: null, error: null, values: {} });
});

router.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        return res.status(400).render('index', {
            result: null,
            error: 'Weight and heght must be positive numbers.',
            values: req.body,
        });
    }

    const bmi = calculateBMI(weight, height);
    const category = getCategory(bmi);

    res.render('index', {
        result: { bmi: bmi.toFixed(1), category },
        error: null,
        values: req.body,
    });
});

module.exports = router;