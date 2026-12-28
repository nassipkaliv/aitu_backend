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

module.exports = { validateCityQuery };