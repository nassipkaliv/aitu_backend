const cities = [
    { name: 'Astana', countryCode: 'KZ', coordinates: { latitude: 51.1694, longitude: 71.4491 } },
    { name: 'Bangkok', countryCode: 'TH', coordinates: { latitude: 13.7563, longitude: 100.5018 } },
    { name: 'Phuket', countryCode: 'TH', coordinates: { latitude: 7.8804, longitude: 98.3923 } },
];

const observations = [
    { city: 'Astana', temperatureC: -18, description: 'Clear sky', humidity: 71, windSpeedMps: 3.2, observedAt: '2026-12-28T03:00:00.000Z' },
    { city: 'Bangkok', temperatureC: 31, description: 'Partly cloudy', humidity: 62, windSpeedMps: 3.1, observedAt: '2026-12-28T06:00:00.000Z' },
    { city: 'Phuket', temperatureC: 30, description: 'Scattered showers', humidity: 78, windSpeedMps: 4.2, observedAt: '2026-12-28T06:00:00.000Z' },
    { city: 'Astana', temperatureC: -14, description: 'Light snow', humidity: 83, windSpeedMps: 5.6, observedAt: '2026-12-28T09:00:00.000Z' },
];

function findCity(name) {
    const target = name.trim().toLowerCase();
    return cities.find((city) => city.name.toLowerCase() === target);
}

function getLatestObservation(cityName) {
    return observations.findLast((observation) => observation.city === cityName);
}

function addObservation(cityName, { temperatureC, description, humidity, windSpeedMps }) {
    const observation = {
        city: cityName,
        temperatureC,
        description: description.trim(),
        humidity,
        windSpeedMps,
        observedAt: new Date().toISOString(),
    };

    observations.push(observation);
    return observation;
}

function toWeatherReport(city, observation) {
    return {
        city: city.name,
        countryCode: city.countryCode,
        coordinates: city.coordinates,
        temperatureC: observation.temperatureC,
        description: observation.description,
        humidity: observation.humidity,
        windSpeedMps: observation.windSpeedMps,
        observedAt: observation.observedAt,
        source: 'sample',
    };
}

function toCityInfo(city) {
    return {
        name: city.name,
        countryCode: city.countryCode,
        coordinates: city.coordinates,
    };
}



module.exports = { findCity, getLatestObservation, addObservation,toWeatherReport, toCityInfo };