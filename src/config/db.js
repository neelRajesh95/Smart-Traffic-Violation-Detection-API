const {Sequelize} = require('sequelize');
const sequelize = new Sequelize('traffic_db', 'root', '', {
  host: 'localhost',
  dialect: 'mysql'
});

module.exports = sequelize;