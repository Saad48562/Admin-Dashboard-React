import { calculateMetrics, filterOrders, getSalesSeries } from './dashboardData';
import { validateDashboardData } from './dashboardApi';

const orders = [
  {
    id: 'ORD-1',
    customer: 'Ava Johnson',
    date: new Date().toISOString(),
    status: 'Delivered',
    total: 120,
    items: [{ product: 'Notebook', quantity: 2 }],
  },
  {
    id: 'ORD-2',
    customer: 'Noah Smith',
    date: new Date().toISOString(),
    status: 'Cancelled',
    total: 75,
    items: [{ product: 'Pen', quantity: 1 }],
  },
];

test('calculates KPIs from non-cancelled orders', () => {
  expect(calculateMetrics(orders)).toEqual({
    revenue: 120,
    orderCount: 1,
    averageOrderValue: 120,
    productsSold: 2,
  });
});

test('filters orders by customer, order number, and status', () => {
  expect(filterOrders(orders, 'ava', 'all')).toHaveLength(1);
  expect(filterOrders(orders, 'ORD-2', 'cancelled')).toHaveLength(1);
  expect(filterOrders(orders, '', 'shipped')).toHaveLength(0);
});

test('provides the requested time buckets and excludes cancelled sales', () => {
  expect(getSalesSeries(orders, 'weekly').data).toHaveLength(7);
  expect(getSalesSeries(orders, 'weekly').data.reduce((sum, amount) => sum + amount, 0)).toBe(120);
  expect(getSalesSeries(orders, 'monthly').data).toHaveLength(5);
  expect(getSalesSeries(orders, 'yearly').data).toHaveLength(12);
});

test('rejects API data with invalid order quantities instead of treating it as live data', () => {
  expect(() =>
    validateDashboardData({
      orders: [{ ...orders[0], items: [{ product: 'Notebook', quantity: -1 }] }],
      products: [],
    })
  ).toThrow('invalid data');
});
