const MetricCard = (props) => {
  return (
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
        {props.title}
      </div>
      
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column',
        gap: '0'
      }}>
        {props.children}
      </div>
    </div>
  );
};

// Key-Value pair component for use within MetricCard
export const KeyValue = (props) => {
  return (
    <div 
      class="kv"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 0',
        borderTop: props.first ? '0' : '1px dashed var(--line)'
      }}
    >
      <span 
        class="k"
        style={{
          color: 'var(--ink-light)',
          fontWeight: 'var(--fw-medium)'
        }}
      >
        {props.label}
      </span>
      <span 
        class={`v ${props.valueClass || ''}`}
        style={{
          fontWeight: 'var(--fw-semibold)',
          color: props.valueClass === 'good' ? 'var(--success)' : 
                 props.valueClass === 'bad' ? 'var(--danger)' :
                 props.valueClass === 'muted' ? 'var(--muted)' : 'var(--ink)'
        }}
      >
        {props.value}
      </span>
    </div>
  );
};

export default MetricCard;