import { createSignal, createMemo, For } from 'solid-js';
import { portfolioStore } from '../../data/portfolioStore';
import { formatCurrency, formatPercent, getPercentageClass } from '../../utils/formatters';

const HoldingsTable = () => {
  const [sortState, setSortState] = createSignal({ key: null, dir: 1 });
  const [visibleColumns, setVisibleColumns] = createSignal({
    shares: true, avg: true, current: true, totalret: true,
    cyield: true, value: true, capgrowth: true, divreturn: true,
    yoc: true, divadjcost: true, divadjyield: true, monthlydiv: true,
    valwithoutdiv: true, actions: true
  });

  const sortedHoldings = createMemo(() => {
    const holdings = portfolioStore.filteredHoldings();
    const sort = sortState();
    
    if (!sort.key) return holdings;

    return [...holdings].sort((a, b) => {
      let aVal = a[sort.key];
      let bVal = b[sort.key];

      // Handle different data types
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return -1 * sort.dir;
      if (aVal > bVal) return 1 * sort.dir;
      return 0;
    });
  });

  const handleSort = (key) => {
    setSortState(prev => ({
      key,
      dir: prev.key === key ? -prev.dir : 1
    }));
  };

  const handleBuy = (symbol) => {
    alert(`Buy order for ${symbol} - Feature coming soon!`);
  };

  const handleSell = (symbol) => {
    alert(`Sell order for ${symbol} - Feature coming soon!`);
  };

  const handleSelect = (holding) => {
    portfolioStore.setSelectedStock(holding);
    // Navigate to reports page
    const event = new CustomEvent('navigate', { detail: { page: 'reports' } });
    window.dispatchEvent(event);
  };

  const getSortIcon = (key) => {
    const sort = sortState();
    if (sort.key !== key) return '↕';
    return sort.dir === 1 ? '↑' : '↓';
  };

  const columnConfig = {
    shares: { label: 'Shares', key: 'shares' },
    avg: { label: 'Avg Cost', key: 'avgCost' },
    current: { label: 'Current', key: 'currentPrice' },
    totalret: { label: 'Total Return', key: 'totalReturn' },
    cyield: { label: 'Current Yield', key: 'currentYield' },
    value: { label: 'Market Value', key: 'marketValue' },
    capgrowth: { label: 'Capital Growth', key: 'capitalGrowth' },
    divreturn: { label: 'Dividend Return', key: 'dividendReturn' },
    yoc: { label: 'Yield on Cost', key: 'yieldOnCost' },
    divadjcost: { label: 'Div Adj Cost', key: 'divAdjCost' },
    divadjyield: { label: 'Div Adj Yield', key: 'divAdjYield' },
    monthlydiv: { label: 'Monthly Div', key: 'monthlyDiv' },
    valwithoutdiv: { label: 'Value W/O Div', key: 'valueWithoutDiv' }
  };

  return (
    <div 
      class="table-container"
      style={{
        overflow: 'auto',
        maxHeight: '600px',
        background: 'var(--surface)'
      }}
    >
      <table 
        id="holdingsTable"
        style={{
          width: '100%',
          borderCollapse: 'separate',
          borderSpacing: '0'
        }}
      >
        <thead 
          style={{
            background: 'var(--header-bg)',
            position: 'sticky',
            top: '0',
            zIndex: '10'
          }}
        >
          <tr>
            <th 
              class="sortable"
              style={{
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '0.8px',
                color: 'var(--muted)',
                padding: '16px 20px',
                borderBottom: '1px solid var(--line)',
                textAlign: 'left',
                whiteSpace: 'nowrap',
                fontWeight: 'var(--fw-semibold)',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                userSelect: 'none',
                position: 'sticky',
                left: '0',
                zIndex: '5',
                background: 'var(--header-bg)',
                borderRight: '1px solid var(--line-subtle)',
                boxShadow: '2px 0 8px rgba(0,0,0,0.05)'
              }}
              onClick={() => handleSort('symbol')}
            >
              Stock <span class="sort-ind">{getSortIcon('symbol')}</span>
            </th>
            
            <For each={Object.entries(columnConfig)}>
              {([colKey, config]) => (
                <th 
                  class={`sortable th-${colKey}`}
                  style={{
                    display: visibleColumns()[colKey] ? '' : 'none',
                    fontSize: '11px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.8px',
                    color: 'var(--muted)',
                    padding: '16px 20px',
                    borderBottom: '1px solid var(--line)',
                    textAlign: 'left',
                    whiteSpace: 'nowrap',
                    fontWeight: 'var(--fw-semibold)',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    userSelect: 'none'
                  }}
                  onClick={() => handleSort(config.key)}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'var(--brand-bg)';
                    e.target.style.color = 'var(--brand)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = '';
                    e.target.style.color = 'var(--muted)';
                  }}
                >
                  {config.label} <span class="sort-ind">{getSortIcon(config.key)}</span>
                </th>
              )}
            </For>

            <th 
              class="th-actions"
              style={{
                display: visibleColumns().actions ? '' : 'none',
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '0.8px',
                color: 'var(--muted)',
                padding: '16px 20px',
                borderBottom: '1px solid var(--line)',
                textAlign: 'left',
                whiteSpace: 'nowrap',
                fontWeight: 'var(--fw-semibold)'
              }}
            >
              Actions
            </th>
          </tr>
        </thead>
        
        <tbody>
          <For each={sortedHoldings()}>
            {(holding) => (
              <tr 
                style={{ transition: 'all 0.15s ease' }}
                onMouseEnter={(e) => {
                  const tds = e.currentTarget.querySelectorAll('td');
                  tds.forEach(td => td.style.background = 'var(--hover)');
                }}
                onMouseLeave={(e) => {
                  const tds = e.currentTarget.querySelectorAll('td');
                  tds.forEach(td => td.style.background = 'var(--surface)');
                }}
              >
                {/* Stock Info - Always visible */}
                <td 
                  style={{
                    padding: '16px 20px',
                    borderBottom: '1px solid var(--line-subtle)',
                    whiteSpace: 'nowrap',
                    fontWeight: 'var(--fw-medium)',
                    color: 'var(--ink)',
                    background: 'var(--surface)',
                    position: 'sticky',
                    left: '0',
                    zIndex: '5',
                    borderRight: '1px solid var(--line-subtle)',
                    boxShadow: '2px 0 8px rgba(0,0,0,0.05)'
                  }}
                >
                  <div class="stock-info" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div 
                      class="stock-icon"
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: 'var(--radius-md)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 'var(--fw-bold)',
                        fontSize: '11px',
                        boxShadow: 'var(--shadow-md)',
                        letterSpacing: '0.5px',
                        background: holding.color,
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {holding.symbol}
                    </div>
                    <div>
                      <div 
                        class="stock-name"
                        style={{
                          fontWeight: 'var(--fw-semibold)',
                          fontSize: '15px',
                          color: 'var(--ink)',
                          letterSpacing: '-0.01em',
                          marginBottom: '2px'
                        }}
                      >
                        {holding.name}
                      </div>
                      <div style={{ fontSize: '13px', color: 'var(--muted)' }}>
                        {holding.sector} • {holding.exchange}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Data columns */}
                <td class="td-shares" style={{ display: visibleColumns().shares ? '' : 'none', padding: '16px 20px', borderBottom: '1px solid var(--line-subtle)', fontWeight: 'var(--fw-semibold)', fontSize: '15px' }}>
                  {holding.shares}
                </td>
                
                <td class="td-avg" style={{ display: visibleColumns().avg ? '' : 'none', padding: '16px 20px', borderBottom: '1px solid var(--line-subtle)', fontWeight: 'var(--fw-semibold)', fontSize: '15px' }}>
                  {formatCurrency(holding.avgCost)}
                </td>
                
                <td class="td-current" style={{ display: visibleColumns().current ? '' : 'none', padding: '16px 20px', borderBottom: '1px solid var(--line-subtle)', fontWeight: 'var(--fw-semibold)', fontSize: '15px' }}>
                  {formatCurrency(holding.currentPrice)}
                </td>
                
                <td class="td-totalret" style={{ display: visibleColumns().totalret ? '' : 'none', padding: '16px 20px', borderBottom: '1px solid var(--line-subtle)', fontWeight: 'var(--fw-semibold)', fontSize: '15px' }}>
                  {formatCurrency(holding.totalReturn)}
                </td>
                
                <td class="td-cyield" style={{ display: visibleColumns().cyield ? '' : 'none', padding: '16px 20px', borderBottom: '1px solid var(--line-subtle)' }}>
                  <span class={`percentage ${getPercentageClass(holding.currentYield)}`} style={{
                    padding: '6px 12px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '12px',
                    fontWeight: 'var(--fw-semibold)',
                    minWidth: '64px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: holding.currentYield >= 0 ? 'var(--success-bg)' : 'var(--danger-bg)',
                    color: holding.currentYield >= 0 ? 'var(--success)' : 'var(--danger)'
                  }}>
                    {formatPercent(holding.currentYield)}
                  </span>
                </td>
                
                <td class="td-value" style={{ display: visibleColumns().value ? '' : 'none', padding: '16px 20px', borderBottom: '1px solid var(--line-subtle)', fontWeight: 'var(--fw-semibold)', fontSize: '15px' }}>
                  {formatCurrency(holding.marketValue)}
                </td>

                {/* Additional columns with similar styling... */}
                <For each={['capgrowth', 'divreturn', 'yoc', 'divadjyield']}>
                  {(colKey) => (
                    <td class={`td-${colKey}`} style={{ display: visibleColumns()[colKey] ? '' : 'none', padding: '16px 20px', borderBottom: '1px solid var(--line-subtle)' }}>
                      <span class={`percentage ${getPercentageClass(holding[columnConfig[colKey]?.key] || 0)}`} style={{
                        padding: '6px 12px',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '12px',
                        fontWeight: 'var(--fw-semibold)',
                        minWidth: '64px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: (holding[columnConfig[colKey]?.key] || 0) >= 0 ? 'var(--success-bg)' : 'var(--danger-bg)',
                        color: (holding[columnConfig[colKey]?.key] || 0) >= 0 ? 'var(--success)' : 'var(--danger)'
                      }}>
                        {formatPercent(holding[columnConfig[colKey]?.key] || 0)}
                      </span>
                    </td>
                  )}
                </For>

                {/* Currency columns */}
                <For each={['divadjcost', 'monthlydiv', 'valwithoutdiv']}>
                  {(colKey) => (
                    <td class={`td-${colKey}`} style={{ display: visibleColumns()[colKey] ? '' : 'none', padding: '16px 20px', borderBottom: '1px solid var(--line-subtle)', fontWeight: 'var(--fw-semibold)', fontSize: '15px' }}>
                      {formatCurrency(holding[columnConfig[colKey]?.key] || 0)}
                    </td>
                  )}
                </For>

                {/* Actions */}
                <td class="td-actions" style={{ display: visibleColumns().actions ? '' : 'none', padding: '16px 20px', borderBottom: '1px solid var(--line-subtle)' }}>
                  <button 
                    class="act-btn"
                    style={{
                      padding: '8px 14px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--line)',
                      background: 'var(--surface)',
                      cursor: 'pointer',
                      fontWeight: 'var(--fw-semibold)',
                      fontSize: '13px',
                      marginRight: '6px',
                      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                      color: 'var(--ink-light)'
                    }}
                    onClick={() => handleBuy(holding.symbol)}
                  >
                    Buy
                  </button>
                  <button 
                    class="act-btn"
                    style={{
                      padding: '8px 14px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--line)',
                      background: 'var(--surface)',
                      cursor: 'pointer',
                      fontWeight: 'var(--fw-semibold)',
                      fontSize: '13px',
                      marginRight: '6px',
                      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                      color: 'var(--ink-light)'
                    }}
                    onClick={() => handleSell(holding.symbol)}
                  >
                    Sell
                  </button>
                  <button 
                    class="act-btn select-stock"
                    style={{
                      padding: '8px 14px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--brand-light)',
                      background: 'var(--brand-bg)',
                      color: 'var(--brand)',
                      cursor: 'pointer',
                      fontWeight: 'var(--fw-semibold)',
                      fontSize: '13px',
                      transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                    onClick={() => handleSelect(holding)}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'var(--brand)';
                      e.target.style.color = 'white';
                      e.target.style.boxShadow = 'var(--shadow-brand)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'var(--brand-bg)';
                      e.target.style.color = 'var(--brand)';
                      e.target.style.boxShadow = '';
                    }}
                  >
                    Select
                  </button>
                </td>
              </tr>
            )}
          </For>
        </tbody>
      </table>
    </div>
  );
};

export default HoldingsTable;