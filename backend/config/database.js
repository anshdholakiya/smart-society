

const { Sequelize } = require('sequelize');
require('dotenv').config();

if (!process.env.DB_URL) {
  throw new Error('DB_URL is required. Set it in backend/.env.');
}

const sequelize = new Sequelize(process.env.DB_URL, {
  dialect: 'postgres',
  dialectOptions: process.env.DB_SSL === 'false'
    ? {}
    : { ssl: { require: true, rejectUnauthorized: false } },
  logging: false
});

module.exports = sequelize;