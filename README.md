# Atlas Fulfillment

> **DEMO:** Fictional shipping for Atlas Commerce. No real company, customers, addresses or parcels.

Plans, packs and ships pretend orders. Node 22 or later, no dependencies.

```sh
npm test
npm start
```

It listens on http://127.0.0.1:4400, on this computer only.

| Request | Does |
|---|---|
| `POST /v1/shipments` with `{"orderId":"order-1001","lines":[{"id":"atlas-mug","quantity":2}]}` | plans a shipment |
| `POST /v1/shipments/{id}/pack` | marks it packed |
| `POST /v1/shipments/{id}/ship` | marks it shipped |

Orders are typed in by hand for now. Reading them from [atlas-commerce-api](https://github.com/Qortara-Demo/atlas-commerce-api) waits until that service keeps orders.

Tests run through the shared workflow in [atlas-platform](https://github.com/Qortara-Demo/atlas-platform). See the [architecture](ARCHITECTURE_INDEX.md) and [what governance still needs](docs/governance-preparation.md).
