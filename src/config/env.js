require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 3000,
  EXTERNAL_API_BASE_URL: process.env.EXTERNAL_API_BASE_URL || 'https://dummyjson.com',
  EXTERNAL_API_TIMEOUT_MS: parseInt(process.env.EXTERNAL_API_TIMEOUT_MS || '5000'),
  TAX_RATE: parseFloat(process.env.TAX_RATE || '0.16'),
  LOW_STOCK_THRESHOLD: parseInt(process.env.LOW_STOCK_THRESHOLD || '10'),
};