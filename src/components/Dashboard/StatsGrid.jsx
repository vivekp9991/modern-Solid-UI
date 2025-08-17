import { portfolioStore } from '../../data/portfolioStore';
import { formatCurrency, formatPercent, formatReturnValue } from '../../utils/formatters';

const StatsGrid = () => {
  const metrics = portfolioStore.portfolioMetrics;

  return (
    <div 
      class="stats-grid"
      style={{
        display: 'grid',
        gap: '16px',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        marginBottom: '24px'
      }}
    >
      {/* Portfolio Value */}
      <div 
        class="stat-card"
        style={{
          background: 'var(--surface-elevated)',
          border: '1px solid var(--line)',
          borderRadius: 'var(--radius-lg)',
          padding: '20px 24px',
          boxShadow: 'var(--shadow-md)',
          transition: 'all 0.2s ease',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div 
          class="stat-title"
          style={{
            fontSize: '12px',
            fontWeight: 'var(--fw-semibold)',
            color: 'var(--muted-light)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            marginBottom: '8px'
          }}
        >
          Portfolio Value
        </div>
        <div 
          class="stat-value"
          style={{
            fontSize: '28px',
            fontWeight: 'var(--fw-bold)',
            color: 'var(--ink)',
            letterSpacing: '-0.02em',
            marginBottom: '4px'
          }}
        >
          {formatCurrency(metrics().totalValue)}
        </div>
        <div 
          class="stat-sub"
          style={{
            fontSize: '13px',
            color: 'var(--muted)',
            fontWeight: 'var(--fw-medium)'
          }}
        >
          Total market value
        </div>
      </div>

      {/* Total Return */}
      <div class="stat-card" style={{
        background: 'var(--surface-elevated)',
        border: '1px solid var(--line)',
        borderRadius: 'var(--radius-lg)',
        padding: '20px 24px',
        boxShadow: 'var(--shadow-md)',
        transition: 'all 0.2s ease'
      }}>
        <div class="stat-title" style={{
          fontSize: '12px',
          fontWeight: 'var(--fw-semibold)',
          color: 'var(--muted-light)',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '8px'
        }}>
          Total Return
        </div>
        <div 
          class={`stat-value ${metrics().totalReturn >= 0 ? 'good' : 'bad'}`}
          style={{
            fontSize: '28px',
            fontWeight: 'var(--fw-bold)',
            color: metrics().totalReturn >= 0 ? 'var(--success)' : 'var(--danger)',
            letterSpacing: '-0.02em',
            marginBottom: '4px'
          }}
        >
          {formatReturnValue(metrics().totalReturn)}
        </div>
        <div class="stat-sub" style={{
          fontSize: '13px',
          color: 'var(--muted)',
          fontWeight: 'var(--fw-medium)'
        }}>
          {formatPercent(metrics().returnPercentage)} overall performance
        </div>
      </div>

      {/* Dividend Yield */}
      <div class="stat-card" style={{
        background: 'var(--surface-elevated)',
        border: '1px solid var(--line)',
        borderRadius: 'var(--radius-lg)',
        padding: '20px 24px',
        boxShadow: 'var(--shadow-md)',
        transition: 'all 0.2s ease'
      }}>
        <div class="stat-title" style={{
          fontSize: '12px',
          fontWeight: 'var(--fw-semibold)',
          color: 'var(--muted-light)',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '8px'
        }}>
          Dividend Yield
        </div>
        <div class="stat-value" style={{
          fontSize: '28px',
          fontWeight: 'var(--fw-bold)',
          color: 'var(--ink)',
          letterSpacing: '-0.02em',
          marginBottom: '4px'
        }}>
          {formatPercent(metrics().averageYield)}
        </div>
        <div class="stat-sub" style={{
          fontSize: '13px',
          color: 'var(--muted)',
          fontWeight: 'var(--fw-medium)'
        }}>
          Annual dividend yield
        </div>
      </div>

      {/* Beta */}
      <div class="stat-card" style={{
        background: 'var(--surface-elevated)',
        border: '1px solid var(--line)',
        borderRadius: 'var(--radius-lg)',
        padding: '20px 24px',
        boxShadow: 'var(--shadow-md)',
        transition: 'all 0.2s ease'
      }}>
        <div class="stat-title" style={{
          fontSize: '12px',
          fontWeight: 'var(--fw-semibold)',
          color: 'var(--muted-light)',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: '8px'
        }}>
          Beta
        </div>
        <div class="stat-value" style={{
          fontSize: '28px',
          fontWeight: 'var(--fw-bold)',
          color: 'var(--ink)',
          letterSpacing: '-0.02em',
          marginBottom: '4px'
        }}>
          {metrics().beta.toFixed(2)}
        </div>
        <div class="stat-sub" style={{
          fontSize: '13px',
          color: 'var(--muted)',
          fontWeight: 'var(--fw-medium)'
        }}>
          Portfolio volatility
        </div>
      </div>
    </div>
  );
};

export default StatsGrid;