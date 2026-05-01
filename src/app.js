const express      = require('express');
const routes       = require('./routes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(express.json());
app.use('/api/v1', routes);   // Todas las rutas bajo /api/v1
app.use(errorHandler);        // Siempre al final

module.exports = app;