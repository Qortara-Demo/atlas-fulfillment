import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createShipments } from '../src/shipments.mjs';

const order = { orderId: 'order-1001', lines: [{ id: 'atlas-mug', quantity: 2 }] };

test('an order is planned, packed and shipped', () => {
  const shipments = createShipments();
  const { id } = shipments.plan(order);
  assert.equal(shipments.pack(id).state, 'packed');
  assert.throws(() => shipments.pack(id), /not planned/);
  assert.equal(shipments.ship(id).state, 'shipped');
  assert.throws(() => shipments.ship(id), /already left/);
});

test('bad orders are refused', () => {
  const shipments = createShipments();
  assert.throws(() => shipments.plan({ ...order, orderId: '1001' }), /order/);
  for (const lines of [undefined, [], [null], [{ id: 'atlas-mug', quantity: 0 }], [{ id: 'mug', quantity: 1 }], [order.lines[0], order.lines[0]]]) {
    assert.throws(() => shipments.plan({ orderId: 'order-1001', lines }), /lines/);
  }
});

test('callers cannot change a stored shipment', () => {
  const shipments = createShipments();
  const shipment = shipments.plan(order);
  shipment.lines[0].quantity = 99;
  assert.equal(shipments.get(shipment.id).lines[0].quantity, 2);
});

test('a shipment cannot leave before it is packed', () => {
  const shipments = createShipments();
  const { id } = shipments.plan(order);
  assert.throws(() => shipments.ship(id), /not packed/);
  assert.equal(shipments.get(id).state, 'planned');
});
