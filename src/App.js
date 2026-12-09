import { useEffect, useMemo, useState } from 'react';
import KpiCards from './components/KpiCards';
import Sidebar from './components/Sidebar';
import OrdersTable from './components/OrdersTable';
import ProductsTable from './components/ProductsTable';
import SalesChart from './components/SalesChart';
import { loadDashboardData } from './data/dashboardApi';
import { calculateMetrics } from './data/dashboardData';
import './App.css';

const pageDetails = {
  dashboard: { title: 'Dashboard', description: 'Here is what is happening with your store today.' },
  orders: { title: 'Orders', description: 'Search and review customer orders.' },
  products: { title: 'Products', description: 'Review your product catalogue and stock levels.' },
  analytics: { title: 'Analytics', description: 'Explore sales performance across different time periods.' },
};

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [period, setPeriod] = useState('monthly');
  const [dashboard, setDashboard] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    let timer;

    async function refreshDashboard() {
      try {
        const result = await loadDashboardData();
        if (active) {
          setDashboard(result);
          setError('');
        }
      } catch (loadError) {
        if (active) setError(loadError.message);
      } finally {
        if (active) {
          setLoading(false);
          if (process.env.REACT_APP_DASHBOARD_API_URL) {
            timer = window.setTimeout(refreshDashboard, 5000);
          }
        }
      }
    }

    refreshDashboard();

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  const metrics = useMemo(
    () => (dashboard ? calculateMetrics(dashboard.data.orders) : null),
    [dashboard]
  );
  const page = pageDetails[activePage];

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="main-area">
        <header className="topbar">
          <div>
            <h1 className="topbar-title">Store admin</h1>
            <p className="topbar-subtitle">Commerce overview</p>
          </div>
          <div className="header-actions">
            {!loading && dashboard && (
              <span className={`data-badge ${dashboard.source === 'api' ? 'is-live' : ''}`}>
                <span className="status-dot" aria-hidden="true" />
                {dashboard.source === 'api' ? 'Live API data' : 'Demo data'}
              </span>
            )}
            <span className="avatar" aria-label="Admin account">AD</span>
          </div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div>
              <h2>{page.title}</h2>
              <p>{page.description}</p>
            </div>
            <span className="date-label">
              {new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
          </div>

          {error && (
            <div className="notice notice--error" role="alert">
              Dashboard data could not be loaded: {error}
            </div>
          )}
          {loading && <div className="loading-state" role="status">Loading dashboard data...</div>}

          {!loading && dashboard && (
            <>
              {dashboard.source === 'demo' && (
                <div className="notice" role="status">
                  Showing sample data. To use live data, set REACT_APP_DASHBOARD_API_URL to your dashboard API endpoint and restart the app.
                </div>
              )}
              {activePage === 'dashboard' && (
                <>
                  <KpiCards metrics={metrics} />
                  <SalesChart orders={dashboard.data.orders} period={period} onPeriodChange={setPeriod} />
                  <OrdersTable orders={dashboard.data.orders} limit={6} />
                </>
              )}
              {activePage === 'orders' && <OrdersTable orders={dashboard.data.orders} />}
              {activePage === 'products' && <ProductsTable products={dashboard.data.products} />}
              {activePage === 'analytics' && (
                <div className="page-grid">
                  <SalesChart orders={dashboard.data.orders} period={period} onPeriodChange={setPeriod} />
                  <aside className="insight-card">
                    <h3>Sales at a glance</h3>
                    <p>Summary calculated from the selected store data.</p>
                    <div className="insight-stat">
                      <span>Tracked revenue</span>
                      <strong>SAR {metrics.revenue.toLocaleString()}</strong>
                    </div>
                    <div className="insight-stat">
                      <span>Average order value</span>
                      <strong>SAR {Math.round(metrics.averageOrderValue).toLocaleString()}</strong>
                    </div>
                    <div className="insight-stat">
                      <span>Products sold</span>
                      <strong>{metrics.productsSold.toLocaleString()}</strong>
                    </div>
                  </aside>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
