import { portfolioStore } from '../../data/portfolioStore';
import { formatCurrency } from '../../utils/formatters';

const AccountHeader = () => {
  const handleAccountChange = (e) => {
    portfolioStore.setCurrentAccount(e.target.value);
    
    // Show loading animation
    const table = document.getElementById('holdingsTable');
    if (table) {
      table.style.opacity = '0.3';
      setTimeout(() => {
        table.style.opacity = '1';
      }, 800);
    }
  };

  return (
    <div class="account-header">
      <div class="account-info">
        <div class="account-avatar">💰</div>
        <div class="account-details">
          <h2>Investment Account</h2>
          <div class="account-meta">
            <span>💳 Premium Account</span>
            <span>🔒 Protected</span>
          </div>
        </div>
      </div>
      
      <div class="account-selector">
        <select 
          id="accountSelect"
          value={portfolioStore.currentAccount()}
          onChange={handleAccountChange}
          style={{
            padding: '12px 16px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--input-border)',
            background: 'var(--input-bg)',
            color: 'var(--ink)',
            fontWeight: 'var(--fw-medium)',
            fontSize: '14px',
            boxShadow: 'var(--shadow-sm)',
            transition: 'all 0.2s ease',
            appearance: 'none',
            backgroundImage: "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e\")",
            backgroundPosition: 'right 12px center',
            backgroundRepeat: 'no-repeat',
            backgroundSize: '16px',
            paddingRight: '40px',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = 'var(--brand)';
            e.target.style.boxShadow = 'var(--shadow-md)';
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = 'var(--input-border)';
            e.target.style.boxShadow = 'var(--shadow-sm)';
          }}
          onFocus={(e) => {
            e.target.style.outline = 'none';
            e.target.style.borderColor = 'var(--brand)';
            e.target.style.boxShadow = '0 0 0 3px rgba(55, 155, 255, 0.12)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'var(--input-border)';
            e.target.style.boxShadow = 'var(--shadow-sm)';
          }}
        >
          {portfolioStore.accounts().map(account => (
            <option key={account.id} value={account.id}>
              {account.name} - {formatCurrency(account.value)}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default AccountHeader;