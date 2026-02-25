const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite', // File được lưu ngay tại thư mục backend/
  logging: false,
});

module.exports = sequelize;
