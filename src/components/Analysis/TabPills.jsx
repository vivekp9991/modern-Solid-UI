const TabPills = (props) => {
  const handleTabClick = (tabId) => {
    props.onTabChange?.(tabId);
  };

  return (
    <div 
      class="pill-tabs"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        padding: '12px 16px',
        background: 'var(--hover-strong)',
        borderBottom: '1px solid var(--line)'
      }}
    >
      {props.tabs.map(tab => (
        <button 
          key={tab.id}
          class={`pill-btn ${props.activeTab === tab.id ? 'active' : ''}`}
          onClick={() => handleTabClick(tab.id)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 14px',
            background: props.activeTab === tab.id ? 'var(--brand)' : 'var(--surface)',
            border: `1px solid ${props.activeTab === tab.id ? 'var(--brand)' : 'var(--line)'}`,
            borderRadius: '12px',
            fontWeight: 'var(--fw-semibold)',
            cursor: 'pointer',
            color: props.activeTab === tab.id ? '#fff' : 'var(--ink)',
            transition: 'box-shadow .2s ease, transform .05s ease, background .2s ease',
            boxShadow: props.activeTab === tab.id ? '0 2px 10px rgba(59,130,246,.25)' : 'none'
          }}
          onMouseEnter={(e) => {
            if (props.activeTab !== tab.id) {
              e.target.style.boxShadow = 'var(--shadow-sm)';
            }
          }}
          onMouseLeave={(e) => {
            if (props.activeTab !== tab.id) {
              e.target.style.boxShadow = 'none';
            }
          }}
        >
          <span>{tab.icon}</span>
          <span>{tab.label.replace(tab.icon + ' ', '')}</span>
        </button>
      ))}
    </div>
  );
};

export default TabPills;