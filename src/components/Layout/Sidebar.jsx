import { createSignal } from 'solid-js';

const Sidebar = (props) => {
  const [isMobileOpen, setIsMobileOpen] = createSignal(false);

  const menuItems = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard', path: '/dashboard' },
    { id: 'portfolio', icon: '💼', label: 'Portfolio', path: '/portfolio' },
    { id: 'watchlist', icon: '👁️', label: 'Watchlist', path: '/watchlist', badge: '5' },
    { id: 'analysis', icon: '🔍', label: 'Analysis', path: '/analysis' },
    { id: 'reports', icon: '📋', label: 'Reports', path: '/reports' },
    { id: 'settings', icon: '⚙️', label: 'Settings', path: '/settings' }
  ];

  const handleMenuClick = (item) => {
    props.onPageChange?.(item.id);
    // Close mobile sidebar
    setIsMobileOpen(false);
  };

  const toggleMobileSidebar = () => {
    setIsMobileOpen(prev => !prev);
  };

  return (
    <>
      {/* Mobile toggle button */}
      <button 
        class="sidebar-toggle" 
        onClick={toggleMobileSidebar}
        style={{ display: window.innerWidth <= 1024 ? 'block' : 'none' }}
      >
        ☰ Menu
      </button>

      {/* Mobile overlay */}
      <div 
        class={`mobile-overlay ${isMobileOpen() ? 'active' : ''}`}
        onClick={() => setIsMobileOpen(false)}
      />

      {/* Sidebar */}
      <nav 
        id="sidebar" 
        class={`sidebar ${isMobileOpen() ? 'mobile-open' : ''}`}
      >
        <div class="sidebar-header">
          <div class="sidebar-title">Portfolio Pro</div>
          <div class="sidebar-subtitle">Premium Investment Dashboard</div>
        </div>
        
        <ul class="sidebar-menu">
          {menuItems.map(item => (
            <li class="menu-item" key={item.id}>
              <a 
                class={`menu-link ${props.currentPage?.() === item.id ? 'active' : ''}`}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleMenuClick(item);
                }}
              >
                <span class="menu-icon">{item.icon}</span>
                <span>{item.label}</span>
                {item.badge && <span class="menu-badge">{item.badge}</span>}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default Sidebar;