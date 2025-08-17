import { createSignal } from 'solid-js';
import { portfolioStore } from '../../data/portfolioStore';

const TableControls = () => {
  const [showColumns, setShowColumns] = createSignal(false);
  
  const columnOptions = [
    { key: 'shares', label: 'Shares' },
    { key: 'avg', label: 'Avg Cost' },
    { key: 'current', label: 'Current' },
    { key: 'totalret', label: 'Total Return' },
    { key: 'cyield', label: 'Current Yield' },
    { key: 'value', label: 'Market Value' },
    { key: 'capgrowth', label: 'Capital Growth' },
    { key: 'divreturn', label: 'Dividend Return' },
    { key: 'yoc', label: 'Yield on Cost' },
    { key: 'divadjcost', label: 'Div Adj Cost' },
    { key: 'divadjyield', label: 'Div Adj Yield' },
    { key: 'monthlydiv', label: 'Monthly Div' },
    { key: 'valwithoutdiv', label: 'Value W/O Div' },
    { key: 'actions', label: 'Actions' }
  ];

  const handleSearchInput = (e) => {
    portfolioStore.setSearchTerm(e.target.value);
  };

  const toggleColumnsCard = (e) => {
    e.stopPropagation();
    setShowColumns(prev => !prev);
  };

  const handleFilter = () => {
    setShowColumns(true);
  };

  const handleExport = () => {
    // Simple CSV export functionality
    const holdings = portfolioStore.filteredHoldings();
    const headers = ['Symbol', 'Name', 'Shares', 'Avg Cost', 'Current Price', 'Market Value', 'Total Return'];
    
    const csvContent = [
      headers.join(','),
      ...holdings.map(h => [
        h.symbol,
        `"${h.name}"`,
        h.shares,
        h.avgCost,
        h.currentPrice,
        h.marketValue,
        h.totalReturn
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'holdings.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Close columns card when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.cols-pop')) {
      setShowColumns(false);
    }
  });

  return (
    <div 
      class="toolbar"
      style={{
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap',
        alignItems: 'center'
      }}
    >
      {/* Search Box */}
      <div 
        class="search-box"
        style={{
          position: 'relative',
          flex: '1',
          minWidth: '280px'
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
          🔍
        </span>
        <input 
          id="searchInput"
          class="search-input"
          type="text"
          placeholder="Search holdings by name or symbol..."
          value={portfolioStore.searchTerm()}
          onInput={handleSearchInput}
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
          onFocus={(e) => {
            e.target.style.boxShadow = '0 0 0 3px rgba(59,130,246,.18), var(--shadow-md)';
            e.target.style.borderColor = 'var(--brand)';
          }}
          onBlur={(e) => {
            e.target.style.boxShadow = 'var(--shadow-sm)';
            e.target.style.borderColor = 'var(--input-border)';
          }}
        />
      </div>

      {/* Columns Button */}
      <div class="cols-pop" style={{ position: 'relative' }}>
        <button 
          class="toolbar-button"
          id="columnsBtn"
          onClick={toggleColumnsCard}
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
          onMouseEnter={(e) => {
            e.target.style.boxShadow = 'var(--shadow-md)';
            e.target.style.transform = 'translateY(-1px)';
            e.target.style.borderColor = 'var(--brand-light)';
            e.target.style.color = 'var(--brand)';
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = 'var(--shadow-sm)';
            e.target.style.transform = 'translateY(0)';
            e.target.style.borderColor = 'var(--line)';
            e.target.style.color = 'var(--ink-light)';
          }}
        >
          Columns ▾
        </button>
        
        <div 
          class={`cols-card ${showColumns() ? 'show' : ''}`}
          id="columnsCard"
          style={{
            position: 'absolute',
            right: '0',
            top: '110%',
            width: '360px',
            background: 'var(--surface)',
            border: '1px solid var(--line)',
            borderRadius: '12px',
            boxShadow: 'var(--shadow-lg)',
            padding: '10px',
            display: showColumns() ? 'block' : 'none',
            maxHeight: '420px',
            overflow: 'auto',
            zIndex: '50',
            color: 'var(--ink)'
          }}
        >
          {columnOptions.map(option => (
            <div 
              class="cols-row"
              key={option.key}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '6px 4px'
              }}
            >
              <label style={{ fontWeight: 'var(--fw-medium)', color: 'var(--ink)' }}>
                {option.label}
              </label>
              <input 
                type="checkbox" 
                class="col-toggle" 
                data-col={option.key}
                checked={true}
                style={{ accentColor: 'var(--brand)' }}
              />
            </div>
          ))}
          <div 
            class="cols-hint"
            style={{
              fontSize: '12px',
              color: 'var(--muted)',
              padding: '6px 4px 0'
            }}
          >
            Note: "Stock" column is always visible.
          </div>
        </div>
      </div>

      {/* Filter Button */}
      <button 
        class="toolbar-button"
        onClick={handleFilter}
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
        Filter
      </button>

      {/* Export Button */}
      <button 
        class="toolbar-button"
        onClick={handleExport}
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
        Export
      </button>
    </div>
  );
};

export default TableControls;