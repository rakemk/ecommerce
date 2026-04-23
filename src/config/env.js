const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const envPath = path.resolve(process.cwd(), '.env');
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
} else {
  dotenv.config();
}

const requiredKeys = ['PORT', 'DB_HOST', 'DB_PORT', 'DB_USER', 'DB_NAME', 'JWT_SECRET'];

function getEnv() {
  const config = {};

  for (const key of requiredKeys) {
    const value = process.env[key];
    if (value === undefined || value === null || String(value).trim() === '') {
      throw new Error(`Missing required environment variable: ${key}`);
    }
    config[key] = value;
  }

  config.DB_PASSWORD = process.env.DB_PASSWORD ?? '';

  config.PORT = Number(config.PORT);
  config.DB_PORT = Number(config.DB_PORT);

  if (Number.isNaN(config.PORT)) {
    throw new Error('PORT must be a number');
  }

  if (Number.isNaN(config.DB_PORT)) {
    throw new Error('DB_PORT must be a number');
  }

  return config;
}

module.exports = {
  getEnv,
};
