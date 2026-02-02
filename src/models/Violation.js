const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');
const Violation = sequelize.define('Violation', {
    camera_id: DataTypes.STRING,
    vehicle_number: DataTypes.STRING,
    violation_type: DataTypes.STRING,
    location: DataTypes.STRING,
    timestamp: DataTypes.DATE,
    speed: DataTypes.INTEGER,
    status: {
        type: DataTypes.STRING,
        defaultValue: 'pending_review'
    },
    reviewed_by: DataTypes.STRING,
    reviewed_at: DataTypes.DATE
  }, {
    tableName: 'violations',
    timestamps: false
});
module.exports = Violation;