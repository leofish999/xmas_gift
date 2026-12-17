export default function Tabs({ tabs, current, onChange }) {
  return (
    <nav className="steps" role="tablist" aria-label="步驟">
      <div className="wrap">
        {tabs.map(([key, label]) => (
          <button key={key} role="tab" aria-selected={current === key} onClick={() => onChange(key)}>
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
