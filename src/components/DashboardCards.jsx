export default function DashboardCards() {
  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '20px',
    width: '200px',
    textAlign: 'center',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    background: '#fff'
  };

  const containerStyle = {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
    margin: '20px 0'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h3>Total Sales</h3>
        <p>SAR 54,120</p>
      </div>
      <div style={cardStyle}>
        <h3>Total Orders</h3>
        <p>212</p>
      </div>
    </div>
  );
}