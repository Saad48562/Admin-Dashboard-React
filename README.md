# Admin Dashboard

A responsive React storefront dashboard with Dashboard, Orders, Products, and Analytics views. The dashboard calculates its KPIs and sales chart from the loaded order data. It starts with clearly labeled sample data; set an API endpoint to use live data.

## Run the dashboard

1. Open a terminal in this project folder.
2. Install the locked dependencies:

   ```sh
   npm ci
   ```

3. Start the development server:

   ```sh
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000). The page reloads when you save a change.

## Step-by-step manual test

1. Confirm the page opens without a compile error and shows the **Demo data** badge.
2. On Dashboard, check that four KPI cards are visible: Revenue, Orders, Average order value, and Products sold.
3. Change the sales chart selector from Weekly to Monthly and Yearly. Confirm the chart redraws for each period.
4. Use the sidebar to open Orders. Search for a customer name or order number, then select a status such as Delivered. Confirm the result count and rows update; try a search with no match to see the empty state.
5. Open Products. Confirm product stock levels, quantities sold, and prices are shown.
6. Open Analytics. Confirm the sales chart time filter and calculated sales summary are present.
7. Resize the browser to a narrow/mobile width. Confirm the navigation and cards fit the viewport, and tables can scroll horizontally when necessary.
8. Run the automated checks below to verify the dashboard calculations and production build.

## Automated checks

Run the focused dashboard-data tests:

```sh
npm test -- --watchAll=false
```

Create a production build:

```sh
npm run build
```

## Connect an API

The ERP project serves the live dashboard endpoint at
`http://127.0.0.1:5000/api/dashboard`. To connect this app, create a
`.env.local` file in this project folder with:

```text
REACT_APP_DASHBOARD_API_URL=http://localhost:5000/api/dashboard
```

Restart `npm start` after editing this file. The endpoint must allow browser requests from the React app (CORS) and return JSON in this shape:

```json
{
  "orders": [
    {
      "id": "ORD-1001",
      "customer": "Ava Johnson",
      "date": "2026-12-01T10:00:00.000Z",
      "status": "Delivered",
      "total": 120,
      "items": [{ "product": "Notebook", "quantity": 2 }]
    }
  ],
  "products": [
    {
      "id": "PRD-101",
      "name": "Notebook",
      "sku": "PAPER-101",
      "stock": 24,
      "price": 12,
      "sold": 2
    }
  ]
}
```

Order totals, status, and item quantities are used to calculate metrics and sales. Cancelled orders are excluded from revenue, order-count, and product-sales KPIs. If the endpoint is unset, the app uses sample data; if a configured endpoint fails or returns invalid data, the dashboard displays an error instead of silently switching back to sample data.

## Scope note

This repository contains the React admin dashboard only. Shopify ERP/backend changes (webhook verification, order persistence, and inventory transactions) require the separate backend project and are not changed here.
