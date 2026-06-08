const BASE = 'http://localhost:5286/api';

export async function getOrders() {
  const res = await fetch(`${BASE}/orders`);
  if (!res.ok) throw new Error('Failed to fetch orders');
  return res.json();
}

export async function getOrder(id) {
  const res = await fetch(`${BASE}/orders/${id}`);
  if (!res.ok) throw new Error('Order not found');
  return res.json();
}

export async function deleteOrder(id) {
  const res = await fetch(`${BASE}/orders/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete order');
}

export async function createOrder(data) {
  const res = await fetch(`${BASE}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create order');
  return res.json();
}
