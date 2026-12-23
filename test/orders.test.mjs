import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { confirmedOrders } from '../src/orders.mjs';

async function standIn(t, status, body) {
  const server = createServer((req, res) => {
    const known = req.url === '/v1/orders?state=confirmed';
    res.writeHead(known ? status : 404, { 'content-type': 'application/json' });
    res.end(JSON.stringify(body));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  return `http://127.0.0.1:${server.address().port}`;
}

test('confirmed orders become shipment requests', async t => {
  const lines = [{ id: 'atlas-mug', quantity: 2 }];
  const api = await standIn(t, 200, { orders: [{ id: 'order-1001', lines }] });
  assert.deepEqual(await confirmedOrders({ api }), [{ orderId: 'order-1001', lines }]);
});

test('a missing or odd answer stops the read', async t => {
  await assert.rejects(confirmedOrders({ api: await standIn(t, 404, {}) }), /not available: 404/);
  await assert.rejects(confirmedOrders({ api: await standIn(t, 200, {}) }), /unexpected/);
});
