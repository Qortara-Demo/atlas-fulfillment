// Reads confirmed orders from atlas-commerce-api. That service has no /v1/orders yet, so this
// is tested against a stand-in and nothing calls it.
export async function confirmedOrders({ api = 'http://127.0.0.1:4100', timeoutMs = 5000 } = {}) {
  const response = await fetch(`${api}/v1/orders?state=confirmed`, { signal: AbortSignal.timeout(timeoutMs), redirect: 'error' });
  if (!response.ok) throw new Error(`orders not available: ${response.status}`);
  const { orders } = await response.json();
  if (!Array.isArray(orders)) throw new Error('unexpected orders answer');
  return orders.map(({ id, lines }) => ({ orderId: id, lines }));
}
