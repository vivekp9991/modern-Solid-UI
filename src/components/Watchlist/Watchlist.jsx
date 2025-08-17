const Watchlist = () => {
  return (
    <section id="watchlist" class="page-content">
      <div class="account-header">
        <div class="account-info">
          <div class="account-avatar">👁️</div>
          <div class="account-details">
            <h2>Watchlist</h2>
            <div class="account-meta">
              <span>📍 5 stocks tracked</span>
              <span>🔔 3 alerts</span>
            </div>
          </div>
        </div>
      </div>
      
      <div 
        class="stat-card"
        style={{
          background: 'var(--surface-elevated)',
          border: '1px solid var(--line)',
          borderRadius: 'var(--radius-lg)',
          padding: '20px 24px',
          boxShadow: 'var(--shadow-md)',
          color: 'var(--ink)'
        }}
      >
        Track symbols and price alerts here.
      </div>
    </section>
  );
};

export default Watchlist;