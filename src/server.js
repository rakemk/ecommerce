const http = require('http');
const { getEnv } = require('./config/env');
const { initializeDatabase } = require('./config/db.init');
const { handleRequest } = require('./routes');

async function startServer() {
  try {
    await initializeDatabase();

    const env = getEnv();
    const server = http.createServer((req, res) => {
      handleRequest(req, res);
    });

    server.listen(env.PORT, () => {
      console.log(`Server running on port ${env.PORT}`);
    });

    process.on('SIGINT', () => {
      server.close(() => {
        process.exit(0);
      });
    });

    process.on('SIGTERM', () => {
      server.close(() => {
        process.exit(0);
      });
    });
  } catch (error) {
    console.error('Failed to start server:', error.message || error);
    process.exit(1);
  }
}

startServer();
