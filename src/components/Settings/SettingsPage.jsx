import { createSignal, onMount } from 'solid-js';
import { getStoredTheme, setTheme } from '../../utils/theme';

const SettingsPage = () => {
  const [currentTheme, setCurrentTheme] = createSignal('light');

  onMount(() => {
    setCurrentTheme(getStoredTheme());
  });

  const handleThemeChange = (theme) => {
    const newTheme = setTheme(theme);
    setCurrentTheme(newTheme);
  };

  const handleResetTheme = () => {
    handleThemeChange('light');
  };

  return (
    <section id="settings" class="page-content">
      <div class="account-header">
        <div class="account-info">
          <div class="account-avatar">⚙️</div>
          <div class="account-details">
            <h2>Settings</h2>
            <div class="account-meta">
              <span>🔒 Security</span>
              <span>🎨 Appearance</span>
            </div>
          </div>
        </div>
      </div>

      <div class="main-content">
        <div class="content-header">
          <div class="content-title">Appearance</div>
        </div>
        
        <div 
          class="metric-grid" 
          style={{ paddingTop: '0' }}
        >
          <div 
            class="metric-card"
            style={{
              border: '1px solid var(--line)',
              borderRadius: '14px',
              background: 'var(--surface)',
              color: 'var(--ink)',
              padding: '14px 16px',
              boxShadow: 'var(--shadow-md)'
            }}
          >
            <div 
              class="metric-title"
              style={{
                fontWeight: 'var(--fw-semibold)',
                color: 'var(--ink)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '10px'
              }}
            >
              Theme
            </div>
            
            <div 
              class="setting-row"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                padding: '12px 0',
                borderTop: '0'
              }}
            >
              <span 
                class="k"
                style={{
                  color: 'var(--ink-light)',
                  fontWeight: 'var(--fw-medium)'
                }}
              >
                Choose color theme
              </span>
              <div 
                class="radio-group" 
                role="radiogroup" 
                aria-label="Theme"
                style={{ display: 'flex', gap: '10px' }}
              >
                <label 
                  class="radio"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 12px',
                    border: '1px solid var(--line)',
                    borderRadius: '10px',
                    background: 'var(--surface)',
                    cursor: 'pointer'
                  }}
                >
                  <input 
                    type="radio" 
                    name="theme" 
                    value="light" 
                    checked={currentTheme() === 'light'}
                    onChange={() => handleThemeChange('light')}
                    style={{ accentColor: 'var(--brand)' }}
                  />
                  Light
                </label>
                <label 
                  class="radio"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 12px',
                    border: '1px solid var(--line)',
                    borderRadius: '10px',
                    background: 'var(--surface)',
                    cursor: 'pointer'
                  }}
                >
                  <input 
                    type="radio" 
                    name="theme" 
                    value="dark" 
                    checked={currentTheme() === 'dark'}
                    onChange={() => handleThemeChange('dark')}
                    style={{ accentColor: 'var(--brand)' }}
                  />
                  Dark
                </label>
              </div>
            </div>
            
            <div 
              class="setting-row"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                padding: '12px 0',
                borderTop: '1px dashed var(--line)'
              }}
            >
              <button 
                class="toolbar-button" 
                id="resetThemeBtn"
                onClick={handleResetTheme}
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
                Reset to Light
              </button>
            </div>
            
            <div 
              class="setting-row"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                padding: '12px 0',
                borderTop: '1px dashed var(--line)'
              }}
            >
              <span 
                class="k" 
                style={{ 
                  maxWidth: '720px',
                  color: 'var(--ink-light)',
                  fontWeight: 'var(--fw-medium)'
                }}
              >
                Tip: In dark mode we use <code style={{
                  background: 'var(--hover-strong)',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontFamily: 'monospace'
                }}>#121826</code> background, <code style={{
                  background: 'var(--hover-strong)',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontFamily: 'monospace'
                }}>#1A202C</code>/<code style={{
                  background: 'var(--hover-strong)',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontFamily: 'monospace'
                }}>#1E293B</code> cards, <code style={{
                  background: 'var(--hover-strong)',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontFamily: 'monospace'
                }}>#2D3748</code> borders & inputs, and <code style={{
                  background: 'var(--hover-strong)',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  fontFamily: 'monospace'
                }}>#3B82F6</code> as the primary accent for excellent contrast.
              </span>
            </div>
          </div>

          <div 
            class="metric-card"
            style={{
              border: '1px solid var(--line)',
              borderRadius: '14px',
              background: 'var(--surface)',
              color: 'var(--ink)',
              padding: '14px 16px',
              boxShadow: 'var(--shadow-md)'
            }}
          >
            <div 
              class="metric-title"
              style={{
                fontWeight: 'var(--fw-semibold)',
                color: 'var(--ink)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '10px'
              }}
            >
              Preview
            </div>
            <div 
              class="kv"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 0'
              }}
            >
              <span 
                class="k"
                style={{
                  color: 'var(--ink-light)',
                  fontWeight: 'var(--fw-medium)'
                }}
              >
                This preview updates instantly when you change the theme.
              </span>
              <span 
                class="v muted"
                style={{
                  fontWeight: 'var(--fw-semibold)',
                  color: 'var(--muted)'
                }}
              >
                Saved automatically
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SettingsPage;