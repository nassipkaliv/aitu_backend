const form = document.getElementById('bmi-form');
const errorBox = document.getElementById('error');
const resultBox = document.getElementById('result');
const bmiValue = document.getElementById('bmi-value');
const bmiCategory = document.getElementById('bmi-category');

function showError(message) {
    errorBox.textContent = message;
    errorBox.classList.remove('hidden');
    resultBox.classList.add('hidden');
}

function showResult(data) {
    bmiValue.textContent = data.bmi;
    bmiCategory.textContent = data.category.label;
    resultBox.className = `result ${data.category.key}`; // убирает hidden и ставит цвет
    errorBox.classList.add('hidden');
}

form.addEventListener('submit', async (event) => {
    event.preventDefault(); // браузер не отправляет форму сам и не перезагружает страницу

    const weight = parseFloat(form.weight.value);
    const height = parseFloat(form.height.value);

    // 1. Клиентская проверка — до запроса на сервер
    if (!(weight > 0) || !(height > 0)) {
        showError('Please enter positive numbers for weight and height.');
        return;
    }

    try {
        // 2. Отправляем данные на сервер в формате JSON
        const response = await fetch('/calculate-bmi', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ weight, height }),
        });

        const data = await response.json();

        // 3. Сервер мог ответить ошибкой (статус 400)
        if (!response.ok) {
            showError(data.error);
            return;
        }

        showResult(data);
    } catch (err) {
        // Сервер выключен или пропала сеть
        showError('Could not reach the server. Please try again.');
    }
});
