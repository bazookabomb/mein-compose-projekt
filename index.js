const express = require('express');
const redis = require('redis');
const app = express();
async function main() {
  // Verbindung zum Redis-Server herstellen
  const client = redis.createClient({ url: 'redis://redis:6379' });  // 'redis' passt zu Compose-Service-Name
  client.on('error', (err) => console.log('Redis Client Error', err));
  await client.connect();
  // Setze Besucherzähler auf 0 am Start (optional)
  await client.set('visits', 0);
  app.get('/', async (req, res) => {
    let visits = await client.get('visits');
    if (!visits) visits = 0;
    res.send(`<h1>Anzahl der Besuche: ${visits}</h1><p>Lade die Seite neu, um den Zähler zu erhöhen.</p>`);
    await client.set('visits', parseInt(visits) + 1);
  });
  app.listen(8080, '0.0.0.0', () => {
    console.log('Besucherzähler-App lauscht auf Port 8080');
  });
}
main().catch(console.error);