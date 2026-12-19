const { readFile } = require('node:fs/promises');
const path = require('node:path');
const { calculateBMI, getCategory } = require('../models/bmiModel');

const VIEW_PATH = path.join(__dirname, '..', 'views', 'index.html');

function isPositiveNumber(value) {
    return Number.isFinite(value) && value > 0;
}

async function showForm(req, res, next) {
    try {
        const html = await readFile(VIEW_PATH, 'utf8');
        res.status(200).type('html').send(html);
    } catch (err) {
        next(err);
    }
}

function calculate(req, res) {
    const { weight, height } = req.body || {};

    if (!isPositiveNumber(weight)) {
        return res.status(400).json({ error: 'Weight must be a positive number (kg).' });
    }

    if (!isPositiveNumber(height)) {
        return res.status(400).json({ error: 'Height must be a positive number (m).' });
    }

    const bmi = calculateBMI(weight, height);
    const category = getCategory(bmi);

    res.status(200).json({ bmi: Number(bmi.toFixed(2)), category });
}

module.exports = { showForm, calculate };
