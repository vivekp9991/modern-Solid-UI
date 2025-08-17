import { createSignal, createMemo } from 'solid-js';
import { portfolioStore } from '../../data/portfolioStore';

const Pagination = () => {
  const [currentPage, setCurrentPage] = createSignal(1);
  const [pageSize, setPageSize] = createSignal(5);

  const totalPages = createMemo(() => {
    const total = portfolioStore.filteredHoldings().length;
    return Math.max(1, Math.ceil(total / pageSize()));
  });

  const handlePrevious = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    setCurrentPage(prev => Math.min(totalPages(), prev + 1));
  };

  const handlePageSizeChange = (e) => {
    setPageSize(Number(e.target.value));
    setCurrentPage(1);
  };

  return (
    <div 
      class="pagination-bar"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        padding: '16px 24px',
        borderTop: '1px solid var(--line)',
        background: 'var(--header-bg)'
      }}
    >
      {/* Page Size Selector */}
      <div 
        class="page-size"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          color: 'var(--ink-light)',
          fontWeight: 'var(--fw-medium)'
        }}
      >
        <span>Show</span>
        <select 
          id="pageSize"
          value={pageSize()}
          onChange={handlePageSizeChange}
          style={{
            padding: '8px 12px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--input-border)',
            fontWeight: 'var(--fw-semibold)',
            background: 'var(--input-bg)',
            color: 'var(--ink)',
            boxShadow: 'var(--shadow-sm)',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = 'var(--brand)';
            e.target.style.boxShadow = 'var(--shadow-md)';
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = 'var(--input-border)';
            e.target.style.boxShadow = 'var(--shadow-sm)';
          }}
        >
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="25">25</option>
          <option value="50">50</option>
          <option value="100">100</option>
        </select>
        <span>entries</span>
      </div>

      {/* Page Navigation */}
      <div 
        class="page-nav"
        style={{
          display: 'flex',
          gap: '8px',
          alignItems: 'center'
        }}
      >
        <button 
          class="page-btn"
          id="prevBtn"
          disabled={currentPage() === 1}
          onClick={handlePrevious}
          style={{
            padding: '10px 16px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--line)',
            background: 'var(--surface)',
            fontWeight: 'var(--fw-semibold)',
            cursor: currentPage() === 1 ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: 'var(--shadow-sm)',
            color: 'var(--ink-light)',
            opacity: currentPage() === 1 ? '0.5' : '1'
          }}
          onMouseEnter={(e) => {
            if (currentPage() > 1) {
              e.target.style.boxShadow = 'var(--shadow-md)';
              e.target.style.transform = 'translateY(-1px)';
              e.target.style.borderColor = 'var(--brand)';
              e.target.style.color = 'var(--brand)';
            }
          }}
          onMouseLeave={(e) => {
            if (currentPage() > 1) {
              e.target.style.boxShadow = 'var(--shadow-sm)';
              e.target.style.transform = 'translateY(0)';
              e.target.style.borderColor = 'var(--line)';
              e.target.style.color = 'var(--ink-light)';
            }
          }}
        >
          Previous
        </button>
        
        <span 
          class="page-info"
          style={{
            color: 'var(--ink-light)',
            fontWeight: 'var(--fw-medium)',
            padding: '0 8px'
          }}
        >
          Page <span id="currentPage">{currentPage()}</span> of <span id="totalPages">{totalPages()}</span>
        </span>
        
        <button 
          class="page-btn"
          id="nextBtn"
          disabled={currentPage() === totalPages()}
          onClick={handleNext}
          style={{
            padding: '10px 16px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--line)',
            background: 'var(--surface)',
            fontWeight: 'var(--fw-semibold)',
            cursor: currentPage() === totalPages() ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: 'var(--shadow-sm)',
            color: 'var(--ink-light)',
            opacity: currentPage() === totalPages() ? '0.5' : '1'
          }}
          onMouseEnter={(e) => {
            if (currentPage() < totalPages()) {
              e.target.style.boxShadow = 'var(--shadow-md)';
              e.target.style.transform = 'translateY(-1px)';
              e.target.style.borderColor = 'var(--brand)';
              e.target.style.color = 'var(--brand)';
            }
          }}
          onMouseLeave={(e) => {
            if (currentPage() < totalPages()) {
              e.target.style.boxShadow = 'var(--shadow-sm)';
              e.target.style.transform = 'translateY(0)';
              e.target.style.borderColor = 'var(--line)';
              e.target.style.color = 'var(--ink-light)';
            }
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;