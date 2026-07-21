const express = require('express');
const { calculateFine, isValidBookCode } = require('./book');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (_req, res) => {
    res.status(200).json({
        mensaje: 'Biblioteca Digital ESPE',
        estudiante: 'Saray Adriana Cañarte Galarza',
        nrc: '30730',
        correo: 'canarte.saray@espe.edu.ec'
    });
});

app.get('/book/:code', (req, res) => {
    const { code } = req.params;

    if (!isValidBookCode(code)) {
        return res.status(400).json({
            error: 'código no válido'
        });
    }

    res.status(200).json({
        code,
        title: `Libro ${code}`,
        available: true
    });
});

app.get('/fine', (req, res) => {
    const daysLate = Number(req.query.daysLate);

    if (Number.isNaN(daysLate) || daysLate < 0) {
        return res.status(400).json({
            error: 'no puede ser menor a 0 los días'
        });
    }

    res.status(200).json({
        daysLate,
        fine: calculateFine(daysLate)
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutando en: http://localhost:${PORT}`);
});

module.exports = app;