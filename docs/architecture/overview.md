# Fulfillment architecture

`src/shipments.mjs` owns shipment states: `planned`, then `packed`, then `shipped`. `src/server.mjs` owns HTTP routing and listens on this computer only.

Shipments are lost on restart. The service doesn't call atlas-commerce-api or atlas-payments yet, so it can't tell whether an order exists or is paid.

`src/split.mjs` decides which lines can leave now and which wait for stock. Nothing calls it yet.
