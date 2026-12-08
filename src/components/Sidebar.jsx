const navigation = [
  { id: 'dashboard', label: 'Dashboard', icon: 'D' },
  { id: 'orders', label: 'Orders', icon: 'O' },
  { id: 'products', label: 'Products', icon: 'P' },
  { id: 'analytics', label: 'Analytics', icon: 'A' },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">A</span>
        <span className="brand-name">Admin panel</span>
      </div>
      <p className="nav-label">Workspace</p>
      <nav className="nav-list" aria-label="Main navigation">
        {navigation.map((item) => (
          <button
            className="nav-item"
            type="button"
            key={item.id}
            aria-label={item.label}
            aria-current={activePage === item.id ? 'page' : undefined}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon" aria-hidden="true">{item.icon}</span>
            <span className="nav-text">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-note">
        <strong>Store overview</strong>
        Metrics update from the dashboard data source.
      </div>
    </aside>
  );
}
