const cardDetails = [
  { key: 'revenue', label: 'Revenue', icon: '$', caption: 'From non-cancelled orders', currency: true },
  { key: 'orderCount', label: 'Orders', icon: 'O', caption: 'Non-cancelled orders' },
  { key: 'averageOrderValue', label: 'Average order value', icon: 'A', caption: 'Revenue per order', currency: true },
  { key: 'productsSold', label: 'Products sold', icon: 'P', caption: 'Items in completed orders' },
];

function formatCurrency(value) {
  return `SAR ${Math.round(value).toLocaleString()}`;
}

export default function KpiCards({ metrics }) {
  return (
    <section className="kpi-grid" aria-label="Key performance indicators">
      {cardDetails.map((card) => (
        <article className="kpi-card" key={card.key}>
          <div className="kpi-card-top">
            <span className="kpi-label">{card.label}</span>
            <span className="kpi-icon" aria-hidden="true">{card.icon}</span>
          </div>
          <strong className="kpi-value">
            {card.currency ? formatCurrency(metrics[card.key]) : metrics[card.key].toLocaleString()}
          </strong>
          <span className="kpi-caption">{card.caption}</span>
        </article>
      ))}
    </section>
  );
}
