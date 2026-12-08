const products = [
  { id: 'PRD-101', name: 'Everyday Backpack', sku: 'BAG-101', stock: 38, price: 64, sold: 0 },
  { id: 'PRD-102', name: 'Ceramic Coffee Set', sku: 'HOME-204', stock: 12, price: 42, sold: 0 },
  { id: 'PRD-103', name: 'Wireless Desk Lamp', sku: 'TECH-310', stock: 7, price: 89, sold: 0 },
  { id: 'PRD-104', name: 'Cotton Throw Blanket', sku: 'HOME-118', stock: 0, price: 56, sold: 0 },
  { id: 'PRD-105', name: 'Insulated Water Bottle', sku: 'OUT-052', stock: 54, price: 28, sold: 0 },
];

const customers = [
  'Ava Johnson',
  'Noah Williams',
  'Mia Chen',
  'Liam Patel',
  'Sophia Garcia',
  'Ethan Brown',
  'Isabella Davis',
  'Oliver Wilson',
];

const statuses = ['Delivered', 'Processing', 'Shipped', 'Pending', 'Delivered', 'Cancelled'];
const daysAgo = [0, 0, 1, 2, 3, 5, 6, 8, 11, 15, 19, 24, 31, 43, 61, 79, 105, 145, 192, 248, 310];
const totals = [148, 236, 89, 412, 175, 328, 96, 520, 184, 275, 139, 365, 204, 448, 118, 292, 386, 167, 598, 243, 319];

function dateDaysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(12, 0, 0, 0);
  return date.toISOString();
}

const orders = daysAgo.map((days, index) => {
  const product = products[index % products.length];
  const quantity = (index % 3) + 1;
  return {
    id: `ORD-${1042 + index}`,
    customer: customers[index % customers.length],
    date: dateDaysAgo(days),
    status: statuses[index % statuses.length],
    total: totals[index],
    items: [{ product: product.name, quantity }],
  };
});

orders.forEach((order) => {
  if (order.status.toLowerCase() === 'cancelled') return;
  const item = order.items[0];
  const product = products.find((entry) => entry.name === item.product);
  product.sold += item.quantity;
});

export const sampleDashboardData = { orders, products };
