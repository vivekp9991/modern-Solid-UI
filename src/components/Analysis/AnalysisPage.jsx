import { createSignal, onMount } from 'solid-js';
import { portfolioStore } from '../../data/portfolioStore';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import TabPills from './TabPills';
import MetricCard from './MetricCard';

const AnalysisPage = () => {
  const [activeTab, setActiveTab] = createSignal('pm');

  const metrics = portfolioStore.portfolioMetrics;

  const tabConfig = [
    { id: 'pm', label: '📊 Portfolio Metrics', icon: '📊' },
    { id: 'div', label: '💰 Dividend Analysis', icon: '💰' },
    { id: 'perf', label: '📈 Performance Breakdown', icon: '📈' },
    { id: 'risk', label: '⚠️ Risk Analysis', icon: '⚠️' },
    { id: 'alloc', label: '🗂️ Allocation Analysis', icon: '🗂️' }
  ];

  onMount(() => {
    // Recalculate metrics when analysis page loads
    console.log('Analysis page loaded, metrics updated');
  });

  const renderPortfolioMetrics = () => (
    <div class="metric-grid" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '16px',
      padding: '16px'
    }}>
      <MetricCard title="Portfolio Overview">
        <div class="kv">
          <span class="k">Total Investment</span>
          <span class="v">{formatCurrency(metrics().totalInvestment)}</span>
        </div>
        <div class="kv">
          <span class="k">Current Value</span>
          <span class="v">{formatCurrency(metrics().totalValue)}</span>
        </div>
        <div class="kv">
          <span class="k">Total Return</span>
          <span class={`v ${metrics().totalReturn >= 0 ? 'good' : 'bad'}`}>
            {formatCurrency(metrics().totalReturn)}
          </span>
        </div>
        <div class="kv">
          <span class="k">Return Percentage</span>
          <span class={`v ${metrics().returnPercentage >= 0 ? 'good' : 'bad'}`}>
            {formatPercent(metrics().returnPercentage)}
          </span>
        </div>
      </MetricCard>

      <MetricCard title="Position Insights">
        <div class="kv">
          <span class="k">Number of Positions</span>
          <span class="v muted">{metrics().positions}</span>
        </div>
        <div class="kv">
          <span class="k">Average Position Size</span>
          <span class="v">{formatCurrency(metrics().averagePosition)}</span>
        </div>
        <div class="kv">
          <span class="k">Largest Position</span>
          <span class="v">{metrics().largest.name} ({formatPercent(metrics().largest.percentage)})</span>
        </div>
        <div class="kv">
          <span class="k">Largest Position Share</span>
          <div style={{ flex: '0 0 46%' }}>
            <div class="bar" style={{
              height: '10px',
              borderRadius: '8px',
              background: 'var(--line-subtle)',
              overflow: 'hidden'
            }}>
              <span style={{
                display: 'block',
                height: '100%',
                borderRadius: '8px',
                background: 'linear-gradient(90deg, #22c55e, #16a34a)',
                width: `${metrics().largest.percentage}%`,
                transition: 'width 0.5s ease'
              }}></span>
            </div>
          </div>
        </div>
      </MetricCard>

      <MetricCard title="30-day Trend">
        <svg class="spark" viewBox="0 0 100 32" preserveAspectRatio="none" style={{
          width: '100%',
          height: '46px'
        }}>
          <polyline 
            fill="none" 
            stroke="#22c55e" 
            stroke-width="2" 
            points="0,22 10,18 20,20 30,16 40,15 50,12 60,14 70,11 80,9 90,8 100,6"
          />
        </svg>
        <div class="kv">
          <span class="k">Volatility (est.)</span>
          <span class="v muted">{formatPercent(metrics().volatility)}</span>
        </div>
      </MetricCard>
    </div>
  );

  const renderDividendAnalysis = () => (
    <div class="metric-grid" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '16px',
      padding: '16px'
    }}>
      <MetricCard title="Income Flow">
        <div class="kv">
          <span class="k">Monthly Average</span>
          <span class="v">$68.40</span>
        </div>
        <div class="kv">
          <span class="k">Annual Projected</span>
          <span class="v">$820.84</span>
        </div>
        <div class="kv">
          <span class="k">Progress to Goal ($1k)</span>
          <div style={{ flex: '0 0 46%' }}>
            <div class="bar" style={{
              height: '10px',
              borderRadius: '8px',
              background: 'var(--line-subtle)',
              overflow: 'hidden'
            }}>
              <span style={{
                display: 'block',
                height: '100%',
                borderRadius: '8px',
                background: 'linear-gradient(90deg, #22c55e, #16a34a)',
                width: '82%',
                transition: 'width 0.5s ease'
              }}></span>
            </div>
          </div>
        </div>
      </MetricCard>

      <MetricCard title="Yield Snapshot">
        <div class="kv">
          <span class="k">Current Yield</span>
          <span class="v good">10.02%</span>
        </div>
        <div class="kv">
          <span class="k">Yield on Cost</span>
          <span class="v good">10.86%</span>
        </div>
        <div class="kv">
          <span class="k">Div Adj. Yield</span>
          <span class="v good">11.23%</span>
        </div>
      </MetricCard>
    </div>
  );

  const renderPerformanceBreakdown = () => (
    <div class="metric-grid" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '16px',
      padding: '16px'
    }}>
      <MetricCard title="Performance">
        <div class="kv">
          <span class="k">Capital Gains</span>
          <span class={`v ${metrics().totalReturn >= 0 ? 'good' : 'bad'}`}>
            {formatCurrency(Math.max(0, metrics().totalReturn))}
          </span>
        </div>
        <div class="kv">
          <span class="k">Dividend Income</span>
          <span class="v good">{formatCurrency(metrics().totalDividends)}</span>
        </div>
        <div class="kv">
          <span class="k">Capital Gains %</span>
          <span class={`v ${metrics().returnPercentage >= 0 ? 'good' : 'bad'}`}>
            {formatPercent(Math.max(0, metrics().returnPercentage))}
          </span>
        </div>
        <div class="kv">
          <span class="k">Dividend Return %</span>
          <span class="v good">8.35%</span>
        </div>
      </MetricCard>

      <MetricCard title="Leaders">
        <div class="kv">
          <span class="k">Best Performing Stock</span>
          <span class="v">{metrics().largest.name}</span>
        </div>
        <div class="kv">
          <span class="k">Monthly Income</span>
          <span class="v">$68.40</span>
        </div>
        <div class="kv">
          <span class="k">Annual Projected</span>
          <span class="v">$820.84</span>
        </div>
      </MetricCard>

      <MetricCard title="Capital vs Dividend">
        <div class="kv">
          <span class="k">Capital Share</span>
          <div style={{ flex: '0 0 60%' }}>
            <div class="gauge" style={{
              height: '12px',
              background: 'var(--line-subtle)',
              borderRadius: '10px',
              overflow: 'hidden'
            }}>
              <span style={{
                display: 'block',
                height: '100%',
                width: '75%',
                background: 'linear-gradient(90deg, #22c55e, #f59e0b, #ef4444)'
              }}></span>
            </div>
          </div>
        </div>
      </MetricCard>
    </div>
  );

  const renderRiskAnalysis = () => (
    <div class="metric-grid" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '16px',
      padding: '16px'
    }}>
      <MetricCard title="Risk Metrics">
        <div class="kv">
          <span class="k">Portfolio Concentration</span>
          <span class="v">Low</span>
        </div>
        <div class="kv">
          <span class="k">Largest Position Weight</span>
          <span class="v">{formatPercent(metrics().largest.percentage)}</span>
        </div>
        <div class="kv">
          <span class="k">Sector Concentration</span>
          <span class="v">Moderate</span>
        </div>
      </MetricCard>

      <MetricCard title="Exposure">
        <div class="kv">
          <span class="k">Geographic Exposure</span>
          <span class="v">Canada/US</span>
        </div>
        <div class="kv">
          <span class="k">Dividend Dependency</span>
          <span class="v good">27.23%</span>
        </div>
        <div class="kv">
          <span class="k">Yield Stability</span>
          <span class="v">Stable</span>
        </div>
      </MetricCard>

      <MetricCard title="Overall Risk Gauge">
        <div class="gauge" style={{
          height: '12px',
          background: 'var(--line-subtle)',
          borderRadius: '10px',
          overflow: 'hidden',
          marginBottom: '16px'
        }}>
          <span style={{
            display: 'block',
            height: '100%',
            width: '65%',
            background: 'linear-gradient(90deg, #22c55e, #f59e0b, #ef4444)'
          }}></span>
        </div>
        <div class="kv">
          <span class="k">Estimated Beta</span>
          <span class="v">{metrics().beta}</span>
        </div>
        <div class="kv">
          <span class="k">Volatility</span>
          <span class="v">{formatPercent(metrics().volatility)}</span>
        </div>
        <div class="kv">
          <span class="k">Sharpe Ratio</span>
          <span class="v good">1.42</span>
        </div>
      </MetricCard>
    </div>
  );

  const renderAllocationAnalysis = () => (
    <div class="metric-grid" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minMax(280px, 1fr))',
      gap: '16px',
      padding: '16px'
    }}>
      <MetricCard title="Asset Allocation">
        <div class="kv">
          <span class="k">High Yield Assets</span>
          <span class="v">32.33%</span>
        </div>
        <div class="kv">
          <span class="k">Growth Assets</span>
          <span class="v">67.04%</span>
        </div>
        <div class="kv">
          <span class="k">Average Yield</span>
          <span class="v good">{formatPercent(metrics().averageYield)}</span>
        </div>
        <div class="kv">
          <span class="k">Top Holding Share</span>
          <div style={{ flex: '0 0 60%' }}>
            <div class="bar" style={{
              height: '10px',
              borderRadius: '8px',
              background: 'var(--line-subtle)',
              overflow: 'hidden'
            }}>
              <span style={{
                display: 'block',
                height: '100%',
                borderRadius: '8px',
                background: 'linear-gradient(90deg, #22c55e, #16a34a)',
                width: `${metrics().largest.percentage}%`,
                transition: 'width 0.5s ease'
              }}></span>
            </div>
          </div>
        </div>
        <div class="kv">
          <span class="k">Largest Position</span>
          <span class="v">{metrics().largest.name} ({formatPercent(metrics().largest.percentage)})</span>
        </div>
      </MetricCard>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab()) {
      case 'pm': return renderPortfolioMetrics();
      case 'div': return renderDividendAnalysis();
      case 'perf': return renderPerformanceBreakdown();
      case 'risk': return renderRiskAnalysis();
      case 'alloc': return renderAllocationAnalysis();
      default: return renderPortfolioMetrics();
    }
  };

  return (
    <section id="analysis" class="page-content">
      <div class="account-header">
        <div class="account-info">
          <div class="account-avatar">🔍</div>
          <div class="account-details">
            <h2>Portfolio Analysis</h2>
            <div class="account-meta">
              <span>📈 Performance metrics</span>
              <span>⚡ Real-time analysis</span>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-title">Current Gain</div>
          <div class="stat-value">{formatPercent(Math.max(0, metrics().returnPercentage))}</div>
          <div class="stat-sub">Current performance</div>
        </div>
        <div class="stat-card">
          <div class="stat-title">Dividends</div>
          <div class="stat-value">{formatPercent(metrics().averageYield)}</div>
          <div class="stat-sub">Average yield</div>
        </div>
        <div class="stat-card">
          <div class="stat-title">Total Returns</div>
          <div class="stat-value">{formatCurrency(metrics().totalReturn)}</div>
          <div class="stat-sub">All time performance</div>
        </div>
      </div>

      {/* Analysis Content */}
      <div class="main-content">
        <TabPills 
          tabs={tabConfig}
          activeTab={activeTab()}
          onTabChange={setActiveTab}
        />
        {renderTabContent()}
      </div>
    </section>
  );
};

export default AnalysisPage;