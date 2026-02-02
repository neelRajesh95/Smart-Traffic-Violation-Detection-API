const service = require('../services/violation.service');
const {createViolationSchema} = require('../validations/Violation.validation');
exports.createViolation = async (req, res) => {
    // console.log('Request Body:', req.body);
    try {
        await createViolationSchema.validateAsync(req.body);
        const violation = await service.createViolation(req.body);
        return res.status(201).json(violation);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};
exports.getViolationSummary = async (req, res) => {
    try {
        const {date}= req.query;
        if(!date) {
            return res.status(400).json({ error: 'Date query parameter is required in YYYY-MM-DD format' });
        }
        const summary = await service.getViolationSummary(date);        
        res.status(200).json(summary);
    } catch (err) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
exports.reviewViolation = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, reviewedBy } = req.body;
        if(!status || !reviewedBy) {
            return res.status(400).json({ error: 'Both status and reviewedBy fields are required' });
        }
        const result = await service.reviewViolation(id, status, reviewedBy);
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
}