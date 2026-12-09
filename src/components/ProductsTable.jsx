function formatCurrency(value) {
  return `SAR ${Number(value).toLocaleString()}`;
}

function stockLevel(stock) {
  if (stock === 0) return { label: 'Out of stock', className: 'is-out' };
  if (stock <= 10) return { label: 'Low stock', className: 'is-low' };
  return { label: 'In stock', className: '' };
}

export default function ProductsTable({ products }) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <h3>Product inventory</h3>
          <p>{products.length} products in your catalogue</p>
        </div>
      </div>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th scope="col">Product</th>
              <th scope="col">SKU</th>
              <th scope="col">Stock</th>
              <th scope="col">Sold</th>
              <th scope="col">Price</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const level = stockLevel(product.stock);
              return (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.sku}</td>
                  <td>
                    <span className="product-stock">
                      <span className={`stock-dot ${level.className}`} aria-hidden="true" />
                      {product.stock} · {level.label}
                    </span>
                  </td>
                  <td>{product.sold.toLocaleString()}</td>
                  <td>{product.price ? formatCurrency(product.price) : '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
