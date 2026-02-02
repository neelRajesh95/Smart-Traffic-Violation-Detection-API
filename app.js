const expree = require('express');
const app = expree();
app.use(expree.json());

const violationRoutes = require('./src/routes/violation.routes');
app.use('/', violationRoutes);

module.exports = app;