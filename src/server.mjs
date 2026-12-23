import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import { createShipments } from './shipments.mjs';

export function createFulfillmentApi() {
  const shipments = createShipments();
  return createServer(async (req, res) => {
    const send = (status, data) => {
      res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' });
      res.end(JSON.stringify(data));
    };
    try {
      if (req.method === 'GET' && req.url === '/health') return send(200, { status: 'ok', mode: 'demo' });
      if (req.method === 'POST' && req.url === '/v1/shipments') return send(201, shipments.plan(await readBody(req)));
      const match = /^\/v1\/shipments\/(ship_\d+)\/(pack|ship)$/.exec(req.url);
      if (req.method === 'POST' && match) return send(200, shipments[match[2]](match[1]));
      send(404, { error: 'not found' });
    } catch (error) {
      send(400, { error: error.message });
    }
  });
}

async function readBody(req) {
  if (!/^application\/json\s*(;\s*charset=utf-8\s*)?$/i.test(req.headers['content-type'] ?? '')) throw new Error('json required');
  let text = '';
  for await (const chunk of req) {
    text += chunk;
    if (text.length > 16384) throw new Error('body too large');
  }
  return JSON.parse(text);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  createFulfillmentApi().listen(4400, '127.0.0.1', () => console.log('Demo fulfillment http://127.0.0.1:4400'));
}
