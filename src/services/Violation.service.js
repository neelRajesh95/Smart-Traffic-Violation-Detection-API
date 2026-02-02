const violation = require('../models/Violation');
const { Op } = require('sequelize');

const SPEED_LIMIT = {
"SG Highway":80,
"Satellite Road":60,
}

exports.createViolation = async (data) => {
console.log('Service Data:', data);
if(data.violationType === 'speeding') {
const limit = SPEED_LIMIT[data.location] || 80;
if(data.speed <= limit) { throw new Error('Speed is within the limit, no violation recorded.'); } } const fiveMinAgo=new
    Date(Date.now() - 5 * 60 * 1000); const duplicate=await violation.findOne({ where: { vehicle_number:
    data.vehicleNumber, violation_type: data.violationType, created_at: { [Op.gte]: fiveMinAgo } } }); if(duplicate) {
    throw new Error('Duplicate violation detected within 5 minutes.'); } return await violation.create({ camera_id:
    data.cameraId, vehicle_number: data.vehicleNumber, violation_type: data.violationType, location: data.location,
    speed: data.speed, timestamp: data.timestamp }); };

exports.getViolationSummary=async (date)=> {
    const start = new Date(date);
    const end = new Date(date);
    end.setDate(end.getDate() + 1);
    const totalViolations = await violation.count({
    where: {
    timestamp: {
    [Op.gte]: start,
    [Op.lt]: end
    }
    }
    });
    const byTypeRaw = await violation.findAll({
    attributes: ['violation_type', [violation.sequelize.fn('COUNT', violation.sequelize.col('violation_type')),
    'count']],
    where: {
    timestamp: {
    [Op.gte]: start,
    [Op.lt]: end
    }
    },
    group: ['violation_type']
    });
    const byType = {};
    byTypeRaw.forEach(item => {
    byType[item.violation_type] = item.dataValues.count;
    });
    const topLocationsRaw = await violation.findAll({
    attributes: ['location', [violation.sequelize.fn('COUNT', violation.sequelize.col('location')), 'count']],
    where: {
    timestamp: {
    [Op.gte]: start,
    [Op.lt]: end
    }
    },
    group: ['location'],
    order: [[violation.sequelize.fn('COUNT', violation.sequelize.col('location')), 'DESC']],
    limit: 5
    });
    return {
    totalViolations,
    byType,
    topLocations: topLocationsRaw.map(item => ({
    location: item.location,
    count: item.dataValues.count
    }))
    };
    }
exports.reviewViolation=async (id, status, reviewedBy)=> {
    const violationRecord = await violation.findByPk(id);
    if(!violationRecord) {
    throw new Error('Violation not found');
    }
    if(!['confirmed', 'dismissed'].includes(status)) {
    throw new Error('Invalid status value');
    }
    violationRecord.status = status;
    violationRecord.reviewed_by = reviewedBy;
    violationRecord.reviewed_at = new Date();
    await violationRecord.save();
    return violationRecord;
}