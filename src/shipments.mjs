export function createShipments() {
  const shipments = new Map();
  const find = id => {
    const shipment = shipments.get(id);
    if (!shipment) throw new Error('unknown shipment');
    return shipment;
  };
  return {
    get: id => structuredClone(find(id)),
    plan({ orderId, lines } = {}) {
      if (!/^order-\d{4,10}$/.test(orderId ?? '')) throw new Error('invalid order');
      const ids = new Set(Array.isArray(lines) ? lines.map(line => line?.id) : []);
      if (!ids.size || ids.size !== lines.length || lines.length > 20) throw new Error('invalid lines');
      for (const line of lines) {
        const { id, quantity } = line ?? {};
        if (!/^atlas-[a-z-]+$/.test(id) || !Number.isInteger(quantity) || quantity < 1) throw new Error('invalid lines');
      }
      const shipment = {
        id: `ship_${shipments.size + 1}`,
        orderId,
        lines: lines.map(({ id, quantity }) => ({ id, quantity })),
        state: 'planned',
      };
      shipments.set(shipment.id, shipment);
      return structuredClone(shipment);
    },
    pack(id) {
      const shipment = find(id);
      if (shipment.state !== 'planned') throw new Error('shipment is not planned');
      shipment.state = 'packed';
      return structuredClone(shipment);
    },
    ship(id) {
      const shipment = find(id);
      if (shipment.state === 'shipped') throw new Error('shipment already left');
      if (shipment.state !== 'packed') throw new Error('shipment is not packed');
      shipment.state = 'shipped';
      return structuredClone(shipment);
    },
  };
}
