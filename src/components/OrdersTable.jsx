import { useMemo, useState } from 'react';
import { filterOrders } from '../data/dashboardData';

function formatCurrency(value) {
  return `SAR ${Number(value).toLocaleString()}`;
}

function formatDate(value) {
  return new Date(value).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function OrdersTable({ orders, limit }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const filteredOrders = useMemo(
    () => filterOrders(orders, query, status).sort((first, second) => Date.parse(second.date) - Date.parse(first.date)),
    [orders, query, status]
  );
  const visibleOrders = limit ? filteredOrders.slice(0, limit) : filteredOrders;
  const resultSummary =
    limit && filteredOrders.length > limit
      ? `Showing ${visibleOrders.length} of ${filteredOrders.length} orders`
      : `${filteredOrders.length} order${filteredOrders.length === 1 ? '' : 's'} found`;

  return (
    <section className="panel orders-panel">
      <div className="panel-heading">
        <div>
          <h3>Recent orders</h3>
          <p>{resultSummary}</p>
        </div>
        <div className="orders-tools">
          <label>
            <span className="sr-only">Search orders by order number or customer</span>
            <input
              className="search-input"
              type="search"
              placeholder="Search orders..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <label>
            <span className="sr-only">Filter orders by status</span>
            <select
              className="filter-select"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="all">All status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </label>
        </div>
      </div>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">Order</th>
              <th scope="col">Customer</th>
              <th scope="col">Date</th>
              <th scope="col">Status</th>
              <th scope="col">Total</th>
            </tr>
          </thead>
          <tbody>
            {visibleOrders.length ? (
              visibleOrders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id.replace(/^#/, '')}</td>
                  <td className="customer-cell"><strong>{order.customer}</strong></td>
                  <td>{formatDate(order.date)}</td>
                  <td>
                    <span className={`status-pill status-pill--${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>{formatCurrency(order.total)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="empty-state">No orders match your search and status filter.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
