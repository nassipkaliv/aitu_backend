const express = require('express');
const path = require('path');
const { calculateBMI, getCategory } = require('../utils/bmi');

const router = express.Router();

// GET / — отдать HTML-страницу с формой
router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'index.html'));
});

// POST /calculate-bmi — принять JSON { weight, height }, вернуть JSON с результатом
router.post('/calculate-bmi', (req, res) => {
    const body = req.body || {}; // если тела нет, req.body будет undefined
    const weight = Number(body.weight);
    const height = Number(body.height);

    // Серверная валидация: клиентской проверке доверять нельзя
    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        return res.status(400).json({ error: 'Weight and height must be positive numbers.' });
    }

    // Сначала округляем, потом определяем категорию —
    // чтобы категория совпадала с числом, которое видит пользователь
    const bmi = Number(calculateBMI(weight, height).toFixed(1));
    const category = getCategory(bmi);

    res.json({ bmi, category });
});

module.exports = router;
