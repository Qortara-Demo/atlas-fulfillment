import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFulfillmentApi } from '../src/server.mjs';

test('shipments work over HTTP', async t => {
  const server = createFulfillmentApi();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const url = `http://127.0.0.1:${server.address().port}`;
  const post = (path, body) => fetch(url + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body ?? {}) });

  const created = await post('/v1/shipments', { orderId: 'order-1001', lines: [{ id: 'atlas-tote', quantity: 1 }] });
  assert.equal(created.status, 201);
  const { id } = await created.json();
  assert.equal((await (await post(`/v1/shipments/${id}/pack`)).json()).state, 'packed');
  assert.equal((await (await post(`/v1/shipments/${id}/ship`)).json()).state, 'shipped');
  assert.equal((await post('/v1/shipments/ship_99/pack')).status, 400);
  assert.equal((await fetch(url + '/missing')).status, 404);
});
