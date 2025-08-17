import AccountHeader from './AccountHeader';
import StatsGrid from './StatsGrid';
import TableControls from './TableControls';
import HoldingsTable from './HoldingsTable';
import Pagination from './Pagination';

const Dashboard = () => {
  return (
    <section id="dashboard" class="page-content">
      <AccountHeader />
      <StatsGrid />
      
      <div 
        class="main-content"
        style={{
          background: 'var(--surface-elevated)',
          border: '1px solid var(--line)',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)',
          backdropFilter: 'blur(10px)'
        }}
      >
        <div 
          class="content-header"
          style={{
            padding: '20px 24px',
            background: 'var(--header-bg)',
            borderBottom: '1px solid var(--line)'
          }}
        >
          <div 
            class="content-title"
            style={{
              fontWeight: 'var(--fw-bold)',
              fontSize: '18px',
              color: 'var(--ink)',
              marginBottom: '16px',
              letterSpacing: '-0.01em'
            }}
          >
            🏢 Current Holdings
          </div>
          <TableControls />
        </div>
        
        <HoldingsTable />
        <Pagination />
      </div>
    </section>
  );
};

export default Dashboard;