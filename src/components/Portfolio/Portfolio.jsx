const Portfolio = () => {
  return (
    <section id="portfolio" class="page-content">
      <div class="account-header">
        <div class="account-info">
          <div class="account-avatar">💼</div>
          <div class="account-details">
            <h2>Portfolio</h2>
            <div class="account-meta">
              <span>📊 Overview</span>
              <span>⚖️ Risk: Moderate</span>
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
        Your consolidated portfolio view will live here.
      </div>
    </section>
  );
};

export default Portfolio;