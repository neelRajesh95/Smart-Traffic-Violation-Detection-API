const joi = require('joi');
exports.createViolationSchema = joi.object({
    cameraId: joi.string().required(),
    vehicleNumber: joi.string().required(),
    violationType: joi.string().required(),
    location: joi.string().required(),
    timestamp: joi.date().required(),
    speed: joi.number().integer().required()
});