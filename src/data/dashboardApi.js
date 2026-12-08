import { sampleDashboardData } from './sampleData';

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function validateDashboardData(data) {
  const validOrder = (order) =>
    order &&
    isNonEmptyString(order.id) &&
    isNonEmptyString(order.customer) &&
    isNonEmptyString(order.date) &&
    !Number.isNaN(Date.parse(order.date)) &&
    isNonEmptyString(order.status) &&
    Number.isFinite(order.total) &&
    order.total >= 0 &&
    Array.isArray(order.items) &&
    order.items.every(
      (item) => item && isNonEmptyString(item.product) && Number.isFinite(item.quantity) && item.quantity >= 0
    );
  const validProduct = (product) =>
    product &&
    isNonEmptyString(product.id) &&
    isNonEmptyString(product.name) &&
    isNonEmptyString(product.sku) &&
    Number.isFinite(product.stock) &&
    product.stock >= 0 &&
    Number.isFinite(product.price) &&
    product.price >= 0 &&
    Number.isFinite(product.sold) &&
    product.sold >= 0;

  if (
    !data ||
    !Array.isArray(data.orders) ||
    !Array.isArray(data.products) ||
    !data.orders.every(validOrder) ||
    !data.products.every(validProduct)
  ) {
    throw new Error(
      'The dashboard API returned invalid data. Expected { orders: [...], products: [...] }; see README.md for the required fields.'
    );
  }

  return data;
}

export async function loadDashboardData() {
  const endpoint = process.env.REACT_APP_DASHBOARD_API_URL;
  if (!endpoint) return { data: sampleDashboardData, source: 'demo' };

  let response;
  try {
    response = await fetch(endpoint);
  } catch (error) {
    throw new Error(`Could not reach the dashboard API at ${endpoint}: ${error.message}`);
  }

  if (!response.ok) {
    throw new Error(`Dashboard API request failed with HTTP ${response.status}.`);
  }

  let payload;
  try {
    payload = await response.json();
  } catch (error) {
    throw new Error(`Dashboard API returned invalid JSON: ${error.message}`);
  }

  return { data: validateDashboardData(payload), source: 'api' };
}
