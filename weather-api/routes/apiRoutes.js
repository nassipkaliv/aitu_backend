const express = require('express');
const { findCity, getLatestObservation, addObservation, toWeatherReport, toCityInfo } = require('../data/weatherData');
const { validateCityQuery, validateObservation } = require('../middleware/validation');

const router = express.Router();

router.get('/weather', validateCityQuery, (req, res) => {
    const city = findCity(req.query.city);

    if (!city) {
        return res.status(404).json({ error: 'City not found'});
    }

    const observation = getLatestObservation(city.name);

    if (!observation) {
        return res.status(404).json({ error: 'No observations'})
    };

    res.status(200).json(toWeatherReport(city, observation));
});

router.post('/weather', validateObservation, (req, res) => {
    const city = findCity(req.body.city);

    if (!city) {
        return res.status(404).json({ error: 'City not found'});
    }

    const observation = addObservation(city.name, req.body);
    res.status(201).json(toWeatherReport(city, observation));
});

router.get('/cities/:city', (req, res) => {
    const city = findCity(req.params.city);

    if (!city) {
        return res.status(404).json({ error: 'City is not supported'})
    };

    res.status(200).json(toCityInfo(city));
});

module.exports = router;