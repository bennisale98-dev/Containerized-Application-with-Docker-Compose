const express = require('express');
const redis = require('redis');

const app = express();

const client = redis.createClient({ url: 'redis://redis:6379' });
client.on('error', (err) => console.error('Redis error:', err));

async function startServer() {
  await client.connect();

  app.get('/', async (req, res) => {
    const current = parseInt(await client.get('visits') || '0');
    const updated = current + 1;
    await client.set('visits', updated);
    res.send(`Page visited ${updated} times`);
  });

  app.listen(3000, () => console.log('App running on port 3000'));
}

startServer();
