function calculateFine(daysLate) {
    if (typeof daysLate !== 'number' || Number.isNaN(daysLate)) {
        throw new TypeError('debe ser un número');
    }

    if (daysLate < 0) {
        throw new RangeError('no puede ser negativo');
    }

    return Number((daysLate * 0.5).toFixed(2));
}

function isValidBookCode(code) {
    if (!code) {
        return false;
    }

    return /^[A-Z]{3}[0-9]{3}$/.test(code);
}

module.exports = {
    calculateFine,
    isValidBookCode
};