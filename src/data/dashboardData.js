export function calculateMetrics(orders) {
  const completedOrders = orders.filter((order) => order.status.toLowerCase() !== 'cancelled');
  const revenue = completedOrders.reduce((total, order) => total + order.total, 0);
  const productsSold = completedOrders.reduce(
    (total, order) =>
      total + order.items.reduce((itemTotal, item) => itemTotal + item.quantity, 0),
    0
  );

  return {
    revenue,
    orderCount: completedOrders.length,
    averageOrderValue: completedOrders.length ? revenue / completedOrders.length : 0,
    productsSold,
  };
}

export function filterOrders(orders, query, status) {
  const normalizedQuery = query.trim().toLowerCase();
  return orders.filter((order) => {
    const matchesQuery =
      !normalizedQuery ||
      order.id.toLowerCase().includes(normalizedQuery) ||
      order.customer.toLowerCase().includes(normalizedQuery);
    const matchesStatus = status === 'all' || order.status.toLowerCase() === status;
    return matchesQuery && matchesStatus;
  });
}

export function getSalesSeries(orders, period) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const data = [];
  const labels = [];
  let startDate;
  let bucketForDate;

  if (period === 'weekly') {
    startDate = new Date(today);
    startDate.setDate(today.getDate() - 6);
    for (let index = 0; index < 7; index += 1) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + index);
      labels.push(date.toLocaleDateString(undefined, { weekday: 'short' }));
      data.push(0);
    }
    bucketForDate = (date) => {
      const difference = Math.floor((date - startDate) / 86400000);
      return difference >= 0 && difference < 7 ? difference : -1;
    };
  } else if (period === 'monthly') {
    startDate = new Date(today);
    startDate.setDate(today.getDate() - 34);
    for (let index = 0; index < 5; index += 1) {
      labels.push(`Week ${index + 1}`);
      data.push(0);
    }
    bucketForDate = (date) => {
      const difference = Math.floor((date - startDate) / 86400000);
      return difference >= 0 && difference < 35 ? Math.min(Math.floor(difference / 7), 4) : -1;
    };
  } else {
    startDate = new Date(today.getFullYear(), 0, 1);
    for (let month = 0; month < 12; month += 1) {
      labels.push(new Date(today.getFullYear(), month, 1).toLocaleDateString(undefined, { month: 'short' }));
      data.push(0);
    }
    bucketForDate = (date) => (date.getFullYear() === today.getFullYear() ? date.getMonth() : -1);
  }

  orders.forEach((order) => {
    if (order.status.toLowerCase() === 'cancelled') return;
    const date = new Date(order.date);
    const bucket = bucketForDate(date);
    if (bucket >= 0) data[bucket] += order.total;
  });

  return { labels, data };
}
