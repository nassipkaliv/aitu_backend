function calculateBMI(weightKg, heightCm) {
    const heightM = heightCm / 100;
    return weightKg / (heightM * heightM);
}

function getCategory(bmi) {
    if (bmi < 18.5) {
        return { key: 'underweight', label: 'Underweight' };
    } else if (bmi < 25) {
        return { key: 'normal', label: 'Normal weight' };
    } else if (bmi < 30) {
        return { key: 'overweight', label: 'Overweight' };
    } else {
        return { key: 'obese', label: 'Obese' };
    }
}

module.exports = { calculateBMI, getCategory };
