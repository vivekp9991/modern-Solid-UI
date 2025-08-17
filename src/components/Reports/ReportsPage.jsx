import { createSignal, createEffect } from 'solid-js';
import { portfolioStore } from '../../data/portfolioStore';
import { formatCurrency, formatPercent } from '../../utils/formatters';

const ReportsPage = () => {
  const [searchQuery, setSearchQuery] = createSignal('');
  const [reportData, setReportData] = createSignal(null);

  createEffect(() => {
    // If a stock is selected from the store, show its report
    const selected = portfolioStore.selectedStock();
    if (selected) {
      setReportData(selected);
      setSearchQuery(selected.symbol);
    }
  });

  const handleSearch = () => {
    const query = searchQuery().trim();
    if (!query) {
      setReportData(null);
      return;
    }

    const holding = portfolioStore.findHoldingByQuery(query);
    if (holding) {
      setReportData(holding);
    } else {
      setReportData(null);
    }
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const renderReport = () => {
    if (!reportData()) {
      return (
        <div 
          class="stat-card"
          style={{
            background: 'var(--surface-elevated)',
            border: '1px solid var(--line)',
            borderRadius: 'var(--radius-lg)',
            padding: '20px 24px',
            boxShadow: 'var(--shadow-md)',
            margin: '12px'
          }}
        >
          {searchQuery() ? 
            `No match for "${searchQuery()}". Try a symbol like AAPL or a company name.` :
            'Use the search box above or select a stock on Dashboard ▸ Actions ▸ Select.'
          }
        </div>
      );
    }

    const stock = reportData();
    const reportMetrics = [
      { label: 'Name', value: `${stock.name} (${stock.symbol})` },
      { label: 'Shares', value: stock.shares.toString() },
      { label: 'Avg Cost', value: formatCurrency(stock.avgCost) },
      { label: 'Current', value: formatCurrency(stock.currentPrice) },
      { label: 'Total Return', value: formatCurrency(stock.totalReturn) },
      { label: 'Current Yield', value: formatPercent(stock.currentYield) },
      { label: 'Market Value', value: formatCurrency(stock.marketValue) },
      { label: 'Capital Growth', value: formatPercent(stock.capitalGrowth) },
      { label: 'Dividend Return', value: formatPercent(stock.dividendReturn) },
      { label: 'Yield on Cost', value: formatPercent(stock.yieldOnCost) },
      { label: 'Div Adj Cost', value: formatCurrency(stock.divAdjCost) },
      { label: 'Div Adj Yield', value: formatPercent(stock.divAdjYield) },
      { label: 'Monthly Div', value: formatCurrency(stock.monthlyDiv) },
      { label: 'Value W/O Div', value: formatCurrency(stock.valueWithoutDiv) }
    ];

    return (
      <div style={{ padding: '12px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '10px'
        }}>
          <div style={{
            fontWeight: '700',
            fontSize: '17px',
            color: 'var(--ink)'
          }}>
            Selected Stock
          </div>
          <button 
            class="toolbar-button" 
            onClick={handlePrint}
            style={{
              border: '1px solid var(--line)',
              background: 'var(--surface)',
              color: 'var(--ink-light)',
              padding: '14px 20px',
              borderRadius: 'var(--radius-md)',
              fontWeight: 'var(--fw-semibold)',
              fontSize: '14px',
              cursor: 'pointer',
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: 'var(--shadow-sm)',
              letterSpacing: '-0.01em'
            }}
          >
            Print
          </button>
        </div>
        
        <table style={{
          width: '100%',
          border: '1px solid var(--line)',
          borderRadius: '12px',
          overflow: 'hidden',
          background: 'var(--surface)',
          color: 'var(--ink)'
        }}>
          <thead>
            <tr>
              <th style={{
                textAlign: 'left',
                padding: '11px 12px',
                background: 'var(--header-bg)',
                borderBottom: '1px solid var(--line)',
                fontWeight: '600',
                color: 'var(--ink-light)'
              }}>
                Metric
              </th>
              <th style={{
                textAlign: 'left',
                padding: '11px 12px',
                background: 'var(--header-bg)',
                borderBottom: '1px solid var(--line)',
                fontWeight: '600',
                color: 'var(--ink-light)'
              }}>
                Value
              </th>
            </tr>
          </thead>
          <tbody>
            {reportMetrics.map((metric, index) => (
              <tr key={metric.label}>
                <td style={{
                  padding: '10px 12px',
                  borderBottom: index === reportMetrics.length - 1 ? 'none' : '1px solid #eef2f7',
                  color: 'var(--ink-light)',
                  fontWeight: '600'
                }}>
                  {metric.label}
                </td>
                <td style={{
                  padding: '10px 12px',
                  borderBottom: index === reportMetrics.length - 1 ? 'none' : '1px solid #eef2f7',
                  fontWeight: '600',
                  color: 'var(--ink)'
                }}>
                  {metric.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <section id="reports" class="page-content">
      <div class="account-header">
        <div class="account-info">
          <div class="account-avatar">📋</div>
          <div class="account-details">
            <h2 id="reportTitle">
              {reportData() ? `Report — ${reportData().name} (${reportData().symbol})` : 'Reports & Documents'}
            </h2>
            <div class="account-meta">
              <span>📄 Stock-level report</span>
              <span>📊 Performance snapshot</span>
            </div>
          </div>
        </div>
        
        <div style={{
          minWidth: '340px',
          display: 'flex',
          gap: '8px',
          alignItems: 'center'
        }}>
          <div 
            class="search-box" 
            style={{
              flex: '1',
              minWidth: '260px',
              position: 'relative'
            }}
          >
            <span 
              class="search-icon"
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--muted)',
                fontSize: '16px',
                pointerEvents: 'none'
              }}
            >
              🔎
            </span>
            <input 
              id="reportSearch" 
              class="search-input" 
              type="text" 
              placeholder="Search by name or symbol (e.g., AAPL, Apple) and press Enter"
              value={searchQuery()}
              onInput={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              style={{
                width: '100%',
                padding: '14px 16px 14px 48px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--input-border)',
                color: 'var(--ink)',
                background: 'var(--input-bg)',
                fontWeight: 'var(--fw-medium)',
                fontSize: '14px',
                outline: 'none',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: 'var(--shadow-sm)'
              }}
            />
          </div>
          <button 
            class="toolbar-button" 
            id="reportSearchBtn"
            onClick={handleSearch}
            style={{
              border: '1px solid var(--line)',
              background: 'var(--surface)',
              color: 'var(--ink-light)',
              padding: '14px 20px',
              borderRadius: 'var(--radius-md)',
              fontWeight: 'var(--fw-semibold)',
              fontSize: '14px',
              cursor: 'pointer',
              transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              boxShadow: 'var(--shadow-sm)',
              letterSpacing: '-0.01em'
            }}
          >
            Search
          </button>
        </div>
      </div>
      
      <div class="main-content">
        <div class="content-header">
          <div class="content-title">📑 Stock Report</div>
        </div>
        <div id="reportBody" style={{ padding: '14px' }}>
          {renderReport()}
        </div>
      </div>
    </section>
  );
};

export default ReportsPage;