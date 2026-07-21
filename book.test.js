const { calculateFine, isValidBookCode } = require('./book');

//TESTS PARA CALCULATE FINE
describe('calculateFine', () => {
    test('cálculo correcto', () => {
        expect(calculateFine(5)).toBe(2.5);
    });

    test('cero días', () => {
        expect(calculateFine(0)).toBe(0);
    });

    test('número negativo', () => {
        expect(() => calculateFine(-1)).toThrow(RangeError);
    });
});

// TESTS PARA IS VALID BOOK CODE
describe('isValidBookCode', () => {
    test('código válido', () => {
        expect(isValidBookCode('CAN101')).toBe(true);
    });

    test('código inválido', () => {
        expect(isValidBookCode('ABC12')).toBe(false);
    });

    test('código vacío', () => {
        expect(isValidBookCode('')).toBe(false);
    });
});