function validateCityQuery(req, res, next) {
    const { city } = req.query;

    if (city !== undefined && typeof city !== 'string') {
        return res.status(400).json({ error: 'city must be a single value'});
    }

    if (!city || city.trim() === '') {
        return res.status(400).json({ error: 'city is required'});
    }

    next();
}

function isNonEmptyString(value) {
    return typeof value === 'string' && value.trim() !== '';
}

function validateObservation(req, res, next) {
    const body = req.body;

    if (typeof body !== 'object' || body === null || Array.isArray(body)) {
        return res.status(400).json({ error: 'Request body must be a JSON object'});
    }

    const { city, temperatureC, description, humidity, windSpeedMps } = body;
    const errors = [];


    if (!isNonEmptyString(city)) {
        errors.push('city must be a non-empty string');
    }

    if (!isNonEmptyString(description)) {
        errors.push('description must be a non-empty string');
    }
    
    if (!Number.isFinite(temperatureC)) {
        errors.push('temperatureC must be a finite number');
    }

    if (!Number.isFinite(humidity) || humidity < 0 || humidity > 100) {
        errors.push('humidity must be a number from 0 to 100');
    }

    if (!Number.isFinite(windSpeedMps) || windSpeedMps < 0) {
        errors.push('windSpeedMps must be a non-negative number');
    }

    if (errors.length > 0) {
        return res.status(400).json({ error: 'Validation failed', details: errors });
    }

    next();
}

module.exports = { validateCityQuery, validateObservation };