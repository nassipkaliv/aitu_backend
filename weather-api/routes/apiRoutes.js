const express = require('express');
const { findCity, getLatestObservation, toWeatherReport, toCityInfo } = require('../data/weatherData');
const { validateCityQuery } = require('../middleware/validation');

const router = express.Router();

router.get('/weather', validateCityQuery, (req, res) => {
    const city = findCity(req.query.city);

    if (!city) {
        return res.status(404).json({ error: 'City not found'});
    }

    const observation = getLatestObservation(city.name);

    if (!observation) {
        return res.status(404).json({ error: 'No observations'})
    }

    res.status(200).json(toWeatherReport(city, observation));
});

router.get('/cities/:city', (req, res) => {
    const city = findCity(req.params.city);

    if (!city) {
        return res.status(404).json({ error: 'City is not supported'})
    }

    res.status(200).json(toCityInfo(city));
});

module.exports = router;