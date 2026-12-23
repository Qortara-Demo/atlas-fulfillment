// Splits order lines into what can leave now and what has to wait for stock.
export function splitByStock(lines, stock) {
  const now = [];
  const later = [];
  for (const { id, quantity } of lines) {
    const available = Math.max(0, Math.min(quantity, stock[id] ?? 0));
    if (available) now.push({ id, quantity: available });
    if (available < quantity) later.push({ id, quantity: quantity - available });
  }
  return { now, later };
}
