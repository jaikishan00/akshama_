import { env } from './config/env.js';
import { closeDb, getDb } from './db/database.js';
import { seedDatabase } from './db/seed.js';
import { createApp } from './app.js';

getDb();
seedDatabase();

const app = createApp();

const server = app.listen(env.port, () => {
  console.log(`AI World backend running at http://localhost:${env.port}`);
});

function shutdown(signal) {
  console.log(`\nReceived ${signal}, shutting down gracefully...`);
  server.close(() => {
    closeDb();
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
