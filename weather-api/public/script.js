const form = document.getElementById('search-form');
const cityInput = document.getElementById('city');
const searchButton = document.getElementById('search-button');
const errorBox = document.getElementById('error');
const resultBox = document.getElementById('result');

const fields = {
    city: document.getElementById('result-city'),
    coordinates: document.getElementById('result-coordinates'),
    temperature: document.getElementById('result-temperature'),
    description: document.getElementById('result-description'),
    humidity: document.getElementById('result-humidity'),
    wind: document.getElementById('result-wind'),
    observed: document.getElementById('result-observed'),
};

function formatCoordinates({ latitude, longitude }) {
    const lat = `${Math.abs(latitude).toFixed(2)}° ${latitude >= 0 ? 'N' : 'S'}`;
    const lon = `${Math.abs(longitude).toFixed(2)}° ${longitude >= 0 ? 'E' : 'W'}`;
    return `${lat}, ${lon}`;
}

function showError(message) {
    errorBox.textContent = message;
    errorBox.classList.remove('hidden');
    resultBox.classList.add('hidden');
}

function showResult(data) {
    fields.city.textContent = `${data.city}, ${data.countryCode}`;
    fields.coordinates.textContent = formatCoordinates(data.coordinates);
    fields.temperature.textContent = `${data.temperatureC} °C`;
    fields.description.textContent = data.description;
    fields.humidity.textContent = `${data.humidity}%`;
    fields.wind.textContent = `${data.windSpeedMps} m/s`;
    fields.observed.textContent = new Date(data.observedAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });
    errorBox.classList.add('hidden');
    resultBox.classList.remove('hidden');
}

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const city = cityInput.value.trim();
    searchButton.disabled = true;

    try {
        const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
        const data = await response.json();

        if (!response.ok) {
            showError(data.error);
            return;
        }

        showResult(data);
    } catch (err) {
        showError('Could not reach the server. Please try again.');
    } finally {
        searchButton.disabled = false;
    }
});
