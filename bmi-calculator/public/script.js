const form = document.getElementById('bmi-form');
const errorBox = document.getElementById('error-box');

form.addEventListener('submit', async (event) => {
    const weight = parseFloat(form.weight.value);
    const height = parseFloat(form.height.value);

    if (!(weight > 0) || !(height > 0)) {
        event.preventDefault();
        errorBox.textContent = 'Weight and height must be positive numbers.';
        errorBox.classList.remove('hidden');
    }
});