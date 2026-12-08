function calculateBMI(weightKg, heightCm) {
    const heightM = heightCm / 100;
    return weightKg / (heightM * heightM);
}

function getCategory(bmi) {
    if (bmi < 18.5) {
        return {
            label: 'Underweight',
            css: 'underweight'
        }
    } else if (bmi >= 18.5 && bmi < 24.9) {
        return {
            label: 'Normal weight',
            css: 'normal'
        };
    } else if (bmi >= 25 && bmi < 29.9) {
        return {
            label: 'Overweight',
            css: 'overweight'
        };
    } else {
        return {
            label: 'Obese',
            css: 'obese'
        };
    }
}   

module.exports = { calculateBMI, getCategory };