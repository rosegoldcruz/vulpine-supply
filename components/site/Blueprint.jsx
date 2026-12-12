// Line-drawing placeholder used where no verified photograph exists for a category.
export default function Blueprint({ label = '' }) {
  const cells = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) cells.push([c, r]);
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label={label ? `${label} drawing placeholder` : 'Drawing placeholder'} fill="none" stroke="#8a857e" strokeWidth="1">
      {cells.map(([c, r]) => {
        const hot = c === 2 && r === 1;
        return <rect key={`${c}${r}`} x={32 + c * 62} y={24 + r * 46} width="54" height="40" stroke={hot ? '#f97316' : '#8a857e'} strokeWidth={hot ? 1.6 : 1} />;
      })}
      <line x1="24" y1="172" x2="296" y2="172" />
      <line x1="32" y1="182" x2="86" y2="182" /><line x1="32" y1="178" x2="32" y2="186" /><line x1="86" y1="178" x2="86" y2="186" />
    </svg>
  );
}
