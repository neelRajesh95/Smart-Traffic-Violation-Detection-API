const express = require('express')
const routes = express.Router();
const controller = require('../controllers/violation.controller');

routes.post('/violations', controller.createViolation);
routes.get('/summary', controller.getViolationSummary);
routes.patch('/violations/:id', controller.reviewViolation);
module.exports = routes;