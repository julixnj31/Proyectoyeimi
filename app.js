const express = require('express');
const cors = require('cors');
const path = require('path');
const { errorHandler } = require('./src/middleware/error-handler');
const routes = require('./src/routes.js');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'src', 'public'), { index: false }));

app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
});

app.use('/api', routes);

app.get('/', (req, res) => {
    res.set('Cache-Control', 'no-store');
    res.sendFile(path.join(__dirname, 'src', 'public', 'index.html'));
});

app.use(errorHandler);

module.exports = app;
