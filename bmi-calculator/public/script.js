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
    resultBox.className = `result ${data.category.key}`; 
    errorBox.classList.add('hidden');
}

form.addEventListener('submit', async (event) => {
    event.preventDefault(); 

    const weight = parseFloat(form.weight.value);
    const height = parseFloat(form.height.value);

    if (!(weight > 0) || !(height > 0)) {
        showError('Please enter positive numbers for weight and height.');
        return;
    }

    try {
        const response = await fetch('/calculate-bmi', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ weight, height }),
        });

        const data = await response.json();

        if (!response.ok) {
            showError(data.error);
            return;
        }

        showResult(data);
    } catch (err) {
        showError('Could not reach the server. Please try again.');
    }
});
